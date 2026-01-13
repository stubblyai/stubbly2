# Root Cause Analysis - Auth Flow Breakdown

## THE CRITICAL BUG

### Problem Statement
Middleware uses `createServerClient()` which uses **SERVICE ROLE KEY** and cannot read user auth cookies.

### Technical Details

**Current Implementation:**
```typescript
// middleware.ts:30
const supabase = createServerClient(); // Uses SERVICE_ROLE_KEY

// lib/supabase/server.ts:17-32
export function createServerClient() {
  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,  // ❌ Does NOT persist sessions
    },
  });
}
```

**Why This Fails:**
1. Service Role Key = Admin key that bypasses RLS
2. `persistSession: false` = Does NOT handle cookies/sessions
3. Service Role client is for server-side admin operations, NOT user sessions
4. Middleware needs to READ cookies from the request to verify user session
5. Service Role client IGNORES cookies - it always acts as admin

**What Happens:**
```
User signs up (client-side)
  → supabase.auth.signUp() sets cookies: sb-access-token, sb-refresh-token
  → Redirect to /onboarding/step-1
  → Middleware runs
  → createServerClient() uses SERVICE_ROLE_KEY
  → supabase.auth.getUser() tries to get user
  → Service role client CANNOT read cookies
  → getUser() returns null (no user)
  → Middleware thinks user is not authenticated
  → Redirects to /auth
```

### The Correct Solution

Middleware needs a client that:
1. Reads cookies from `NextRequest`
2. Uses ANON key (not service role)
3. Can verify user sessions from cookies

**Two Options:**
1. Install `@supabase/ssr` package (recommended by Supabase)
2. Create manual cookie-based client (more complex)

### Files That Need Changes

1. **lib/supabase/middleware.ts** (NEW) - Cookie-based client for middleware
2. **middleware.ts** - Use cookie-based client instead of service role
3. Keep **lib/supabase/server.ts** as-is (correct for server actions)

### Next Steps

1. Add debug logs to confirm cookies are present ✅ (DONE)
2. Create middleware-specific Supabase client
3. Update middleware to use cookie-based client
4. Test full flow
5. Remove debug logs
