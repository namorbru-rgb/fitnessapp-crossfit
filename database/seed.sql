-- WOD Trainer App — Seed Data

-- Templates
INSERT INTO training_templates (name, description, duration_min, duration_max, focus, block_layout) VALUES
('Standard WOD', 'Klassisches CrossFit Training', 45, 60, 'standard',
  '[{"kind":"warmup","min":8,"max":12},{"kind":"strength","min":15,"max":20},{"kind":"wod","min":12,"max":20},{"kind":"finisher","min":0,"max":5,"optional":true},{"kind":"cooldown","min":5,"max":8}]'),
('Krafttag', 'Heavy Strength + kurzer Metcon', 60, 75, 'strength',
  '[{"kind":"warmup","min":10,"max":12},{"kind":"strength","min":25,"max":35},{"kind":"wod","min":8,"max":12},{"kind":"cooldown","min":5,"max":8}]'),
('Engine / VO2max', 'Intervalle für aerobe Power', 40, 55, 'engine',
  '[{"kind":"warmup","min":10,"max":12},{"kind":"wod","min":20,"max":30},{"kind":"finisher","min":0,"max":5,"optional":true},{"kind":"cooldown","min":8,"max":10}]'),
('Recovery / Deload', 'Mobility + leichte Technik', 30, 45, 'recovery',
  '[{"kind":"warmup","min":10,"max":15},{"kind":"strength","min":15,"max":20,"goal":"technique"},{"kind":"cooldown","min":10,"max":15}]'),
('Kurz-WOD 30 Min', 'Effizientes Training für volle Tage', 25, 30, 'short',
  '[{"kind":"warmup","min":5,"max":8},{"kind":"wod","min":15,"max":18},{"kind":"cooldown","min":3,"max":5}]');

-- Exercises (Bewegungsmuster-Datenbank)
INSERT INTO exercises (name, category, pattern, difficulty, equipment, technique, impact) VALUES
-- Squat
('Back Squat', 'strength', 'squat', 3, '["barbell","rack"]', 'Hüfte unter Knie, Brust hoch, Knie über Zehen', 3),
('Front Squat', 'strength', 'squat', 4, '["barbell","rack"]', 'Ellbogen hoch, aufrechter Rumpf', 3),
('Air Squat', 'gymnastics', 'squat', 1, '[]', 'Hüfte unter Knie, Fersen am Boden', 2),
('Goblet Squat', 'kettlebell', 'squat', 2, '["kettlebell"]', 'Kettlebell vor Brust, aufrecht', 2),
('Pistol Squat', 'gymnastics', 'squat', 5, '[]', 'Einbeinige Kniebeuge, kontrolliert', 3),
-- Hinge
('Deadlift', 'strength', 'hinge', 3, '["barbell"]', 'Hüfte zurück, neutraler Rücken', 4),
('Sumo Deadlift', 'strength', 'hinge', 3, '["barbell"]', 'Breiter Stand, Brust hoch', 3),
('Kettlebell Swing', 'kettlebell', 'hinge', 2, '["kettlebell"]', 'Hüft-Drive, Kettlebell auf Schulterhöhe', 2),
('Romanian Deadlift', 'strength', 'hinge', 3, '["barbell"]', 'Knie leicht gebeugt, Hüfte nach hinten', 3),
('Power Clean', 'strength', 'hinge', 5, '["barbell"]', 'Explosiv, schnelles Catch', 4),
-- Push
('Strict Press', 'strength', 'push', 3, '["barbell"]', 'Bauch fest, Stange über Kopf', 2),
('Push Press', 'strength', 'push', 3, '["barbell"]', 'Leichte Kniebeuge, Bein-Drive', 3),
('Push Jerk', 'strength', 'push', 4, '["barbell"]', 'Dip-Drive, unter Last drücken', 3),
('Push-up', 'gymnastics', 'push', 2, '[]', 'Körperspannung, Brust zum Boden', 1),
('Handstand Push-up', 'gymnastics', 'push', 5, '["wall"]', 'An der Wand, kontrolliert', 3),
('DB Bench Press', 'strength', 'push', 2, '["dumbbells","bench"]', 'Volle ROM, Schultern stabil', 2),
-- Pull
('Pull-up', 'gymnastics', 'pull', 3, '["pullup_bar"]', 'Brust zur Stange, voller Hang', 2),
('Chest-to-bar', 'gymnastics', 'pull', 4, '["pullup_bar"]', 'Brust berührt Stange', 3),
('Muscle-up', 'gymnastics', 'pull', 5, '["rings","pullup_bar"]', 'Hoher Pull, Transition', 4),
('Bent-over Row', 'strength', 'pull', 2, '["barbell"]', 'Hüfte gebeugt, Rumpf fest', 2),
('Ring Row', 'gymnastics', 'pull', 2, '["rings"]', 'Brust zu Ringen, Rumpf gerade', 1),
-- Carry
('Farmers Carry', 'strength', 'carry', 2, '["dumbbells"]', 'Aufrecht, Schultern fest', 2),
('Sandbag Carry', 'strength', 'carry', 3, '["sandbag"]', 'Bear-Hug, neutraler Rücken', 3),
('Yoke Walk', 'strength', 'carry', 4, '["yoke"]', 'Brust hoch, kurze Schritte', 4),
-- Core
('Plank', 'gymnastics', 'core', 1, '[]', 'Gerade Linie Kopf-Ferse', 1),
('Toes-to-bar', 'gymnastics', 'core', 4, '["pullup_bar"]', 'Hohle Position, Beine schließen', 3),
('Hollow Hold', 'gymnastics', 'core', 2, '[]', 'Unterer Rücken am Boden', 1),
('GHD Sit-up', 'gymnastics', 'core', 3, '["ghd"]', 'Kontrollierte ROM', 3),
('V-up', 'gymnastics', 'core', 2, '[]', 'Hand-Fuß-Berührung', 1),
-- Engine
('Row 500m', 'engine', 'engine', 2, '["rower"]', 'Beine-Hüfte-Arme', 2),
('Assault Bike 1min', 'engine', 'engine', 2, '["bike"]', 'Beine + Arme synchron', 2),
('Run 400m', 'engine', 'engine', 2, '[]', 'Gleichmäßiges Tempo', 3),
('Burpee', 'conditioning', 'engine', 2, '[]', 'Brust am Boden, Sprung', 2),
('Double Under', 'conditioning', 'engine', 3, '["rope"]', 'Handgelenks-Drehung', 2),
('SkiErg 250m', 'engine', 'engine', 2, '["skierg"]', 'Hüft-Drive, Arme ziehen', 2),
-- Mobility
('90/90 Hip Stretch', 'mobility', 'core', 1, '[]', 'Beide Hüften 90 Grad', 1),
('Cat-Cow', 'mobility', 'core', 1, '[]', 'Atemfluss, Wirbelsäule mobilisieren', 1),
('Couch Stretch', 'mobility', 'hinge', 2, '["wall"]', 'Hüftbeuger dehnen', 1);

-- Demo-User
INSERT INTO users (name, email, level, goals, equipment) VALUES
('Demo Athlete', 'demo@wodtrainer.app', 3,
 '["strength","vo2max","technique"]',
 '["barbell","rack","kettlebell","dumbbells","pullup_bar","rings","rower","bike","rope"]');
