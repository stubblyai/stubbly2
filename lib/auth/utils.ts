// Minimal auth utils for server actions
// Simplified for MVP - no complex checks

import { createServerClient } from "@/lib/supabase/server";

export async function getServerUser(): Promise<{ id: string; email: string; full_name?: string; role?: string } | null> {
  try {
    const supabase = createServerClient();
    // For MVP, we'll use service role which bypasses auth
    // In a real app, you'd read the session from cookies
    // For now, return null - server actions should use client-side auth
    // This is a placeholder to prevent type errors
    return null;
  } catch (error) {
    return null;
  }
}
