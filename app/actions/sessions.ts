"use server";

import { createServerClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { getServerUser } from "@/lib/auth/utils";

/**
 * Get sessions for a study plan
 */
export async function getPlanSessions(planId: string) {
  try {
    const user = await getServerUser();
    if (!user) {
      return {
        success: false,
        error: "Unauthorized",
        data: [],
      };
    }

    const supabase = createServerClient();

    // Verify user owns the plan
    const { data: plan } = await supabase
      .from("study_plans")
      .select("id")
      .eq("id", planId)
      .eq("user_id", user.id)
      .single();

    if (!plan) {
      return {
        success: false,
        error: "Plan not found",
        data: [],
      };
    }

    const { data: sessions, error } = await supabase
      .from("sessions")
      .select("*")
      .eq("plan_id", planId)
      .order("day", { ascending: true });

    if (error) {
      return {
        success: false,
        error: error.message,
        data: [],
      };
    }

    // Get completion status for each session
    const sessionIds = sessions?.map((s) => s.id) || [];
    const { data: completions } = await supabase
      .from("session_completions")
      .select("session_id, completed")
      .eq("user_id", user.id)
      .in("session_id", sessionIds);

    const completionMap = new Map(
      completions?.map((c) => [c.session_id, c.completed]) || []
    );

    const sessionsWithStatus = sessions?.map((session) => ({
      ...session,
      completed: completionMap.get(session.id) || false,
    }));

    return {
      success: true,
      data: sessionsWithStatus || [],
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "An unexpected error occurred",
      data: [],
    };
  }
}

/**
 * Get a single session by ID
 */
export async function getSession(sessionId: string) {
  try {
    const user = await getServerUser();
    if (!user) {
      return {
        success: false,
        error: "Unauthorized",
        data: null,
      };
    }

    const supabase = createServerClient();

    const { data: session, error } = await supabase
      .from("sessions")
      .select("*, study_plans!inner(user_id)")
      .eq("id", sessionId)
      .single();

    if (error || !session) {
      return {
        success: false,
        error: error?.message || "Session not found",
        data: null,
      };
    }

    // Verify user owns the plan
    const plan = session.study_plans as any;
    if (plan.user_id !== user.id) {
      return {
        success: false,
        error: "Unauthorized",
        data: null,
      };
    }

    // Get completion status
    const { data: completion } = await supabase
      .from("session_completions")
      .select("completed")
      .eq("session_id", sessionId)
      .eq("user_id", user.id)
      .single();

    return {
      success: true,
      data: {
        ...session,
        completed: completion?.completed || false,
      },
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "An unexpected error occurred",
      data: null,
    };
  }
}

/**
 * Mark a session as completed
 */
export async function completeSession(sessionId: string) {
  try {
    const user = await getServerUser();
    if (!user) {
      return {
        success: false,
        error: "Unauthorized",
      };
    }

    const supabase = createServerClient();

    // Verify session belongs to user's plan
    const { data: session } = await supabase
      .from("sessions")
      .select("plan_id, study_plans!inner(user_id)")
      .eq("id", sessionId)
      .single();

    if (!session) {
      return {
        success: false,
        error: "Session not found",
      };
    }

    const plan = (session as any).study_plans;
    if (plan.user_id !== user.id) {
      return {
        success: false,
        error: "Unauthorized",
      };
    }

    // Upsert completion
    const { error } = await supabase
      .from("session_completions")
      .upsert(
        {
          session_id: sessionId,
          user_id: user.id,
          completed: true,
          completed_at: new Date().toISOString(),
        },
        {
          onConflict: "session_id,user_id",
        }
      );

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    revalidatePath(`/study-plan/${session.plan_id}/session/${sessionId}`);
    return {
      success: true,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "An unexpected error occurred",
    };
  }
}

/**
 * Save a session attempt (for quizzes and flashcards)
 */
export async function saveSessionAttempt(
  sessionId: string,
  attemptId: string,
  score: number
) {
  try {
    const user = await getServerUser();
    if (!user) {
      return {
        success: false,
        error: "Unauthorized",
      };
    }

    const supabase = createServerClient();

    const { error } = await supabase.from("session_attempts").insert({
      session_id: sessionId,
      user_id: user.id,
      attempt_id: attemptId,
      score,
      completed_at: new Date().toISOString(),
    });

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "An unexpected error occurred",
    };
  }
}

/**
 * Get session attempts for a user
 */
export async function getSessionAttempts(sessionId: string) {
  try {
    const user = await getServerUser();
    if (!user) {
      return {
        success: false,
        error: "Unauthorized",
        data: [],
      };
    }

    const supabase = createServerClient();

    const { data: attempts, error } = await supabase
      .from("session_attempts")
      .select("*")
      .eq("session_id", sessionId)
      .eq("user_id", user.id)
      .order("completed_at", { ascending: false });

    if (error) {
      return {
        success: false,
        error: error.message,
        data: [],
      };
    }

    return {
      success: true,
      data: attempts || [],
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "An unexpected error occurred",
      data: [],
    };
  }
}
