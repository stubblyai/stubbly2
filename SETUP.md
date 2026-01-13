# Stubbly.ai - Complete Setup Guide

This guide will walk you through setting up the complete Supabase integration for Stubbly.ai.

## Prerequisites

- Node.js 18+ installed
- A Supabase account (sign up at https://supabase.com)
- A Supabase project created

## Step 1: Environment Variables

1. Copy `.env.local` and fill in your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

Get these from: **Supabase Dashboard** → **Project Settings** → **API**

## Step 2: Database Setup

1. **Run Migrations in Supabase Dashboard:**
   - Go to your Supabase project: https://app.supabase.com
   - Navigate to **SQL Editor**
   - Run migrations in order:
     1. Copy and run `supabase/migrations/001_initial_schema.sql`
     2. Copy and run `supabase/migrations/002_rls_policies.sql`

2. **Verify Setup:**
   - Visit `http://localhost:3000/api/supabase-test`
   - You should see: `{"success":true,"message":"Supabase connection successful",...}`

## Step 3: Test Authentication

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Test Sign Up:**
   - Visit `http://localhost:3000/auth`
   - Click "SIGN UP"
   - Fill in the form and submit
   - Check Supabase Dashboard → **Authentication** → **Users** to see the new user

3. **Test Sign In:**
   - Sign in with the created account
   - You should be redirected to the dashboard

## Step 4: Test Server Actions

All server actions are ready to use:

### Auth Actions (`app/actions/auth.ts`):
- `signUp()` - Create new user
- `signIn()` - Sign in user
- `signOut()` - Sign out user
- `updateUserProfile()` - Update user profile
- `completeOnboarding()` - Mark onboarding as complete

### Study Plan Actions (`app/actions/study-plans.ts`):
- `createStudyPlan()` - Create a new study plan
- `getUserStudyPlans()` - Get all user's study plans
- `getStudyPlan()` - Get a single study plan
- `updateStudyPlan()` - Update a study plan
- `deleteStudyPlan()` - Delete a study plan

### Session Actions (`app/actions/sessions.ts`):
- `getPlanSessions()` - Get all sessions for a plan
- `getSession()` - Get a single session
- `completeSession()` - Mark session as completed
- `saveSessionAttempt()` - Save quiz/flashcard attempt
- `getSessionAttempts()` - Get all attempts for a session

### Project Actions (`app/actions/projects.ts`):
- `createProject()` - Create a new project
- `getUserProjects()` - Get all user's projects
- `updateProject()` - Update a project
- `deleteProject()` - Delete a project

## Step 5: Using Auth Context (Client-Side)

```tsx
"use client";

import { useAuth } from "@/contexts/AuthContext";

export default function MyComponent() {
  const { user, profile, loading, signOut } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>Not authenticated</div>;

  return (
    <div>
      <p>Welcome, {profile?.full_name || user.email}!</p>
      <button onClick={signOut}>Sign Out</button>
    </div>
  );
}
```

## Step 6: Using Server Actions (Server-Side)

```tsx
import { getUserStudyPlans } from "@/app/actions/study-plans";
import { getServerUser } from "@/lib/auth/utils";

export default async function MyServerComponent() {
  const user = await getServerUser();
  if (!user) return <div>Not authenticated</div>;

  const { data: plans } = await getUserStudyPlans();

  return (
    <div>
      {plans.map((plan) => (
        <div key={plan.id}>{plan.title}</div>
      ))}
    </div>
  );
}
```

## Architecture Overview

### Authentication Flow
1. User signs up → `signUp()` server action
2. Server action creates auth user and profile in `users` table
3. Auth context syncs client-side state
4. RLS policies ensure users can only access their own data

### Data Access
- **Client Components**: Use `supabase` from `@/lib/supabase/client` (anon key)
- **Server Components/Actions**: Use `createServerClient()` from `@/lib/supabase/server` (service role key)
- **Auth State**: Use `useAuth()` hook from `@/contexts/AuthContext`

### Security
- Row Level Security (RLS) enabled on all tables
- Users can only access their own data
- Instructors can view their students' data (same institution)
- Service role key only used server-side (never exposed to client)

## Troubleshooting

### "Missing Supabase environment variables"
- Check that `.env.local` exists and has all three variables
- Restart the dev server after changing `.env.local`

### "Unauthorized" errors
- Check that the user is authenticated
- Verify RLS policies are applied correctly
- Check that the user owns the resource they're trying to access

### "Session not found" errors
- Verify the session exists in the database
- Check that the user has access to the study plan
- Ensure RLS policies allow access

### Build errors
- Run `npm run build` to check for TypeScript errors
- Ensure all imports are correct
- Check that all environment variables are set

## Next Steps

1. **Create Institutions**: Add some test institutions in Supabase dashboard
2. **Test Onboarding**: Complete the onboarding flow
3. **Create Study Plans**: Test creating and managing study plans
4. **Generate Sessions**: Create AI-generated sessions (requires backend AI integration)

## Support

For issues or questions:
- Check the Supabase documentation: https://supabase.com/docs
- Review the migration files in `supabase/migrations/`
- Check RLS policies in `supabase/migrations/002_rls_policies.sql`
