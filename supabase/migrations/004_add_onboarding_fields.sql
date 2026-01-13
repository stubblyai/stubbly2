-- Add onboarding fields to users table
-- These fields store the answers collected during the onboarding process

ALTER TABLE users
ADD COLUMN IF NOT EXISTS age INTEGER,
ADD COLUMN IF NOT EXISTS education_level TEXT,
ADD COLUMN IF NOT EXISTS heard_about_us TEXT,
ADD COLUMN IF NOT EXISTS country TEXT,
ADD COLUMN IF NOT EXISTS primary_language TEXT,
ADD COLUMN IF NOT EXISTS goals TEXT,
ADD COLUMN IF NOT EXISTS main_area_of_interest TEXT;

-- Add comments for documentation
COMMENT ON COLUMN users.age IS 'User age collected during onboarding';
COMMENT ON COLUMN users.education_level IS 'Education level: High School | Undergraduate | Graduate | Postgraduate | Professional';
COMMENT ON COLUMN users.heard_about_us IS 'How user heard about us: Social Media | Friend/Colleague | Search Engine | Advertisement | Other';
COMMENT ON COLUMN users.country IS 'User country';
COMMENT ON COLUMN users.primary_language IS 'User primary language';
COMMENT ON COLUMN users.goals IS 'Learning/Teaching goals';
COMMENT ON COLUMN users.main_area_of_interest IS 'Main area of interest';
