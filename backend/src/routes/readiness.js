const router = require('express').Router();
const { calcReadinessScore, classifyReadiness } = require('../../../engine/src');

/**
 * POST /api/readiness/score
 * Body: { manual, wearable, baseline }
 */
router.post('/score', (req, res) => {
  const score = calcReadinessScore(req.body || {});
  res.json({ score, tier: classifyReadiness(score) });
});

router.post('/log', (_req, res) => {
  // TODO: in readiness_logs persistieren
  res.status(201).json({ status: 'logged' });
});

module.exports = router;
