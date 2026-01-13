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
  { params }: { params: { planId: string } }
) {
  try {
    const { planId } = params;
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ success: false, error: "User ID required" }, { status: 401 });
    }

    const supabase = getSupabaseClient();

    // Get plan with sessions
    const { data: plan, error: planError } = await supabase
      .from("study_plans")
      .select("*")
      .eq("id", planId)
      .eq("user_id", userId)
      .single();

    if (planError || !plan) {
      return NextResponse.json(
        { success: false, error: "Plan not found" },
        { status: 404 }
      );
    }

    // Get sessions for this plan
    const { data: sessions, error: sessionsError } = await supabase
      .from("sessions")
      .select("*")
      .eq("plan_id", planId)
      .order("day_index", { ascending: true })
      .order("day", { ascending: true });

    if (sessionsError) {
      console.error("[API /api/study-plans/[planId]] Sessions error:", sessionsError);
    }

    return NextResponse.json({
      success: true,
      data: {
        ...plan,
        sessions: sessions || [],
      },
    });
  } catch (error: any) {
    console.error("[API /api/study-plans/[planId]] Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch study plan" },
      { status: 500 }
    );
  }
}
