-- Simplify users table - remove all complexity
-- Drop existing users table and recreate with minimal structure

-- First, drop dependent tables if they exist (we'll recreate them later if needed)
DROP TABLE IF EXISTS session_attempts CASCADE;
DROP TABLE IF EXISTS session_completions CASCADE;
DROP TABLE IF EXISTS sessions CASCADE;
DROP TABLE IF EXISTS study_plans CASCADE;
DROP TABLE IF EXISTS projects CASCADE;

-- Drop users table
DROP TABLE IF EXISTS users CASCADE;

-- Create minimal users table (NO foreign keys, NO constraints except PK, NO triggers)
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  age INTEGER,
  education_level TEXT,
  discovery_source TEXT,
  country TEXT,
  primary_language TEXT,
  goals TEXT,
  interests TEXT,
  avatar_url TEXT,
  onboarding_completed BOOLEAN DEFAULT FALSE
);

-- Disable RLS completely for users table
ALTER TABLE users DISABLE ROW LEVEL SECURITY;

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_onboarding ON users(onboarding_completed);
