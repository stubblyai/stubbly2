-- Enable Row Level Security on all tables
ALTER TABLE institutions ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE study_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE session_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE session_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- ============================================
-- INSTITUTIONS POLICIES
-- ============================================
-- Anyone can read institutions (public data)
CREATE POLICY "Institutions are viewable by everyone"
  ON institutions FOR SELECT
  USING (true);

-- Only admins can create/update/delete institutions
CREATE POLICY "Only admins can modify institutions"
  ON institutions FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'admin'
    )
  );

-- ============================================
-- USERS POLICIES
-- ============================================
-- Users can read their own profile
CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  USING (auth.uid() = id);

-- Admins can view all users
CREATE POLICY "Admins can view all users"
  ON users FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'admin'
    )
  );

-- Users from same institution can view each other (for instructors/students)
CREATE POLICY "Institution members can view each other"
  ON users FOR SELECT
  USING (
    institution_id IN (
      SELECT institution_id FROM users WHERE id = auth.uid()
    )
  );

-- ============================================
-- STUDY PLANS POLICIES
-- ============================================
-- Users can view their own study plans
CREATE POLICY "Users can view own study plans"
  ON study_plans FOR SELECT
  USING (user_id = auth.uid());

-- Users can create their own study plans
CREATE POLICY "Users can create own study plans"
  ON study_plans FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- Users can update their own study plans
CREATE POLICY "Users can update own study plans"
  ON study_plans FOR UPDATE
  USING (user_id = auth.uid());

-- Users can delete their own study plans
CREATE POLICY "Users can delete own study plans"
  ON study_plans FOR DELETE
  USING (user_id = auth.uid());

-- Instructors can view their students' study plans
CREATE POLICY "Instructors can view students' study plans"
  ON study_plans FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'instructor'
      AND users.institution_id = (
        SELECT institution_id FROM users WHERE users.id = study_plans.user_id
      )
    )
  );

-- ============================================
-- SESSIONS POLICIES
-- ============================================
-- Users can view sessions from their own study plans
CREATE POLICY "Users can view own sessions"
  ON sessions FOR SELECT
  USING (
    plan_id IN (
      SELECT id FROM study_plans WHERE user_id = auth.uid()
    )
  );

-- Only system (via service role) can create/update sessions
-- (Sessions are AI-generated, not user-created)
CREATE POLICY "Service role can manage sessions"
  ON sessions FOR ALL
  USING (false); -- This will only work with service role key

-- Instructors can view their students' sessions
CREATE POLICY "Instructors can view students' sessions"
  ON sessions FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'instructor'
      AND users.institution_id = (
        SELECT u.institution_id 
        FROM study_plans sp
        JOIN users u ON u.id = sp.user_id
        WHERE sp.id = sessions.plan_id
      )
    )
  );

-- ============================================
-- SESSION COMPLETIONS POLICIES
-- ============================================
-- Users can view their own session completions
CREATE POLICY "Users can view own session completions"
  ON session_completions FOR SELECT
  USING (user_id = auth.uid());

-- Users can create their own session completions
CREATE POLICY "Users can create own session completions"
  ON session_completions FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- Users can update their own session completions
CREATE POLICY "Users can update own session completions"
  ON session_completions FOR UPDATE
  USING (user_id = auth.uid());

-- Instructors can view their students' completions
CREATE POLICY "Instructors can view students' completions"
  ON session_completions FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'instructor'
      AND users.institution_id = (
        SELECT u.institution_id FROM users u WHERE u.id = session_completions.user_id
      )
    )
  );

-- ============================================
-- SESSION ATTEMPTS POLICIES
-- ============================================
-- Users can view their own session attempts
CREATE POLICY "Users can view own session attempts"
  ON session_attempts FOR SELECT
  USING (user_id = auth.uid());

-- Users can create their own session attempts
CREATE POLICY "Users can create own session attempts"
  ON session_attempts FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- Users can update their own session attempts
CREATE POLICY "Users can update own session attempts"
  ON session_attempts FOR UPDATE
  USING (user_id = auth.uid());

-- Instructors can view their students' attempts
CREATE POLICY "Instructors can view students' attempts"
  ON session_attempts FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'instructor'
      AND users.institution_id = (
        SELECT u.institution_id FROM users u WHERE u.id = session_attempts.user_id
      )
    )
  );

-- ============================================
-- PROJECTS POLICIES
-- ============================================
-- Users can view their own projects
CREATE POLICY "Users can view own projects"
  ON projects FOR SELECT
  USING (user_id = auth.uid());

-- Users can create their own projects
CREATE POLICY "Users can create own projects"
  ON projects FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- Users can update their own projects
CREATE POLICY "Users can update own projects"
  ON projects FOR UPDATE
  USING (user_id = auth.uid());

-- Users can delete their own projects
CREATE POLICY "Users can delete own projects"
  ON projects FOR DELETE
  USING (user_id = auth.uid());
