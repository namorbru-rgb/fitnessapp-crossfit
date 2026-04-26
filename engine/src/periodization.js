/**
 * Periodisierung (Spec §5)
 * 4–6 Wochen Blöcke mit klarem Fokus.
 */

const PHASES = ['strength', 'vo2max', 'technique', 'deload'];

const DEFAULT_CYCLE = [
  { phase: 'strength', weeks: 4 },
  { phase: 'vo2max', weeks: 4 },
  { phase: 'technique', weeks: 3 },
  { phase: 'deload', weeks: 1 },
];

/**
 * Bestimmt die aktuelle Phase basierend auf Startdatum.
 */
function currentPhase(startDate, today = new Date(), cycle = DEFAULT_CYCLE) {
  const daysIn = Math.floor((today - new Date(startDate)) / 86400000);
  const totalWeeks = cycle.reduce((s, p) => s + p.weeks, 0);
  const weekIn = Math.floor(daysIn / 7) % totalWeeks;

  let cum = 0;
  for (const p of cycle) {
    cum += p.weeks;
    if (weekIn < cum) {
      return { phase: p.phase, weekInPhase: weekIn - (cum - p.weeks) + 1 };
    }
  }
  return { phase: 'strength', weekInPhase: 1 };
}

/** Modifier pro Phase für Generator. */
function phaseModifiers(phase) {
  switch (phase) {
    case 'strength':
      return { strengthWeight: 1.4, engineWeight: 0.7, intensityCap: 9 };
    case 'vo2max':
      return { strengthWeight: 0.7, engineWeight: 1.5, intensityCap: 10 };
    case 'technique':
      return { strengthWeight: 0.9, engineWeight: 0.9, intensityCap: 7 };
    case 'deload':
      return { strengthWeight: 0.5, engineWeight: 0.5, intensityCap: 5 };
    default:
      return { strengthWeight: 1, engineWeight: 1, intensityCap: 8 };
  }
}

module.exports = { PHASES, DEFAULT_CYCLE, currentPhase, phaseModifiers };
