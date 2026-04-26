/**
 * Smoke test — verifiziert, dass der Generator deterministisch
 * sinnvolle WODs liefert.
 */
const assert = require('assert');
const { WODGenerator, analyzeSet } = require('../src');

function test(name, fn) {
  try { fn(); console.log(`  ok  ${name}`); }
  catch (e) { console.error(`  FAIL ${name}`); console.error(e); process.exit(1); }
}

console.log('WOD Engine smoke tests');

const baseUser = {
  id: 'u1',
  name: 'Test',
  level: 3,
  equipment: ['barbell', 'rack', 'kettlebell', 'dumbbells', 'pullup_bar', 'rower', 'bike', 'rope', 'rings'],
  goals: ['strength', 'vo2max'],
  cycleStart: '2026-04-01',
};

test('generates standard WOD with all required blocks', () => {
  const gen = new WODGenerator({
    user: baseUser,
    readiness: { sleep: 4, energy: 4, motivation: 4, soreness: 2 },
    today: new Date('2026-04-26'),
  });
  const wod = gen.generate();
  assert.ok(wod.blocks.length >= 3, 'should have multiple blocks');
  assert.ok(wod.blocks.some(b => b.kind === 'warmup'), 'has warmup');
  assert.ok(wod.blocks.some(b => b.kind === 'cooldown'), 'has cooldown');
  assert.ok(wod.readinessScore > 60, 'high readiness score');
  assert.ok(wod.reasoning.length, 'has reasoning');
});

test('low readiness triggers recovery template', () => {
  const gen = new WODGenerator({
    user: baseUser,
    readiness: { sleep: 1, energy: 1, motivation: 2, soreness: 5 },
    today: new Date('2026-04-26'),
  });
  const wod = gen.generate();
  assert.strictEqual(wod.template, 'recovery');
  assert.ok(wod.readinessScore < 40);
});

test('respects equipment restrictions', () => {
  const gen = new WODGenerator({
    user: { ...baseUser, equipment: [] }, // bodyweight only
    readiness: { sleep: 4, energy: 4, motivation: 4, soreness: 2 },
    today: new Date('2026-04-26'),
  });
  const wod = gen.generate();
  for (const block of wod.blocks) {
    for (const ex of block.exercises) {
      assert.ok(!['back_squat', 'deadlift', 'kb_swing'].includes(ex.id),
        `unexpected eq exercise: ${ex.id}`);
    }
  }
});

test('blocks restricted movements', () => {
  const gen = new WODGenerator({
    user: { ...baseUser, restrictions: ['back'] },
    readiness: { sleep: 4, energy: 4, motivation: 4, soreness: 2 },
    today: new Date('2026-04-26'),
  });
  const wod = gen.generate();
  for (const block of wod.blocks) {
    for (const ex of block.exercises) {
      assert.notStrictEqual(ex.id, 'deadlift', 'deadlift should be blocked');
      assert.notStrictEqual(ex.id, 'power_clean', 'power_clean should be blocked');
    }
  }
});

test('analyzeSet detects unbroken+easy → progression', () => {
  const r = analyzeSet({ plannedReps: 10, actualReps: 10, splits: [], unbroken: true, rpe: 6 });
  assert.strictEqual(r.category, 'easy_unbroken');
  assert.ok(r.suggestion.weightDelta > 0);
});

test('analyzeSet detects heavy split', () => {
  const r = analyzeSet({ plannedReps: 10, actualReps: 6, splits: [3, 2, 1], unbroken: false, rpe: 9 });
  assert.strictEqual(r.category, 'heavy_split');
  assert.ok(r.suggestion.weightDelta < 0);
});

console.log('\nAll engine tests passed.');
