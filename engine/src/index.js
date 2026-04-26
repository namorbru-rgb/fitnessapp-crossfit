/**
 * Engine Public API
 */

const WODGenerator = require('./wodGenerator');
const { TEMPLATES } = require('./templates');
const { EXERCISES, findExercises, getExercise } = require('./exerciseDb');
const { calcReadinessScore, classifyReadiness } = require('./readiness');
const { calcMuscleLoad, freshPatterns, overloadedPatterns } = require('./fatigue');
const { currentPhase, phaseModifiers, DEFAULT_CYCLE } = require('./periodization');
const { analyzeSet } = require('./setAnalyzer');
const { PATTERNS } = require('./movementPatterns');

module.exports = {
  WODGenerator,
  TEMPLATES,
  EXERCISES,
  PATTERNS,
  findExercises,
  getExercise,
  calcReadinessScore,
  classifyReadiness,
  calcMuscleLoad,
  freshPatterns,
  overloadedPatterns,
  currentPhase,
  phaseModifiers,
  DEFAULT_CYCLE,
  analyzeSet,
};
