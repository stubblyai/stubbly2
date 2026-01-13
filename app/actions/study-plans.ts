"use server";

import { createServerClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { getServerUser } from "@/lib/auth/utils";

/**
 * Create a new study plan
 */
export async function createStudyPlan(data: {
  title: string;
  description?: string;
  exam_date?: string;
  study_duration_weeks?: number;
  weekly_hours?: number;
  settings?: Record<string, any>;
}) {
  try {
    const user = await getServerUser();
    if (!user) {
      return {
        success: false,
        error: "Unauthorized",
      };
    }

    const supabase = createServerClient();

    const { data: plan, error } = await supabase
      .from("study_plans")
      .insert({
        user_id: user.id,
        ...data,
      })
      .select()
      .single();

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    revalidatePath("/study-plan");
    return {
      success: true,
      data: plan,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "An unexpected error occurred",
    };
  }
}

/**
 * Get study plans for the current user
 */
export async function getUserStudyPlans() {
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

    const { data: plans, error } = await supabase
      .from("study_plans")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      return {
        success: false,
        error: error.message,
        data: [],
      };
    }

    return {
      success: true,
      data: plans || [],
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
 * Get a single study plan by ID
 */
export async function getStudyPlan(planId: string) {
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

    const { data: plan, error } = await supabase
      .from("study_plans")
      .select("*")
      .eq("id", planId)
      .eq("user_id", user.id)
      .single();

    if (error) {
      return {
        success: false,
        error: error.message,
        data: null,
      };
    }

    return {
      success: true,
      data: plan,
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
 * Update a study plan
 */
export async function updateStudyPlan(
  planId: string,
  updates: {
    title?: string;
    description?: string;
    exam_date?: string;
    study_duration_weeks?: number;
    weekly_hours?: number;
    status?: "active" | "completed" | "paused" | "archived";
    settings?: Record<string, any>;
  }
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

    const { error } = await supabase
      .from("study_plans")
      .update(updates)
      .eq("id", planId)
      .eq("user_id", user.id);

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    revalidatePath("/study-plan");
    revalidatePath(`/study-plan/${planId}`);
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
 * Delete a study plan
 */
export async function deleteStudyPlan(planId: string) {
  try {
    const user = await getServerUser();
    if (!user) {
      return {
        success: false,
        error: "Unauthorized",
      };
    }

    const supabase = createServerClient();

    const { error } = await supabase
      .from("study_plans")
      .delete()
      .eq("id", planId)
      .eq("user_id", user.id);

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    revalidatePath("/study-plan");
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
