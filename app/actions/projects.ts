"use server";

import { createServerClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { getServerUser } from "@/lib/auth/utils";

/**
 * Create a new project
 */
export async function createProject(data: {
  name: string;
  description?: string;
  tags?: string[];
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

    const { data: project, error } = await supabase
      .from("projects")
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

    revalidatePath("/");
    revalidatePath("/library");
    return {
      success: true,
      data: project,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "An unexpected error occurred",
    };
  }
}

/**
 * Get projects for the current user
 */
export async function getUserProjects() {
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

    const { data: projects, error } = await supabase
      .from("projects")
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
      data: projects || [],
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
 * Update a project
 */
export async function updateProject(
  projectId: string,
  updates: {
    name?: string;
    description?: string;
    status?: "active" | "finished" | "archived";
    tags?: string[];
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
      .from("projects")
      .update(updates)
      .eq("id", projectId)
      .eq("user_id", user.id);

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    revalidatePath("/library");
    revalidatePath(`/project/${projectId}`);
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
 * Delete a project
 */
export async function deleteProject(projectId: string) {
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
      .from("projects")
      .delete()
      .eq("id", projectId)
      .eq("user_id", user.id);

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    revalidatePath("/library");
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
