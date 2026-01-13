"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { User, Briefcase, GraduationCap, ChevronDown } from "lucide-react";
import MarketingPanel from "@/components/MarketingPanel";

export default function InstructorOnboardingStep1() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    professionalTitle: "",
    department: "",
  });

  // Load fullName from localStorage if available (from signup)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedFullName = localStorage.getItem("onboarding-fullName");
      if (savedFullName) {
        setFormData((prev) => ({ ...prev, fullName: savedFullName }));
      }
    }
  }, []);

  const professionalTitles = [
    "Professor",
    "Associate Professor",
    "Assistant Professor",
    "Lecturer",
    "Instructor",
    "Adjunct Professor",
    "Teaching Assistant",
    "Other",
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Store in localStorage for later steps (client-side only)
    if (typeof window !== 'undefined') {
      localStorage.setItem("instructor-onboarding-step-1", JSON.stringify(formData));
    }
    router.push("/onboarding/instructor/step-2");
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
          <h1 className="text-3xl font-bold text-gray-900 mb-3 text-center">Basic Information</h1>
          <p className="text-gray-600 mb-8 text-center">
            Let's start with your basic information to set up your instructor profile.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange("fullName", e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                  required
                />
              </div>
            </div>

            {/* Professional Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Professional Title
              </label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
                <select
                  value={formData.professionalTitle}
                  onChange={(e) => handleInputChange("professionalTitle", e.target.value)}
                  className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 appearance-none bg-white"
                  required
                >
                  <option value="">Select your title...</option>
                  {professionalTitles.map((title) => (
                    <option key={title} value={title}>
                      {title}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Department / Field of Expertise */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Department / Field of Expertise
              </label>
              <div className="relative">
                <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="e.g. Computer Science, Mathematics, Biology"
                  value={formData.department}
                  onChange={(e) => handleInputChange("department", e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                  required
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={() => router.back()}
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
