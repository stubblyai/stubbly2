-- Fix RLS policies for users table
-- Remove infinite recursion and add INSERT policy

-- Drop existing problematic policies
DROP POLICY IF EXISTS "Admins can view all users" ON users;
DROP POLICY IF EXISTS "Institution members can view each other" ON users;

-- Add INSERT policy - users can create their own record
CREATE POLICY "Users can insert own profile"
  ON users FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Simplified admin policy - check auth metadata instead of users table
-- Note: This requires admin role to be set in auth.users.raw_user_meta_data
-- For now, we'll use a simpler approach
CREATE POLICY "Admins can view all users"
  ON users FOR SELECT
  USING (
    -- Check if user has admin role in auth metadata
    (auth.jwt() ->> 'role') = 'admin'
    OR
    -- Or check if current user is viewing their own profile
    auth.uid() = id
  );

-- Simplified institution members policy
CREATE POLICY "Institution members can view each other"
  ON users FOR SELECT
  USING (
    -- Users can always view their own profile
    auth.uid() = id
    OR
    -- Or if they share the same institution_id (non-null)
    (
      institution_id IS NOT NULL
      AND institution_id IN (
        SELECT institution_id 
        FROM users 
        WHERE id = auth.uid() 
        AND institution_id IS NOT NULL
      )
    )
  );
