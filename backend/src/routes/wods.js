const router = require('express').Router();
const { WODGenerator } = require('../../../engine/src');

/**
 * POST /api/wods/generate
 * Body: { user, history, readiness, baseline, today? }
 */
router.post('/generate', (req, res) => {
  try {
    const gen = new WODGenerator(req.body);
    res.json(gen.generate());
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.get('/today/:userId', (req, res) => {
  // TODO: aus DB laden — hier nur Stub
  res.status(501).json({ error: 'Not implemented — wire to DB' });
});

module.exports = router;
