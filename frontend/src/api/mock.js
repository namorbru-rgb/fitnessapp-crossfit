/**
 * Mock-Daten und Engine-Wrapper für die Frontend-Demo.
 * In Production ersetzt durch HTTP-Aufrufe an /api.
 */

import { WODGenerator } from '../../../engine/src';

export const mockUser = {
  id: 'demo',
  name: 'Demo Athlete',
  level: 3,
  goals: ['strength', 'vo2max', 'technique'],
  equipment: ['barbell', 'rack', 'kettlebell', 'dumbbells', 'pullup_bar', 'rings', 'rower', 'bike', 'rope'],
  restrictions: [],
  trainingDays: ['mon', 'wed', 'fri'],
  trainingTime: '05:00',
  defaultDurationMin: 60,
  cycleStart: '2026-04-01',
};

export const mockBaseline = { hrv: 60, restingHr: 54 };

export const mockHistory = [
  {
    date: '2026-04-22',
    template: 'standard',
    blocks: [
      {
        kind: 'strength',
        exercises: [{ id: 'back_squat', name: 'Back Squat', pattern: 'squat', impact: 3, volume: 5, weight: 90, lastRpe: 7 }],
      },
      {
        kind: 'wod',
        exercises: [
          { id: 'pullup', name: 'Pull-up', pattern: 'pull', impact: 2, volume: 30 },
          { id: 'burpee', name: 'Burpee', pattern: 'engine', impact: 2, volume: 40 },
        ],
      },
    ],
  },
  {
    date: '2026-04-24',
    template: 'engine',
    blocks: [
      {
        kind: 'wod',
        exercises: [
          { id: 'row_500', name: 'Row 500m', pattern: 'engine', impact: 2, volume: 5 },
          { id: 'kb_swing', name: 'Kettlebell Swing', pattern: 'hinge', impact: 2, volume: 50 },
        ],
      },
    ],
  },
];

export function generateMockWod({ user, history, readiness, baseline }) {
  const gen = new WODGenerator({ user, history, readiness, baseline, today: new Date() });
  return { id: `wod_${Date.now()}`, ...gen.generate() };
}
