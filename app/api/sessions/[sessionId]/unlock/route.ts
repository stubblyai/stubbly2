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

export async function POST(
  request: NextRequest,
  { params }: { params: { sessionId: string } }
) {
  try {
    const { sessionId } = params;
    const { userId, action } = await request.json(); // action: "complete" | "skip"

    if (!userId) {
      return NextResponse.json({ success: false, error: "User ID required" }, { status: 401 });
    }

    if (!action || !["complete", "skip"].includes(action)) {
      return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 });
    }

    const supabase = getSupabaseClient();

    // Get session
    const { data: session, error: sessionError } = await supabase
      .from("sessions")
      .select("*, study_plans!inner(user_id)")
      .eq("id", sessionId)
      .single();

    if (sessionError || !session) {
      return NextResponse.json({ success: false, error: "Session not found" }, { status: 404 });
    }

    const plan = (session as any).study_plans;
    if (plan.user_id !== userId) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 403 });
    }

    // Update current session status
    const newStatus = action === "complete" ? "completed" : "skipped";
    const { error: updateError } = await supabase
      .from("sessions")
      .update({ status: newStatus })
      .eq("id", sessionId);

    if (updateError) {
      return NextResponse.json(
        { success: false, error: "Failed to update session" },
        { status: 500 }
      );
    }

    // Unlock next session
    const currentDayIndex = session.day_index || session.day;
    const nextDayIndex = currentDayIndex + 1;
    
    const { data: nextSession } = await supabase
      .from("sessions")
      .select("id")
      .eq("plan_id", plan.id)
      .eq("day_index", nextDayIndex)
      .single();

    // Also try with day field for backward compatibility
    if (!nextSession) {
      const { data: nextSessionAlt } = await supabase
        .from("sessions")
        .select("id")
        .eq("plan_id", plan.id)
        .eq("day", nextDayIndex)
        .single();
      
      if (nextSessionAlt) {
        await supabase
          .from("sessions")
          .update({ status: "available" })
          .eq("id", nextSessionAlt.id);
      }
    } else {
      await supabase
        .from("sessions")
        .update({ status: "available" })
        .eq("id", nextSession.id);
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("[API /api/sessions/unlock] Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to unlock session" },
      { status: 500 }
    );
  }
}
