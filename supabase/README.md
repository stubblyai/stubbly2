# Supabase Database Setup

This directory contains SQL migration files for setting up the Stubbly.ai database schema.

## Setup Instructions

1. **Run Migrations in Supabase Dashboard:**
   - Go to your Supabase project dashboard: https://app.supabase.com
   - Navigate to **SQL Editor**
   - Run the migrations in order:
     1. First, run `001_initial_schema.sql` to create all tables, indexes, and triggers
     2. Then, run `002_rls_policies.sql` to enable Row Level Security and create policies

2. **Or Use Supabase CLI:**
   ```bash
   # If you have Supabase CLI installed
   supabase db push
   ```

## Migration Files

### `001_initial_schema.sql`
Creates all database tables:
- `institutions` - Institution/university data
- `users` - User profiles (extends Supabase auth.users)
- `study_plans` - Study plans created by users
- `sessions` - Learning sessions within study plans
- `session_completions` - Tracks session completion status
- `session_attempts` - Tracks quiz/flashcard attempts
- `projects` - Study Buddy projects

Also creates:
- Indexes for better query performance
- Triggers to auto-update `updated_at` timestamps
- Foreign key constraints
- Check constraints for enum-like values

### `002_rls_policies.sql`
Enables Row Level Security (RLS) on all tables and creates policies:
- Users can only access their own data
- Instructors can view their students' data (same institution)
- Admins have full access
- Service role bypasses RLS (for AI-generated sessions)

## Important Notes

1. **Service Role Key**: The service role key bypasses RLS. Only use it server-side for:
   - Creating AI-generated sessions
   - Admin operations
   - System-level operations

2. **Auth Integration**: The `users` table extends Supabase's `auth.users`. When a user signs up:
   - Supabase creates an auth record
   - Our server action creates a corresponding `users` record
   - They share the same UUID

3. **Session Creation**: Sessions are AI-generated and should be created using the service role key (server-side only) to bypass RLS.

4. **Testing**: After running migrations, test the connection using:
   ```
   GET /api/supabase-test
   ```

## Troubleshooting

- **RLS blocking queries**: Make sure you're using the correct Supabase client:
  - Client-side: Use `supabase` from `@/lib/supabase/client` (anon key)
  - Server-side: Use `createServerClient()` from `@/lib/supabase/server` (service role key)

- **Foreign key errors**: Ensure all referenced tables exist and IDs are valid UUIDs

- **Policy errors**: Check that the user is authenticated and has the correct role
