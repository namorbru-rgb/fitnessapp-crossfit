/**
 * Readiness Score Berechnung
 * Kombiniert manuelle Eingaben (§8.1) mit Wearable-Daten (§8.2).
 */

/**
 * Score 0–100.
 * Manuell: sleep, energy, motivation, soreness (1–5)
 * Wearable: hrv (rMSSD ms), restingHr, sleepMinutes
 */
function calcReadinessScore({ manual = {}, wearable = {}, baseline = {} }) {
  const { sleep = 3, energy = 3, motivation = 3, soreness = 3 } = manual;

  // Manueller Anteil (0–60 Punkte)
  const manualPart =
    (sleep + energy + motivation + (6 - soreness)) * 3; // max 4*5*3=60

  // Wearable-Anteil (0–40 Punkte)
  let wearablePart = 0;
  let wearableWeight = 0;

  if (wearable.hrv != null && baseline.hrv) {
    const ratio = wearable.hrv / baseline.hrv; // 1.0 = normal
    wearablePart += clamp(ratio, 0.6, 1.4) * 14; // ~0–20
    wearableWeight += 20;
  }
  if (wearable.restingHr != null && baseline.restingHr) {
    const delta = wearable.restingHr - baseline.restingHr; // positiv = schlechter
    wearablePart += clamp(10 - delta, 0, 20);
    wearableWeight += 10;
  }
  if (wearable.sleepMinutes != null) {
    wearablePart += clamp(wearable.sleepMinutes / 480, 0, 1) * 10;
    wearableWeight += 10;
  }

  // Falls keine Wearables → manueller Anteil hochskalieren
  const score = wearableWeight > 0
    ? Math.round(manualPart + (wearablePart * 40) / wearableWeight)
    : Math.round((manualPart / 60) * 100);

  return clamp(score, 0, 100);
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

/**
 * Kategorisiert den Score nach Spec §11.
 * < 40  → recovery / Technik
 * 40–60 → leichte Anpassung, Volumen runter
 * 60–80 → Standard
 * > 80  → Progression möglich
 */
function classifyReadiness(score) {
  if (score < 40) return 'low';
  if (score < 60) return 'reduced';
  if (score < 80) return 'normal';
  return 'high';
}

module.exports = { calcReadinessScore, classifyReadiness };
