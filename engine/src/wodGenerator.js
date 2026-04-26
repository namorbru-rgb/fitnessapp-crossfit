/**
 * WOD Generator (Spec §3, §11, §16, §23)
 *
 * Erstellt Trainings basierend auf:
 *  - User Profil (Level, Equipment, Ziele, Einschränkungen)
 *  - Trainingshistorie (Fatigue pro Muster)
 *  - Readiness (HRV / Schlaf / Energy / Motivation)
 *  - Periodisierungs-Phase
 *
 * NIEMALS zufällig — immer regelbasiert.
 */

const { TEMPLATES } = require('./templates');
const { findExercises } = require('./exerciseDb');
const { PATTERNS, conflicts } = require('./movementPatterns');
const { calcReadinessScore, classifyReadiness } = require('./readiness');
const { calcMuscleLoad, freshPatterns, overloadedPatterns } = require('./fatigue');
const { currentPhase, phaseModifiers } = require('./periodization');

class WODGenerator {
  constructor({ user, history = [], readiness = {}, baseline = {}, cycleStart, today = new Date() }) {
    this.user = user;
    this.history = history;
    this.readiness = readiness;
    this.baseline = baseline;
    this.today = today;
    this.cycleStart = cycleStart || user.cycleStart || today;
  }

  // ---------- 1. Template-Auswahl ----------
  selectTemplate(score, phase) {
    if (score < 40) return 'recovery';
    if (this.user.todayFocus === 'strength' || phase === 'strength') return 'strength';
    if (this.user.todayFocus === 'engine' || phase === 'vo2max') return 'engine';
    if (this.user.preferShort) return 'short';
    return 'standard';
  }

  // ---------- 2. Block-Aufbau ----------
  buildBlocks(template, modifiers, load) {
    return template.blocks.map(block => {
      if (!block.required && (modifiers.intensityCap < 7 || (load.engine || 0) > 0.8)) {
        return null; // optional Block weglassen bei hoher Belastung
      }
      const dur = Math.round((block.min + block.max) / 2);
      return {
        kind: block.kind,
        name: this.blockName(block.kind),
        durationMin: dur,
        goal: block.goal,
        intensity: Math.min(block.intensity, modifiers.intensityCap),
        exercises: [],
      };
    }).filter(Boolean);
  }

  blockName(kind) {
    return {
      warmup: 'Warm-up',
      strength: 'Strength',
      wod: 'Main WOD',
      finisher: 'Finisher',
      cooldown: 'Cooldown',
    }[kind] || kind;
  }

  // ---------- 3. Übungsauswahl ----------
  fillBlocks(blocks, load, blocked) {
    const fresh = freshPatterns(load, PATTERNS);
    const overloaded = overloadedPatterns(load);
    const usedPatterns = new Set();

    for (const block of blocks) {
      const targetPatterns = this.patternsForBlock(block, fresh, overloaded, usedPatterns);
      for (const pattern of targetPatterns) {
        const candidates = findExercises({
          pattern,
          equipment: this.user.equipment || [],
          maxDifficulty: this.maxDifficulty(),
          blocked,
        });
        if (!candidates.length) continue;
        // wähle Übung — bevorzuge nicht-zuletzt-gemachte
        const chosen = this.pickByVariation(candidates);
        block.exercises.push(this.formatExercise(chosen, block));
        usedPatterns.add(pattern);
      }
    }
    return blocks;
  }

  patternsForBlock(block, fresh, overloaded, used) {
    const filterAllowed = arr => arr.filter(p => !overloaded.includes(p) && !this.hasConflict(p, used));

    switch (block.kind) {
      case 'warmup':
        return ['core', 'engine']; // dynamisch + Mobilisation
      case 'strength': {
        const candidates = ['squat', 'hinge', 'push', 'pull'];
        const ordered = filterAllowed(candidates).sort((a, b) =>
          (fresh.includes(b) ? 1 : 0) - (fresh.includes(a) ? 1 : 0)
        );
        return ordered.slice(0, 1); // 1 schwere Hauptübung
      }
      case 'wod': {
        // Mix: 1 Engine + 1 Krafttechnisch + 1 Gymnastics
        const choices = filterAllowed(['engine', 'push', 'pull', 'squat', 'hinge', 'core']);
        return uniqueByKind(choices, used).slice(0, 3);
      }
      case 'finisher':
        return ['engine'];
      case 'cooldown':
        return ['core']; // Mobility
      default:
        return [];
    }
  }

  hasConflict(pattern, used) {
    return Array.from(used).some(u => conflicts(pattern, u));
  }

  pickByVariation(candidates) {
    // Prio: nicht in den letzten 7 Tagen verwendet
    const recentIds = new Set(
      this.history
        .filter(s => (this.today - new Date(s.date)) / 86400000 <= 7)
        .flatMap(s => (s.blocks || []).flatMap(b => (b.exercises || []).map(e => e.id)))
    );
    const fresh = candidates.filter(c => !recentIds.has(c.id));
    const pool = fresh.length ? fresh : candidates;
    // deterministisch: nimm erste mittlere Schwierigkeit
    pool.sort((a, b) => Math.abs(a.difficulty - 3) - Math.abs(b.difficulty - 3));
    return pool[0];
  }

  formatExercise(ex, block) {
    return {
      id: ex.id,
      name: ex.name,
      pattern: ex.pattern,
      category: ex.category,
      ...this.prescription(ex, block),
    };
  }

  /**
   * Erzeugt Reps/Sätze/Gewicht passend zu Block & Level.
   */
  prescription(ex, block) {
    const lvl = this.user.level || 2;
    if (block.kind === 'strength') {
      const sets = 5;
      const reps = 5;
      const weight = this.recommendWeight(ex, reps);
      return { sets, reps, weight, rpe: block.intensity, scheme: `${sets}x${reps}` };
    }
    if (block.kind === 'wod') {
      const reps = ex.pattern === 'engine' ? null : 10 + lvl * 2;
      return { reps, distance: ex.pattern === 'engine' ? this.engineDistance(ex) : null, rpe: block.intensity };
    }
    if (block.kind === 'finisher') {
      return { reps: 20, scheme: 'AMRAP 4 min', rpe: block.intensity };
    }
    if (block.kind === 'warmup' || block.kind === 'cooldown') {
      return { duration: '60s', sets: 2, rpe: block.intensity };
    }
    return {};
  }

  engineDistance(ex) {
    if (ex.id === 'row_500') return '500m';
    if (ex.id === 'run_400') return '400m';
    if (ex.id === 'skierg') return '250m';
    if (ex.id === 'bike_1m') return '1 min';
    return '500m';
  }

  recommendWeight(ex, reps) {
    // History-basiert
    const last = this.history
      .flatMap(s => (s.blocks || []).flatMap(b => b.exercises || []))
      .filter(e => e.id === ex.id && e.weight)
      .pop();
    if (last && last.weight) {
      // Progression bei guter Performance
      if (last.lastRpe && last.lastRpe <= 6) return Math.round((last.weight + 2.5) * 2) / 2;
      return last.weight;
    }
    // Fallback nach Level (kg)
    const base = { back_squat: 60, deadlift: 80, strict_press: 35, push_press: 45, power_clean: 50 };
    const lvl = this.user.level || 2;
    return (base[ex.id] || 30) + lvl * 5;
  }

  maxDifficulty() {
    return Math.min(5, (this.user.level || 2) + 1);
  }

  // ---------- 4. Hauptmethode ----------
  generate() {
    const score = calcReadinessScore({
      manual: this.readiness,
      wearable: this.readiness.wearable || {},
      baseline: this.baseline,
    });
    const tier = classifyReadiness(score);

    const { phase, weekInPhase } = currentPhase(this.cycleStart, this.today);
    const modifiers = phaseModifiers(phase);

    // Tier kann Modifiers nochmal dämpfen
    if (tier === 'low') modifiers.intensityCap = Math.min(modifiers.intensityCap, 5);
    else if (tier === 'reduced') modifiers.intensityCap = Math.min(modifiers.intensityCap, 7);

    const load = calcMuscleLoad(this.history, this.today);
    const blocked = this.blockedExercisesForRestrictions();

    const templateKey = this.selectTemplate(score, phase);
    const template = TEMPLATES[templateKey];

    const blocks = this.buildBlocks(template, modifiers, load);
    this.fillBlocks(blocks, load, blocked);

    return {
      template: templateKey,
      templateName: template.name,
      cyclePhase: phase,
      cycleWeek: weekInPhase,
      readinessScore: score,
      readinessTier: tier,
      muscleLoad: load,
      blocks,
      duration: blocks.reduce((s, b) => s + b.durationMin, 0),
      generatedAt: this.today.toISOString(),
      reasoning: this.explain({ score, tier, phase, weekInPhase, templateKey, load }),
    };
  }

  blockedExercisesForRestrictions() {
    const restrictions = this.user.restrictions || [];
    const map = {
      knee: ['pistol'],
      shoulder: ['hspu', 'push_jerk', 'muscle_up'],
      back: ['deadlift', 'power_clean', 'sumo_dl'],
      wrist: ['hspu', 'front_squat'],
    };
    return restrictions.flatMap(r => map[r] || []);
  }

  explain({ score, tier, phase, weekInPhase, templateKey, load }) {
    const overloaded = overloadedPatterns(load);
    const reasons = [
      `Readiness ${score}/100 (${tier})`,
      `Zyklusphase: ${phase}, Woche ${weekInPhase}`,
      `Template: ${templateKey}`,
    ];
    if (overloaded.length) reasons.push(`Vermeide überlastete Muster: ${overloaded.join(', ')}`);
    return reasons;
  }
}

function uniqueByKind(arr, used) {
  return arr.filter(p => !used.has(p));
}

module.exports = WODGenerator;
