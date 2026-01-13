"use client";

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

/**
 * Supabase client for client-side components
 * Uses the anon key (public) - safe to expose
 * 
 * IMPORTANT: Make sure to set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local
 * 
 * Usage in client components:
 * import { supabase } from '@/lib/supabase/client';
 * const { data, error } = await supabase.from('table').select();
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
