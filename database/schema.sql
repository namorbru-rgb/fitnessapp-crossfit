-- WOD Trainer App — PostgreSQL Schema
-- Vollständig nach Spezifikation (Sektion 20)

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- =========================================================
-- USERS
-- =========================================================
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE,
  level INTEGER DEFAULT 2 CHECK (level BETWEEN 1 AND 4),
  goals JSONB DEFAULT '[]'::jsonb,
  equipment JSONB DEFAULT '[]'::jsonb,
  restrictions JSONB DEFAULT '[]'::jsonb,
  training_days JSONB DEFAULT '["mon","wed","fri"]'::jsonb,
  training_time TIME DEFAULT '05:00',
  delivery_offset_hours INTEGER DEFAULT 36,
  default_duration_min INTEGER DEFAULT 60,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =========================================================
-- EXERCISES (Bewegungsmuster-System)
-- =========================================================
CREATE TABLE exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT CHECK (category IN ('strength','gymnastics','conditioning','kettlebell','mobility','engine')),
  pattern TEXT CHECK (pattern IN ('squat','hinge','push','pull','carry','core','engine')),
  difficulty INTEGER CHECK (difficulty BETWEEN 1 AND 5),
  equipment JSONB DEFAULT '[]'::jsonb,
  technique TEXT,
  video_url TEXT,
  image_url TEXT,
  scalings JSONB DEFAULT '[]'::jsonb,
  substitutes JSONB DEFAULT '[]'::jsonb,
  recommended_weights JSONB DEFAULT '{}'::jsonb,
  impact INTEGER DEFAULT 2 CHECK (impact BETWEEN 1 AND 5),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_exercises_pattern ON exercises(pattern);
CREATE INDEX idx_exercises_category ON exercises(category);

-- =========================================================
-- TRAINING TEMPLATES
-- =========================================================
CREATE TABLE training_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  duration_min INTEGER,
  duration_max INTEGER,
  focus TEXT CHECK (focus IN ('standard','strength','engine','recovery','short')),
  block_layout JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =========================================================
-- TRAINING BLOCKS (wiederverwendbare Bausteine)
-- =========================================================
CREATE TABLE training_blocks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  kind TEXT CHECK (kind IN ('warmup','strength','wod','finisher','cooldown')),
  duration_min INTEGER,
  duration_max INTEGER,
  goal TEXT CHECK (goal IN ('strength','engine','technique','mobility')),
  intensity INTEGER CHECK (intensity BETWEEN 1 AND 10),
  pattern_categories JSONB DEFAULT '[]'::jsonb,
  required BOOLEAN DEFAULT FALSE,
  position INTEGER,
  weight DECIMAL DEFAULT 1.0
);

-- =========================================================
-- WODS (generierte Trainings)
-- =========================================================
CREATE TABLE wods (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  template_id UUID REFERENCES training_templates(id),
  template_name TEXT,
  blocks JSONB NOT NULL,
  cycle_phase TEXT,
  cycle_week INTEGER,
  generated_at TIMESTAMPTZ DEFAULT NOW(),
  delivered_at TIMESTAMPTZ,
  status TEXT DEFAULT 'scheduled' CHECK (status IN ('scheduled','delivered','in_progress','done','skipped'))
);
CREATE INDEX idx_wods_user_date ON wods(user_id, date);

-- =========================================================
-- READINESS LOGS (Tagesform)
-- =========================================================
CREATE TABLE readiness_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  sleep INTEGER CHECK (sleep BETWEEN 1 AND 5),
  energy INTEGER CHECK (energy BETWEEN 1 AND 5),
  motivation INTEGER CHECK (motivation BETWEEN 1 AND 5),
  soreness INTEGER CHECK (soreness BETWEEN 1 AND 5),
  pain JSONB DEFAULT '[]'::jsonb,
  notes TEXT,
  logged_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, date)
);

-- =========================================================
-- WEARABLE DATA
-- =========================================================
CREATE TABLE wearable_data (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  source TEXT CHECK (source IN ('apple_health','garmin','polar')),
  date DATE NOT NULL,
  hrv DECIMAL,
  resting_hr INTEGER,
  sleep_minutes INTEGER,
  sleep_score INTEGER,
  training_load DECIMAL,
  raw JSONB,
  synced_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_wearable_user_date ON wearable_data(user_id, date);

-- =========================================================
-- TRAINING RESULTS (Tracking)
-- =========================================================
CREATE TABLE training_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wod_id UUID REFERENCES wods(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  rounds INTEGER,
  total_reps INTEGER,
  goal_met BOOLEAN,
  hardest_exercise UUID REFERENCES exercises(id),
  feeling TEXT CHECK (feeling IN ('easy','good','hard','very_hard')),
  rpe INTEGER CHECK (rpe BETWEEN 1 AND 10),
  notes TEXT,
  duration_seconds INTEGER,
  logged_at TIMESTAMPTZ DEFAULT NOW()
);

-- =========================================================
-- SET EXECUTION (Satz-Analyse / Split-Logik)
-- =========================================================
CREATE TABLE set_execution (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  result_id UUID REFERENCES training_results(id) ON DELETE CASCADE,
  exercise_id UUID REFERENCES exercises(id),
  block_index INTEGER,
  set_index INTEGER,
  planned_reps INTEGER,
  actual_reps INTEGER,
  weight DECIMAL,
  splits JSONB DEFAULT '[]'::jsonb, -- e.g. [6,4]
  unbroken BOOLEAN,
  rpe INTEGER CHECK (rpe BETWEEN 1 AND 10),
  notes TEXT
);

-- =========================================================
-- WEIGHT HISTORY (1RM Tracking)
-- =========================================================
CREATE TABLE weight_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  exercise_id UUID REFERENCES exercises(id),
  weight DECIMAL NOT NULL,
  reps INTEGER NOT NULL,
  sets INTEGER DEFAULT 1,
  estimated_1rm DECIMAL,
  date DATE NOT NULL
);
CREATE INDEX idx_weight_history_user_ex ON weight_history(user_id, exercise_id);

-- =========================================================
-- PERIODIZATION CYCLES (4-6 Wochen Blöcke)
-- =========================================================
CREATE TABLE training_cycles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  phase TEXT CHECK (phase IN ('strength','vo2max','technique','deload')),
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  goal_summary TEXT
);
