import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

function getSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  
  if (!supabaseUrl) throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL");
  const apiKey = supabaseServiceRoleKey || supabaseAnonKey;
  if (!apiKey) throw new Error("Missing Supabase API key");
  
  return createClient(supabaseUrl, apiKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export async function GET(
  request: NextRequest,
  { params }: { params: { sessionId: string } }
) {
  try {
    const { sessionId } = params;
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ success: false, error: "User ID required" }, { status: 401 });
    }

    const supabase = getSupabaseClient();

    // Get session with plan info
    const { data: session, error: sessionError } = await supabase
      .from("sessions")
      .select("*, study_plans!inner(id, user_id)")
      .eq("id", sessionId)
      .single();

    if (sessionError || !session) {
      return NextResponse.json(
        { success: false, error: "Session not found" },
        { status: 404 }
      );
    }

    const plan = (session as any).study_plans;
    if (plan.user_id !== userId) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 403 }
      );
    }

    // Check if content exists in session_content table
    const { data: sessionContent } = await supabase
      .from("session_content")
      .select("content")
      .eq("session_id", sessionId)
      .single();

    // Merge content from session_content if exists, otherwise use sessions.content
    const content = sessionContent?.content || session.content || {};

    return NextResponse.json({
      success: true,
      data: {
        id: session.id,
        plan_id: session.plan_id,
        day: session.day_index || session.day,
        day_index: session.day_index || session.day,
        type: session.type,
        title: session.title,
        description: session.description,
        status: session.status,
        content: content,
        completed: session.status === "completed",
      },
    });
  } catch (error: any) {
    console.error("[API /api/sessions/[sessionId]] Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch session" },
      { status: 500 }
    );
  }
}
