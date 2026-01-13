-- Disable RLS on all tables
-- This migration ensures no RLS policies interfere with the minimal MVP

ALTER TABLE users DISABLE ROW LEVEL SECURITY;
ALTER TABLE institutions DISABLE ROW LEVEL SECURITY;

-- Drop all existing policies on users table
DROP POLICY IF EXISTS "Users can insert own profile" ON users;
DROP POLICY IF EXISTS "Admins can view all users" ON users;
DROP POLICY IF EXISTS "Institution members can view each other" ON users;
DROP POLICY IF EXISTS "Users can view own profile" ON users;
DROP POLICY IF EXISTS "Users can update own profile" ON users;

-- Drop policies on other tables if they exist
DROP POLICY IF EXISTS "Institutions are viewable by everyone" ON institutions;
DROP POLICY IF EXISTS "Only admins can modify institutions" ON institutions;

-- Note: Other tables (study_plans, sessions, etc.) are dropped in 005_simplify_users_table.sql
-- So we don't need to drop their policies here
