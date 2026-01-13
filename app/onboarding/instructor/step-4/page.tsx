"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { CheckCircle2, User, Briefcase, GraduationCap, BookOpen, Calendar, FileText } from "lucide-react";
import MarketingPanel from "@/components/MarketingPanel";

export default function InstructorOnboardingStep4() {
  const router = useRouter();
  const [confirmed, setConfirmed] = useState(false);
  const [onboardingData, setOnboardingData] = useState<any>(null);
  const [photoError, setPhotoError] = useState(false);

  useEffect(() => {
    // Load all onboarding data from localStorage (client-side only)
    if (typeof window !== 'undefined') {
      const step1 = JSON.parse(localStorage.getItem("instructor-onboarding-step-1") || "{}");
      const step2 = localStorage.getItem("instructor-onboarding-step-2");
      const step3 = JSON.parse(localStorage.getItem("instructor-onboarding-step-3") || "{}");
      const fullName = localStorage.getItem("onboarding-fullName");

      setOnboardingData({
        ...step1,
        profilePhoto: step2,
        ...step3,
        fullName: fullName || step1.fullName,
      });
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmed) {
      alert("Please confirm that the information is correct");
      return;
    }
    
    // Clear onboarding data (client-side only)
    if (typeof window !== 'undefined') {
      localStorage.removeItem("instructor-onboarding-step-1");
      localStorage.removeItem("instructor-onboarding-step-2");
      localStorage.removeItem("instructor-onboarding-step-3");
      localStorage.removeItem("onboarding-fullName");
      localStorage.removeItem("user-role");
      localStorage.removeItem("user-institution");
    }
    
    // Redirect to instructor dashboard
    router.push("/instructor");
  };

  if (!onboardingData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Review */}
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
          <h1 className="text-3xl font-bold text-gray-900 mb-3 text-center">
            Review Your Information
          </h1>
          <p className="text-gray-600 mb-8 text-center">
            Please review your information before completing your profile setup.
          </p>

          {/* Profile Photo */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              {onboardingData.profilePhoto && !photoError ? (
                <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-primary-500 ring-offset-2 bg-gray-100">
                  <Image
                    src={onboardingData.profilePhoto}
                    alt="Profile photo"
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                    onError={() => setPhotoError(true)}
                  />
                </div>
              ) : (
                <div className="w-24 h-24 rounded-full flex items-center justify-center text-5xl bg-gray-100 ring-4 ring-primary-500 ring-offset-2">
                  👤
                </div>
              )}
            </div>
          </div>

          {/* Review Fields */}
          <form onSubmit={handleSubmit} className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={onboardingData.fullName || "N/A"}
                  readOnly
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg bg-gray-50 text-gray-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Professional Title</label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={onboardingData.professionalTitle || "N/A"}
                  readOnly
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg bg-gray-50 text-gray-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Department / Field</label>
              <div className="relative">
                <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={onboardingData.department || "N/A"}
                  readOnly
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg bg-gray-50 text-gray-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Subjects / Topics</label>
              <div className="relative">
                <BookOpen className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <textarea
                  value={onboardingData.subjects || "N/A"}
                  readOnly
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg bg-gray-50 text-gray-700 resize-none"
                  rows={2}
                />
              </div>
            </div>

            {onboardingData.yearsOfExperience && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Years of Experience</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={`${onboardingData.yearsOfExperience} years`}
                    readOnly
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg bg-gray-50 text-gray-700"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Bio</label>
              <div className="relative">
                <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <textarea
                  value={onboardingData.bio || "N/A"}
                  readOnly
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg bg-gray-50 text-gray-700 resize-none"
                  rows={3}
                />
              </div>
            </div>

            {/* Confirmation Checkbox */}
            <label className="flex items-start gap-2 text-sm text-gray-700 pt-2">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="mt-0.5 w-4 h-4 text-primary-500 border-gray-300 rounded focus:ring-primary-500"
                required
              />
              <span>I confirm that the above information is correct.</span>
            </label>

            {/* Privacy Statement */}
            <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 p-3 rounded-lg">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              <span>Your data is securely stored and can be updated anytime.</span>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={() => router.push("/onboarding/instructor/step-3")}
                className="flex-1 py-3 px-4 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-1 py-3 px-4 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-md transition-all active:scale-[0.98]"
              >
                Finish Setup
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
