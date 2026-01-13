import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";

/**
 * Server-side auth check for onboarding step 2
 * Allows unauthenticated access during signup flow (middleware handles redirect)
 */
export default async function OnboardingStep2Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Allow access - middleware will handle auth checks and redirects
  return <>{children}</>;
}
