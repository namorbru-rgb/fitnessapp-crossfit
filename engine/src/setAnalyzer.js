/**
 * Satz-Analyse / Split-Logik (Spec §10)
 * Erkennt Split-Verhalten und schlägt Anpassung vor.
 */

/**
 * execution: { plannedReps, actualReps, splits: [6,4], unbroken, rpe }
 * Returnt: { category, suggestion: { repsDelta, weightDelta, note } }
 */
function analyzeSet(execution) {
  const { plannedReps, actualReps, splits = [], unbroken, rpe } = execution;
  const ratio = actualReps / Math.max(1, plannedReps);

  // Unbroken + leicht → Progression
  if (unbroken && rpe && rpe <= 6) {
    return {
      category: 'easy_unbroken',
      suggestion: {
        repsDelta: +Math.max(1, Math.round(plannedReps * 0.1)),
        weightDelta: +2.5,
        note: 'Progression: mehr Gewicht oder Reps',
      },
    };
  }

  // stark gesplittet (>3 Pausen oder Reps deutlich unter Plan)
  if (splits.length > 3 || ratio < 0.7) {
    return {
      category: 'heavy_split',
      suggestion: {
        repsDelta: -Math.round(plannedReps * 0.2),
        weightDelta: -2.5,
        note: 'Volumen oder Gewicht reduzieren',
      },
    };
  }

  // leicht gesplittet (1–3 Pausen, Reps fast erreicht)
  if (splits.length >= 1 && ratio >= 0.85) {
    return {
      category: 'light_split',
      suggestion: {
        repsDelta: 0,
        weightDelta: 0,
        note: `Selbe Reps, Split-Vorschlag: ${suggestSplit(plannedReps, splits)}`,
      },
    };
  }

  // Plan erfüllt, aber knapp
  return {
    category: 'on_plan',
    suggestion: { repsDelta: 0, weightDelta: 0, note: 'Plan erfüllt' },
  };
}

function suggestSplit(reps, observedSplits) {
  // Wenn z.B. 6+4 beobachtet → empfehle 5+5 (ausgewogener)
  const sum = observedSplits.reduce((a, b) => a + b, 0) || reps;
  const parts = observedSplits.length || 2;
  const even = Math.floor(sum / parts);
  const arr = Array(parts).fill(even);
  arr[arr.length - 1] += sum - even * parts;
  return arr.join('+');
}

module.exports = { analyzeSet, suggestSplit };
