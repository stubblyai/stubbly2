"use client";

import { useState } from "react";
import Image from "next/image";
import { Megaphone, ChevronDown } from "lucide-react";
import MarketingPanel from "@/components/MarketingPanel";
import { supabase } from "@/lib/supabase/client";

export default function OnboardingStep2() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    heard_about_us: "",
  });

  const discoverySources = [
    "Social Media",
    "Friend/Colleague",
    "Search Engine",
    "Advertisement",
    "Other",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Get user session
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) {
        window.location.href = "/auth";
        return;
      }

      // Update user profile with step 2 data
      // Note: using discovery_source field (maps to heard_about_us)
      await supabase
        .from("users")
        .update({
          discovery_source: formData.heard_about_us || null,
        })
        .eq("id", session.user.id);

      // Redirect to dashboard
      window.location.href = "/dashboard";
    } catch (error) {
      console.error("Error:", error);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Form */}
      <div className="w-full lg:w-1/2 bg-white flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="flex items-center justify-center mb-8">
            <Image
              src="/stubbly-logo.png"
              alt="Stubbly.ai"
              width={140}
              height={32}
              className="h-8 w-auto"
              priority
            />
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Almost done</h1>
          <p className="text-gray-600 mb-8">
            Just one more question to help us improve.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* How did you hear about us */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                How did you hear about us?
              </label>
              <div className="relative">
                <Megaphone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
                <select
                  value={formData.heard_about_us}
                  onChange={(e) => setFormData((prev) => ({ ...prev, heard_about_us: e.target.value }))}
                  className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none bg-white"
                  required
                >
                  <option value="">Select option...</option>
                  {discoverySources.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={() => window.location.href = "/onboarding/step-1"}
                className="flex-1 py-3 px-4 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-3 px-4 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-md transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Finishing..." : "Finish"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Right Panel - Marketing */}
      <MarketingPanel />
    </div>
  );
}
