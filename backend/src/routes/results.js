const router = require('express').Router();
const { analyzeSet } = require('../../../engine/src');

router.post('/log', (_req, res) => {
  // TODO: training_results + set_execution persistieren
  res.status(201).json({ status: 'logged' });
});

/**
 * POST /api/results/analyze-set
 * Body: { plannedReps, actualReps, splits, unbroken, rpe }
 */
router.post('/analyze-set', (req, res) => {
  res.json(analyzeSet(req.body || {}));
});

module.exports = router;
