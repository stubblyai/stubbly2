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

// GET - Fetch attempts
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

    const { data: attempts, error } = await supabase
      .from("quiz_attempts")
      .select("*")
      .eq("session_id", sessionId)
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("[API /api/sessions/[sessionId]/attempts] Error:", error);
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: attempts || [],
    });
  } catch (error: any) {
    console.error("[API /api/sessions/[sessionId]/attempts] Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch attempts" },
      { status: 500 }
    );
  }
}

// POST - Save attempt
export async function POST(
  request: NextRequest,
  { params }: { params: { sessionId: string } }
) {
  try {
    const { sessionId } = params;
    const body = await request.json();
    const { userId, answers, score } = body;

    if (!userId) {
      return NextResponse.json({ success: false, error: "User ID required" }, { status: 401 });
    }

    const supabase = getSupabaseClient();

    // Verify session exists and user owns it
    const { data: session } = await supabase
      .from("sessions")
      .select("plan_id, study_plans!inner(user_id)")
      .eq("id", sessionId)
      .single();

    if (!session) {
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

    const { error: insertError } = await supabase
      .from("quiz_attempts")
      .insert({
        session_id: sessionId,
        user_id: userId,
        answers: answers || {},
        score: score || 0,
      });

    if (insertError) {
      console.error("[API /api/sessions/[sessionId]/attempts] Error:", insertError);
      return NextResponse.json(
        { success: false, error: insertError.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("[API /api/sessions/[sessionId]/attempts] Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to save attempt" },
      { status: 500 }
    );
  }
}
