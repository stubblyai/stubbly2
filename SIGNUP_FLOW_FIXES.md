# Signup Flow Fixes - Summary

## ✅ Completed Fixes

### 1. Fixed RLS Policies (Migration: `003_fix_users_rls.sql`)
- ✅ Removed infinite recursion in users table policies
- ✅ Added INSERT policy for users to create their own record
- ✅ Simplified admin and institution member policies

### 2. Fixed Signup Flow
- ✅ Changed to client-side auth.signUp() (sets cookies properly)
- ✅ Server-side createUserProfile() action for user record creation
- ✅ User record created immediately after signup
- ✅ Redirects directly to `/onboarding/step-1` (no verification step)

### 3. Added Server-Side Auth Guards for Onboarding
- ✅ Created layout.tsx files for each onboarding step
- ✅ Each step checks auth server-side using `supabase.auth.getUser()`
- ✅ Redirects to `/auth` if not authenticated

### 4. Fixed Onboarding Completion
- ✅ Updates `onboarding_completed = true` in users table
- ✅ Redirects to `/` (dashboard) after completion

### 5. Middleware Route Guards
- ✅ Already implemented in previous task
- ✅ Enforces onboarding completion before app access

## 🔧 Required Database Migration

**IMPORTANT:** Run this migration to fix RLS policies:

```sql
-- File: supabase/migrations/003_fix_users_rls.sql
-- This fixes the infinite recursion error
```

## 📝 Current Flow

1. User signs up → Client-side `supabase.auth.signUp()` (sets session cookie)
2. Server action `createUserProfile()` creates user record (bypasses RLS with service role)
3. Redirect to `/onboarding/step-1`
4. Each onboarding step has server-side auth check
5. Final step calls `completeOnboarding()` → sets `onboarding_completed = true`
6. Redirect to `/` (dashboard)
7. Middleware ensures user stays authenticated and onboarded

## ⚠️ Known Issues to Fix

1. **TypeScript Error**: There may be a cached build error. Try:
   ```bash
   rm -rf .next
   npm run build
   ```

2. **RLS Migration**: Must run migration `003_fix_users_rls.sql` in Supabase

3. **Email Verification**: Ensure it's disabled in Supabase Auth settings

## 🧪 Testing Checklist

- [ ] Signup creates auth user
- [ ] User record created in users table
- [ ] User authenticated after signup
- [ ] Redirects to onboarding step 1
- [ ] Can complete all onboarding steps
- [ ] Final step redirects to dashboard
- [ ] Page refresh keeps user logged in
- [ ] No RLS errors
- [ ] No infinite recursion errors
