# Full Auth Flow Audit Report

## CRITICAL ROOT CAUSE IDENTIFIED

### The Problem

**Middleware is using SERVICE ROLE client which CANNOT read auth cookies!**

Location: `middleware.ts:30` uses `createServerClient()` from `lib/supabase/server.ts`

Current implementation:
- Uses `SUPABASE_SERVICE_ROLE_KEY`
- Has `persistSession: false`
- Has `autoRefreshToken: false`
- **DOES NOT READ COOKIES from the request**

This means:
1. Client-side signup sets auth cookies ✅
2. Middleware tries to get user with service role client ❌
3. Service role client doesn't read cookies, so `getUser()` returns no user ❌
4. Middleware thinks user is not authenticated ❌
5. Redirects to `/auth` even though user IS authenticated ❌

### Why This Happens

The service role key is meant for ADMIN operations that bypass RLS. It does NOT handle user sessions or cookies. For middleware, we need a client that:
- Reads cookies from `NextRequest`
- Uses the ANON key (not service role)
- Can verify user sessions

### The Fix

Middleware needs to use `@supabase/ssr` package's `createServerClient` that accepts `cookies()` from Next.js 14.

### Flow Analysis

#### Current Broken Flow:
```
1. User signs up (client-side)
   → supabase.auth.signUp() sets cookies ✅
   
2. Redirect to /onboarding/step-1
   → Middleware runs
   → Uses service role client (wrong!)
   → Cannot read cookies
   → getUser() returns null
   → Redirects to /auth ❌
```

#### Expected Fixed Flow:
```
1. User signs up (client-side)
   → supabase.auth.signUp() sets cookies ✅
   
2. Redirect to /onboarding/step-1
   → Middleware runs
   → Uses cookie-based client
   → Reads cookies from request
   → getUser() returns user ✅
   → Checks onboarding_completed
   → Allows access to onboarding ✅
```

## Files to Fix

1. **lib/supabase/middleware.ts** (NEW) - Cookie-based client for middleware
2. **middleware.ts** - Use cookie-based client instead of service role
3. **lib/supabase/server.ts** - Keep service role for server actions (correct usage)

## Next Steps

1. Install `@supabase/ssr` package (if not already installed)
2. Create middleware-specific Supabase client
3. Update middleware to use cookie-based client
4. Add debug logs
5. Test full flow
6. Clean up
