"use client";

import { useState, useEffect } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase/client";

/**
 * CENTRALIZED AUTH HOOK
 * 
 * This is the ONLY place in the entire app where:
 * - supabase.auth.getSession() is called
 * - supabase.auth.onAuthStateChange() is called
 * 
 * All other components must use this hook to get auth state.
 */
export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<any | null>(null);

  useEffect(() => {
    let mounted = true;
    let authSubscription: { unsubscribe: () => void } | null = null;

    // Fetch initial session - ONLY CALL HERE
    const initAuth = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (!mounted) return;

        if (error || !session) {
          setUser(null);
          setSession(null);
          setProfile(null);
          setLoading(false);
          return;
        }

        setSession(session);
        setUser(session.user);

        // Fetch user profile
        if (session.user) {
          try {
            const { data: userData } = await supabase
              .from("users")
              .select("*")
              .eq("id", session.user.id)
              .single();

            if (mounted && userData) {
              setProfile({
                ...userData,
                onboarded: userData.onboarding_completed || false,
              });
            }
          } catch (err) {
            // Profile fetch failed, continue without profile
            if (mounted) {
              setProfile(null);
            }
          }
        }

        if (mounted) {
          setLoading(false);
        }
      } catch (error) {
        if (mounted) {
          setUser(null);
          setSession(null);
          setProfile(null);
          setLoading(false);
        }
      }
    };

    initAuth();

    // Subscribe to auth state changes - ONLY CALL HERE
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, newSession) => {
      if (!mounted) return;

      try {
        setSession(newSession);
        setUser(newSession?.user ?? null);

        if (newSession?.user) {
          // Fetch user profile
          try {
            const { data: userData } = await supabase
              .from("users")
              .select("*")
              .eq("id", newSession.user.id)
              .single();

            if (mounted && userData) {
              setProfile({
                ...userData,
                onboarded: userData.onboarding_completed || false,
              });
            }
          } catch (err) {
            if (mounted) {
              setProfile(null);
            }
          }
        } else {
          if (mounted) {
            setProfile(null);
          }
        }

        if (mounted) {
          setLoading(false);
        }
      } catch (error) {
        if (mounted) {
          setUser(null);
          setSession(null);
          setProfile(null);
          setLoading(false);
        }
      }
    });

    authSubscription = subscription;

    return () => {
      mounted = false;
      if (authSubscription) {
        authSubscription.unsubscribe();
      }
    };
  }, []);

  const signOut = async () => {
    try {
      await supabase.auth.signOut();
    } catch (error) {
      // Ignore errors
    }
    setUser(null);
    setSession(null);
    setProfile(null);
  };

  return {
    user,
    session,
    profile,
    loading,
    signOut,
  };
}
