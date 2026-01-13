"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import LottieLogo from "@/components/LottieLogo";

export default function VerifyPage() {
  const router = useRouter();
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const inputRefs = Array(6).fill(null).map(() => useState<HTMLInputElement | null>(null));

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return; // Only allow single digit

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = inputRefs[index + 1][0];
      if (nextInput) {
        nextInput.focus();
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      const prevInput = inputRefs[index - 1][0];
      if (prevInput) {
        prevInput.focus();
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    const newCode = [...code];
    for (let i = 0; i < pastedData.length && i < 6; i++) {
      if (/^\d$/.test(pastedData[i])) {
        newCode[i] = pastedData[i];
      }
    }
    setCode(newCode);
    // Focus last filled input or first empty
    const lastFilledIndex = newCode.findIndex((c) => !c) - 1;
    const focusIndex = lastFilledIndex >= 0 ? lastFilledIndex : Math.min(pastedData.length, 5);
    const focusInput = inputRefs[focusIndex][0];
    if (focusInput) {
      focusInput.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const codeString = code.join("");
    // Accept dummy code 123456
    if (codeString === "123456") {
      // Check role and redirect accordingly
      if (typeof window !== 'undefined') {
        const role = localStorage.getItem("user-role");
        if (role === "instructor") {
          router.push("/onboarding/instructor/step-1");
        } else {
          router.push("/onboarding/step-1");
        }
      } else {
        router.push("/onboarding/step-1");
      }
    } else {
      alert("Invalid code. Please try again. (Hint: Use 123456)");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Verification Form */}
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
          <h1 className="text-3xl font-bold text-gray-900 text-center mb-3">Enter the code</h1>
          <p className="text-gray-600 text-center mb-8">
            Enter the 6-digit code sent to your email address to complete verification.
          </p>

          {/* Code Input */}
          <form onSubmit={handleSubmit} className="mb-6">
            <div className="flex gap-3 justify-center mb-6">
              {code.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    const [, setRef] = inputRefs[index];
                    setRef(el);
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                  className="w-12 h-14 text-center text-2xl font-semibold border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              ))}
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-md transition-all active:scale-[0.98]"
            >
              Confirm and proceed
            </button>
          </form>

          {/* Resend Link */}
          <div className="text-center">
            <button className="text-sm text-gray-500 hover:text-primary-500 transition-colors">
              Resend code
            </button>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-gray-200 text-center text-xs text-gray-500">
            <p>© 2025 Stubbly.ai. All rights reserved.</p>
            <div className="mt-2 flex items-center justify-center gap-4">
              <a href="#" className="hover:text-gray-700">
                Terms of Service
              </a>
              <a href="#" className="hover:text-gray-700">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Marketing */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-50 to-purple-50 flex-col items-center justify-center px-12 py-12">
        <div className="w-full max-w-2xl">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <LottieLogo size={100} />
          </div>

          {/* Title */}
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-4">
            AI Infrastructure For Modern Education
          </h2>
          <p className="text-lg text-gray-600 text-center mb-12">
            Empower your institution with adaptive study plans, live analytics, and an AI-powered
            reading experience all inside one scalable platform.
          </p>

          {/* Dashboard Preview */}
          <div className="bg-white rounded-xl card-shadow-lg p-6 mb-8">
            <div className="w-full aspect-video rounded-lg bg-gray-50 p-3 shadow-[0_8px_30px_rgba(0,0,0,0.12),0_0_0_1px_rgba(0,0,0,0.08)] overflow-hidden">
              <div className="relative w-full h-full rounded-md overflow-hidden bg-gray-100 border border-gray-200/50">
                <Image
                  src="/images/dashboard-preview.png"
                  alt="Dashboard Preview"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Trust Statement */}
          <p className="text-center text-sm text-gray-500 mb-6">
            Trusted by leading institutions and innovators worldwide
          </p>

          {/* Logos */}
          <div className="flex items-center justify-center gap-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-600"></div>
            <div className="w-8 h-8 rounded-full bg-pink-500"></div>
            <div className="w-8 h-8 rounded-full bg-orange-500"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
