const router = require('express').Router();
const { EXERCISES, getExercise, findExercises } = require('../../../engine/src');

router.get('/', (req, res) => {
  const { pattern, category, equipment } = req.query;
  const eq = equipment ? equipment.split(',') : [];
  res.json(findExercises({ pattern, category, equipment: eq }));
});

router.get('/all', (_req, res) => res.json(EXERCISES));

router.get('/:id', (req, res) => {
  const ex = getExercise(req.params.id);
  if (!ex) return res.status(404).json({ error: 'not found' });
  res.json(ex);
});

module.exports = router;
