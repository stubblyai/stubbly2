import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";

/**
 * Server-side auth check for onboarding step 1
 * Allows unauthenticated access during signup flow (middleware handles redirect)
 */
export default async function OnboardingStep1Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Allow access - middleware will handle auth checks and redirects
  // This prevents blocking during signup flow when session is being established
  return <>{children}</>;
}
