"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import MarketingPanel from "@/components/MarketingPanel";
import { supabase } from "@/lib/supabase/client";

// Avatar image paths
const AVATARS = [
  "/avatars/avatar-1.svg",
  "/avatars/avatar-2.svg",
  "/avatars/avatar-3.svg",
  "/avatars/avatar-4.svg",
  "/avatars/avatar-5.svg",
  "/avatars/avatar-6.svg",
  "/avatars/avatar-7.svg",
  "/avatars/avatar-8.svg",
];

export default function OnboardingStep3() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());

  const handleImageError = (index: number) => {
    setImageErrors((prev) => new Set(prev).add(index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAvatar) {
      return;
    }
    setLoading(true);

    try {
      // Get user session
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) {
        setLoading(false);
        return;
      }

      // Update user profile with avatar
      await supabase
        .from("users")
        .update({
          avatar_url: selectedAvatar,
        })
        .eq("id", session.user.id);

      router.push("/onboarding/step-4");
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Avatar Selection */}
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
          <h1 className="text-3xl font-bold text-gray-900 mb-3 text-center">Choose your avatar</h1>
          <p className="text-gray-600 mb-8 text-center">
            Select an avatar that represents you. You can change this later in your profile settings.
          </p>

          {/* Avatar Grid */}
          <form onSubmit={handleSubmit} className="mb-6">
            <div className="grid grid-cols-3 gap-4 mb-6 justify-items-center">
              {AVATARS.map((avatar, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setSelectedAvatar(avatar)}
                  className={`relative w-full aspect-square rounded-full overflow-hidden transition-all duration-150 ${
                    selectedAvatar === avatar
                      ? "ring-4 ring-primary-500 ring-offset-2 bg-primary-50"
                      : "border-2 border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {imageErrors.has(index) ? (
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400 text-2xl font-semibold">
                      {index + 1}
                    </div>
                  ) : (
                    <Image
                      src={avatar}
                      alt={`Avatar ${index + 1}`}
                      fill
                      className="object-cover"
                      onError={() => handleImageError(index)}
                    />
                  )}
                  {selectedAvatar === avatar && (
                    <div className="absolute inset-0 bg-primary-50/50 pointer-events-none" />
                  )}
                </button>
              ))}
              {/* Empty cell for 9th position */}
              <div className="w-full aspect-square" />
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => router.push("/onboarding/step-2")}
                className="flex-1 py-3 px-4 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={!selectedAvatar || loading}
                className="flex-1 py-3 px-4 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-md transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none"
              >
                {loading ? "Saving..." : "Continue"}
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
