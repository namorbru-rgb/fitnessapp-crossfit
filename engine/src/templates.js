/**
 * Trainings-Templates (Spec §4)
 * Block-Layouts für jeden Trainingstyp.
 */

const TEMPLATES = {
  standard: {
    name: 'Standard WOD',
    duration: [45, 60],
    blocks: [
      { kind: 'warmup', min: 8, max: 12, goal: 'mobility', intensity: 3, required: true },
      { kind: 'strength', min: 15, max: 20, goal: 'strength', intensity: 7, required: true },
      { kind: 'wod', min: 12, max: 20, goal: 'engine', intensity: 8, required: true },
      { kind: 'finisher', min: 0, max: 5, goal: 'engine', intensity: 9, required: false },
      { kind: 'cooldown', min: 5, max: 8, goal: 'mobility', intensity: 2, required: true },
    ],
  },
  strength: {
    name: 'Krafttag',
    duration: [60, 75],
    blocks: [
      { kind: 'warmup', min: 10, max: 12, goal: 'mobility', intensity: 3, required: true },
      { kind: 'strength', min: 25, max: 35, goal: 'strength', intensity: 9, required: true },
      { kind: 'wod', min: 8, max: 12, goal: 'engine', intensity: 7, required: true },
      { kind: 'cooldown', min: 5, max: 8, goal: 'mobility', intensity: 2, required: true },
    ],
  },
  engine: {
    name: 'Engine / VO2max',
    duration: [40, 55],
    blocks: [
      { kind: 'warmup', min: 10, max: 12, goal: 'mobility', intensity: 4, required: true },
      { kind: 'wod', min: 20, max: 30, goal: 'engine', intensity: 9, required: true },
      { kind: 'finisher', min: 0, max: 5, goal: 'engine', intensity: 8, required: false },
      { kind: 'cooldown', min: 8, max: 10, goal: 'mobility', intensity: 2, required: true },
    ],
  },
  recovery: {
    name: 'Recovery / Deload',
    duration: [30, 45],
    blocks: [
      { kind: 'warmup', min: 10, max: 15, goal: 'mobility', intensity: 3, required: true },
      { kind: 'strength', min: 15, max: 20, goal: 'technique', intensity: 4, required: true },
      { kind: 'cooldown', min: 10, max: 15, goal: 'mobility', intensity: 2, required: true },
    ],
  },
  short: {
    name: 'Kurz-WOD 30 Min',
    duration: [25, 30],
    blocks: [
      { kind: 'warmup', min: 5, max: 8, goal: 'mobility', intensity: 4, required: true },
      { kind: 'wod', min: 15, max: 18, goal: 'engine', intensity: 8, required: true },
      { kind: 'cooldown', min: 3, max: 5, goal: 'mobility', intensity: 2, required: true },
    ],
  },
};

module.exports = { TEMPLATES };
