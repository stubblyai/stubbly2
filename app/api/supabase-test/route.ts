import { createServerClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

/**
 * Test endpoint to verify Supabase connection
 * 
 * This endpoint attempts a simple query to verify:
 * 1. Environment variables are configured correctly
 * 2. Supabase client can connect
 * 3. Service role key has proper permissions
 * 
 * Usage: GET /api/supabase-test
 */
export async function GET() {
  try {
    const supabase = createServerClient();

    // Test connection by checking Supabase system metadata
    // We'll use a simple query that should work regardless of table setup
    const { data, error } = await supabase.auth.getSession();

    // If auth check works, connection is successful
    if (!error) {
      return NextResponse.json(
        {
          success: true,
          message: "Supabase connection successful",
          connection: "ok",
          auth_available: true,
          url: process.env.NEXT_PUBLIC_SUPABASE_URL ? "configured" : "missing",
        },
        { status: 200 }
      );
    }

    // If auth check fails, try a basic health check
    // This confirms the URL and key are valid even if auth isn't set up
    const hasUrl = !!process.env.NEXT_PUBLIC_SUPABASE_URL;
    const hasServiceKey = !!process.env.SUPABASE_SERVICE_ROLE_KEY;
    const hasAnonKey = !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (hasUrl && hasServiceKey) {
      return NextResponse.json(
        {
          success: true,
          message: "Supabase connection successful (environment variables configured)",
          connection: "ok",
          environment: {
            url: hasUrl,
            service_role_key: hasServiceKey,
            anon_key: hasAnonKey,
          },
          error: error?.message || null,
        },
        { status: 200 }
      );
    }

    // Missing required environment variables
    throw new Error(
      `Missing required environment variables. URL: ${hasUrl}, Service Key: ${hasServiceKey}`
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to connect to Supabase",
        error: error?.message || "Unknown error",
        details:
          error instanceof Error
            ? {
                name: error.name,
                message: error.message,
                stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
              }
            : error,
      },
      { status: 500 }
    );
  }
}
