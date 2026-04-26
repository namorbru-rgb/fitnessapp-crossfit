/**
 * Fatigue Management (Spec §12)
 * Berechnet Belastung pro Bewegungsmuster über die letzten N Tage.
 */

const HALF_LIFE_DAYS = 3;

/**
 * history: [{ date: ISOString, blocks: [{ exercises: [{ pattern, impact, volume }] }] }]
 * Returnt: { squat: 0.7, hinge: 0.4, ... } — 0..1 normalisiert.
 */
function calcMuscleLoad(history, referenceDate = new Date()) {
  const load = {};
  for (const session of history) {
    const days = daysBetween(new Date(session.date), referenceDate);
    if (days < 0 || days > 14) continue;
    const decay = Math.pow(0.5, days / HALF_LIFE_DAYS);
    for (const block of session.blocks || []) {
      for (const ex of block.exercises || []) {
        if (!ex.pattern) continue;
        const stress = (ex.impact || 2) * (ex.volume || 1);
        load[ex.pattern] = (load[ex.pattern] || 0) + stress * decay;
      }
    }
  }
  // normalisieren
  const max = Math.max(1, ...Object.values(load));
  for (const k of Object.keys(load)) load[k] = +(load[k] / max).toFixed(2);
  return load;
}

function daysBetween(a, b) {
  return Math.round((b - a) / 86400000);
}

/** Gibt Muster zurück, die "frisch" sind (Load < 0.4). */
function freshPatterns(load, allPatterns) {
  return allPatterns.filter(p => (load[p] || 0) < 0.4);
}

/** Gibt Muster zurück, die überlastet sind (Load > 0.8). */
function overloadedPatterns(load) {
  return Object.entries(load)
    .filter(([, v]) => v > 0.8)
    .map(([k]) => k);
}

module.exports = { calcMuscleLoad, freshPatterns, overloadedPatterns };
