"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { BookOpen, Calendar, FileText, ChevronDown } from "lucide-react";
import MarketingPanel from "@/components/MarketingPanel";

export default function InstructorOnboardingStep3() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    subjects: "",
    yearsOfExperience: "",
    bio: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Store in localStorage for later steps (client-side only)
    if (typeof window !== 'undefined') {
      localStorage.setItem("instructor-onboarding-step-3", JSON.stringify(formData));
    }
    router.push("/onboarding/instructor/step-4");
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
          <h1 className="text-3xl font-bold text-gray-900 mb-3 text-center">Teaching Information</h1>
          <p className="text-gray-600 mb-8 text-center">
            Tell us about your teaching background and expertise.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Subjects / Topics */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Subjects / Topics You Teach
              </label>
              <div className="relative">
                <BookOpen className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <textarea
                  placeholder="e.g. Linear Algebra, Data Structures, Machine Learning, Calculus"
                  value={formData.subjects}
                  onChange={(e) => handleInputChange("subjects", e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 resize-none"
                  rows={3}
                  required
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">List the subjects or topics you teach, separated by commas</p>
            </div>

            {/* Years of Experience */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Years of Experience <span className="text-gray-400 font-normal">(optional)</span>
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="number"
                  placeholder="Enter years of experience"
                  value={formData.yearsOfExperience}
                  onChange={(e) => handleInputChange("yearsOfExperience", e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                  min="0"
                  max="50"
                />
              </div>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Short Bio
              </label>
              <div className="relative">
                <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <textarea
                  placeholder="Tell us a bit about yourself, your teaching philosophy, or your expertise..."
                  value={formData.bio}
                  onChange={(e) => handleInputChange("bio", e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 resize-none"
                  rows={4}
                  required
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">A brief introduction about yourself (2-3 sentences)</p>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={() => router.push("/onboarding/instructor/step-2")}
                className="flex-1 py-3 px-4 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-1 py-3 px-4 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-md transition-all active:scale-[0.98]"
              >
                Continue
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
