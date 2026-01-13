'use client';

import Image from "next/image";
import LottieLogo from "./LottieLogo";

export default function MarketingPanel() {
  return (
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
  );
}
