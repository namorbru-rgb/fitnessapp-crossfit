/**
 * Bewegungsmuster-System (Spec §6)
 * Alle Übungen werden auf Muster reduziert.
 */

const PATTERNS = ['squat', 'hinge', 'push', 'pull', 'carry', 'core', 'engine'];

const COMPLEMENTARY = {
  squat: ['push', 'core', 'engine'],
  hinge: ['pull', 'core', 'engine'],
  push: ['pull', 'core', 'squat'],
  pull: ['push', 'core', 'hinge'],
  carry: ['core', 'engine'],
  core: ['engine'],
  engine: ['core'],
};

/** Returnt komplementäre Muster, die gleichzeitig trainiert werden dürfen. */
function complementaryPatterns(pattern) {
  return COMPLEMENTARY[pattern] || [];
}

/** Konflikte: schwere Hinge nach schwerer Squat = Risiko. */
function conflicts(patternA, patternB) {
  const heavyPairs = [
    ['squat', 'hinge'], // beide sehr CNS-belastend
  ];
  return heavyPairs.some(
    ([a, b]) => (patternA === a && patternB === b) || (patternA === b && patternB === a)
  );
}

module.exports = { PATTERNS, complementaryPatterns, conflicts };
