/**
 * WOD Trainer App — Backend API
 * Express + WOD-Engine. In Production mit PostgreSQL hinter pg / Prisma.
 */

const express = require('express');
const wods = require('./routes/wods');
const readiness = require('./routes/readiness');
const results = require('./routes/results');
const exercises = require('./routes/exercises');

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.use('/api/wods', wods);
app.use('/api/readiness', readiness);
app.use('/api/results', results);
app.use('/api/exercises', exercises);

const PORT = process.env.PORT || 4000;
if (require.main === module) {
  app.listen(PORT, () => console.log(`WOD API on :${PORT}`));
}

module.exports = app;
