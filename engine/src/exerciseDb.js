/**
 * In-Memory Übungsdatenbank für Engine.
 * Spiegelt database/seed.sql.
 */

const EXERCISES = [
  // Squat
  { id: 'back_squat', name: 'Back Squat', category: 'strength', pattern: 'squat', difficulty: 3, equipment: ['barbell', 'rack'], impact: 3 },
  { id: 'front_squat', name: 'Front Squat', category: 'strength', pattern: 'squat', difficulty: 4, equipment: ['barbell', 'rack'], impact: 3 },
  { id: 'air_squat', name: 'Air Squat', category: 'gymnastics', pattern: 'squat', difficulty: 1, equipment: [], impact: 2 },
  { id: 'goblet_squat', name: 'Goblet Squat', category: 'kettlebell', pattern: 'squat', difficulty: 2, equipment: ['kettlebell'], impact: 2 },
  { id: 'pistol', name: 'Pistol Squat', category: 'gymnastics', pattern: 'squat', difficulty: 5, equipment: [], impact: 3 },
  // Hinge
  { id: 'deadlift', name: 'Deadlift', category: 'strength', pattern: 'hinge', difficulty: 3, equipment: ['barbell'], impact: 4 },
  { id: 'sumo_dl', name: 'Sumo Deadlift', category: 'strength', pattern: 'hinge', difficulty: 3, equipment: ['barbell'], impact: 3 },
  { id: 'kb_swing', name: 'Kettlebell Swing', category: 'kettlebell', pattern: 'hinge', difficulty: 2, equipment: ['kettlebell'], impact: 2 },
  { id: 'rdl', name: 'Romanian Deadlift', category: 'strength', pattern: 'hinge', difficulty: 3, equipment: ['barbell'], impact: 3 },
  { id: 'power_clean', name: 'Power Clean', category: 'strength', pattern: 'hinge', difficulty: 5, equipment: ['barbell'], impact: 4 },
  // Push
  { id: 'strict_press', name: 'Strict Press', category: 'strength', pattern: 'push', difficulty: 3, equipment: ['barbell'], impact: 2 },
  { id: 'push_press', name: 'Push Press', category: 'strength', pattern: 'push', difficulty: 3, equipment: ['barbell'], impact: 3 },
  { id: 'push_jerk', name: 'Push Jerk', category: 'strength', pattern: 'push', difficulty: 4, equipment: ['barbell'], impact: 3 },
  { id: 'pushup', name: 'Push-up', category: 'gymnastics', pattern: 'push', difficulty: 2, equipment: [], impact: 1 },
  { id: 'hspu', name: 'Handstand Push-up', category: 'gymnastics', pattern: 'push', difficulty: 5, equipment: ['wall'], impact: 3 },
  { id: 'db_bench', name: 'DB Bench Press', category: 'strength', pattern: 'push', difficulty: 2, equipment: ['dumbbells', 'bench'], impact: 2 },
  // Pull
  { id: 'pullup', name: 'Pull-up', category: 'gymnastics', pattern: 'pull', difficulty: 3, equipment: ['pullup_bar'], impact: 2 },
  { id: 'c2b', name: 'Chest-to-bar', category: 'gymnastics', pattern: 'pull', difficulty: 4, equipment: ['pullup_bar'], impact: 3 },
  { id: 'muscle_up', name: 'Muscle-up', category: 'gymnastics', pattern: 'pull', difficulty: 5, equipment: ['rings'], impact: 4 },
  { id: 'bb_row', name: 'Bent-over Row', category: 'strength', pattern: 'pull', difficulty: 2, equipment: ['barbell'], impact: 2 },
  { id: 'ring_row', name: 'Ring Row', category: 'gymnastics', pattern: 'pull', difficulty: 2, equipment: ['rings'], impact: 1 },
  // Carry
  { id: 'farmers', name: 'Farmers Carry', category: 'strength', pattern: 'carry', difficulty: 2, equipment: ['dumbbells'], impact: 2 },
  { id: 'sandbag', name: 'Sandbag Carry', category: 'strength', pattern: 'carry', difficulty: 3, equipment: ['sandbag'], impact: 3 },
  // Core
  { id: 'plank', name: 'Plank', category: 'gymnastics', pattern: 'core', difficulty: 1, equipment: [], impact: 1 },
  { id: 't2b', name: 'Toes-to-bar', category: 'gymnastics', pattern: 'core', difficulty: 4, equipment: ['pullup_bar'], impact: 3 },
  { id: 'hollow', name: 'Hollow Hold', category: 'gymnastics', pattern: 'core', difficulty: 2, equipment: [], impact: 1 },
  { id: 'ghd_situp', name: 'GHD Sit-up', category: 'gymnastics', pattern: 'core', difficulty: 3, equipment: ['ghd'], impact: 3 },
  { id: 'vup', name: 'V-up', category: 'gymnastics', pattern: 'core', difficulty: 2, equipment: [], impact: 1 },
  // Engine
  { id: 'row_500', name: 'Row 500m', category: 'engine', pattern: 'engine', difficulty: 2, equipment: ['rower'], impact: 2 },
  { id: 'bike_1m', name: 'Assault Bike 1min', category: 'engine', pattern: 'engine', difficulty: 2, equipment: ['bike'], impact: 2 },
  { id: 'run_400', name: 'Run 400m', category: 'engine', pattern: 'engine', difficulty: 2, equipment: [], impact: 3 },
  { id: 'burpee', name: 'Burpee', category: 'conditioning', pattern: 'engine', difficulty: 2, equipment: [], impact: 2 },
  { id: 'du', name: 'Double Under', category: 'conditioning', pattern: 'engine', difficulty: 3, equipment: ['rope'], impact: 2 },
  { id: 'skierg', name: 'SkiErg 250m', category: 'engine', pattern: 'engine', difficulty: 2, equipment: ['skierg'], impact: 2 },
  // Mobility
  { id: 'hip_90', name: '90/90 Hip Stretch', category: 'mobility', pattern: 'core', difficulty: 1, equipment: [], impact: 1 },
  { id: 'cat_cow', name: 'Cat-Cow', category: 'mobility', pattern: 'core', difficulty: 1, equipment: [], impact: 1 },
  { id: 'couch', name: 'Couch Stretch', category: 'mobility', pattern: 'hinge', difficulty: 2, equipment: [], impact: 1 },
];

function findExercises({ pattern, category, equipment = [], maxDifficulty = 5, blocked = [] } = {}) {
  return EXERCISES.filter(e => {
    if (e.difficulty > maxDifficulty) return false;
    if (blocked.includes(e.id)) return false;
    if (pattern && e.pattern !== pattern) return false;
    if (category && e.category !== category) return false;
    if (e.equipment.length && !e.equipment.every(eq => equipment.includes(eq))) return false;
    return true;
  });
}

function getExercise(id) {
  return EXERCISES.find(e => e.id === id);
}

module.exports = { EXERCISES, findExercises, getExercise };
