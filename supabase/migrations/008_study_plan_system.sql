-- AI Study Plan System - Complete MVP Schema
-- This migration creates all necessary tables for the study plan system

-- Study Plans table (recreate if dropped)
CREATE TABLE IF NOT EXISTS study_plans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  subject TEXT,
  exam_date DATE,
  study_duration_weeks INTEGER,
  weekly_hours INTEGER,
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'completed', 'paused', 'archived')),
  settings JSONB DEFAULT '{}'::jsonb,
  learning_preferences JSONB DEFAULT '{}'::jsonb,
  materials JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Sessions table (recreate if dropped)
CREATE TABLE IF NOT EXISTS sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  plan_id UUID NOT NULL,
  day INTEGER NOT NULL, -- Keep for backward compatibility
  day_index INTEGER NOT NULL, -- New field for better indexing (set to same as day)
  type VARCHAR(20) NOT NULL CHECK (type IN ('video', 'quiz', 'flashcards', 'summary')),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  scheduled_date DATE,
  status VARCHAR(20) DEFAULT 'locked' CHECK (status IN ('locked', 'available', 'completed', 'skipped')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(plan_id, day),
  UNIQUE(plan_id, day_index)
);

-- Session Content table (separate for better structure)
CREATE TABLE IF NOT EXISTS session_content (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID NOT NULL,
  content_type TEXT NOT NULL CHECK (content_type IN ('video', 'summary', 'quiz', 'flashcards')),
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(session_id)
);

-- Quiz Attempts table
CREATE TABLE IF NOT EXISTS quiz_attempts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID NOT NULL,
  user_id UUID NOT NULL,
  answers JSONB NOT NULL DEFAULT '{}'::jsonb,
  score INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Study Plan Generations table (for rate limiting)
CREATE TABLE IF NOT EXISTS study_plan_generations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL,
  plan_id UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_study_plans_user ON study_plans(user_id);
CREATE INDEX IF NOT EXISTS idx_study_plans_status ON study_plans(user_id, status);
CREATE INDEX IF NOT EXISTS idx_sessions_plan ON sessions(plan_id);
CREATE INDEX IF NOT EXISTS idx_sessions_plan_day ON sessions(plan_id, day);
CREATE INDEX IF NOT EXISTS idx_sessions_plan_day_index ON sessions(plan_id, day_index);
CREATE INDEX IF NOT EXISTS idx_sessions_status ON sessions(plan_id, status);
CREATE INDEX IF NOT EXISTS idx_session_content_session ON session_content(session_id);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_session ON quiz_attempts(session_id, user_id);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_user ON quiz_attempts(user_id);
-- Index on created_at for date filtering (no function needed - API uses gte filter)
CREATE INDEX IF NOT EXISTS idx_study_plan_generations_created_at ON study_plan_generations(user_id, created_at);

-- Disable RLS (MVP approach)
ALTER TABLE study_plans DISABLE ROW LEVEL SECURITY;
ALTER TABLE sessions DISABLE ROW LEVEL SECURITY;
ALTER TABLE session_content DISABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_attempts DISABLE ROW LEVEL SECURITY;
ALTER TABLE study_plan_generations DISABLE ROW LEVEL SECURITY;
