# Supabase Configuration

This directory contains Supabase client configurations for Next.js App Router.

## Setup

1. Create a `.env.local` file in the root directory with the following variables:

```env
# Supabase Configuration
# Get these values from your Supabase project dashboard: https://app.supabase.com

# Public URL - safe to expose (used in client-side code)
NEXT_PUBLIC_SUPABASE_URL=your-project-url

# Anon Key - safe to expose (used in client-side code)
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Service Role Key - NEVER expose this to the client (used in server-side code only)
# This key bypasses Row Level Security (RLS) - use with caution!
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

2. Replace the placeholder values with your actual Supabase project credentials from your [Supabase Dashboard](https://app.supabase.com).

## Files

### `client.ts`
- **Use in**: Client Components (`"use client"` directive)
- **Key**: `NEXT_PUBLIC_SUPABASE_ANON_KEY` (safe to expose)
- **Purpose**: Client-side database operations, authentication, real-time subscriptions
- **Example**:
  ```tsx
  "use client";
  import { supabase } from '@/lib/supabase/client';
  
  const { data } = await supabase.from('users').select();
  ```

### `server.ts`
- **Use in**: Server Components, Server Actions, Route Handlers
- **Key**: `SUPABASE_SERVICE_ROLE_KEY` (private, never exposed)
- **Purpose**: Server-side operations that bypass RLS, admin operations
- **Example**:
  ```tsx
  import { createServerClient } from '@/lib/supabase/server';
  
  const supabase = createServerClient();
  const { data } = await supabase.from('users').select();
  ```

## Testing Connection

Test your Supabase connection by visiting:
```
GET /api/supabase-test
```

This endpoint verifies:
- Environment variables are configured correctly
- Supabase client can connect
- Service role key has proper permissions

## Security Notes

⚠️ **IMPORTANT**: 
- Never import `server.ts` in client components
- The service role key bypasses Row Level Security (RLS)
- Only use the service role key on the server side
- The anon key is safe to expose in client-side code
