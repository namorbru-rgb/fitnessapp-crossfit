-- WOD Trainer App — PostgreSQL Schema

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  level INTEGER DEFAULT 2, -- 1=Beginner, 2=Intermediate, 3=Advanced, 4=Elite
  goals JSONB,
  equipment JSONB,
  restrictions JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT CHECK (category IN ('strength','gymnastics','conditioning','kettlebell','mobility')),
  difficulty INTEGER CHECK (difficulty BETWEEN 1 AND 5),
  movement_type TEXT CHECK (movement_type IN ('push','pull','squat','hinge','core','carry')),
  equipment JSONB,
  video_url TEXT,
  image_url TEXT,
  scalings JSONB,
  substitutes JSONB,
  recommended_weights JSONB
);

CREATE TABLE workouts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  date DATE NOT NULL,
  template TEXT,
  blocks JSONB,
  generated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE workout_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workout_id UUID REFERENCES workouts(id),
  user_id UUID REFERENCES users(id),
  readiness JSONB,
  results JSONB,
  feeling TEXT CHECK (feeling IN ('easy','good','hard','very_hard')),
  notes TEXT,
  logged_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE weight_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  exercise_id UUID REFERENCES exercises(id),
  weight DECIMAL,
  reps INTEGER,
  sets INTEGER,
  date DATE NOT NULL
);
