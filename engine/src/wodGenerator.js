/**
 * WOD Generator Engine
 * Entscheidet basierend auf Readiness, History und Zielen
 */

class WODGenerator {
  constructor(userProfile, history, readiness) {
    this.user = userProfile;
    this.history = history;
    this.readiness = readiness;
  }

  selectTemplate() {
    const score = this.calcReadinessScore();
    if (score < 40) return 'recovery';
    if (this.user.todayFocus === 'strength') return 'strength';
    if (this.user.todayFocus === 'engine') return 'engine';
    return 'standard';
  }

  calcReadinessScore() {
    const { sleep, hrv, energy, motivation } = this.readiness;
    return Math.round((sleep + hrv + energy + motivation) / 4 * 20);
  }

  generate() {
    const template = this.selectTemplate();
    // TODO: Block-Aufbau, Übungsauswahl, Gewichts-Berechnung
    return { template, blocks: [] };
  }
}

module.exports = WODGenerator;
