"use client";

import { useEffect, useState, useRef } from "react";

interface Step6SuccessProps {
  onRedirect: () => void;
}

export default function Step6Success({ onRedirect }: Step6SuccessProps) {
  const [countdown, setCountdown] = useState(3);
  const lottieRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load and create Lottie element
    const loadLottie = async () => {
      if (!lottieRef.current) return;

      try {
        // Wait for custom element to be defined
        if (!customElements.get("dotlottie-wc")) {
          await customElements.whenDefined("dotlottie-wc");
        }

        // Create the element
        if (lottieRef.current && !lottieRef.current.querySelector("dotlottie-wc")) {
          const lottieElement = document.createElement("dotlottie-wc");
          lottieElement.setAttribute("src", "https://lottie.host/97053948-908d-4633-bf57-c86372c10919/ayVga3qmfj.lottie");
          lottieElement.setAttribute("style", "width: 250px; height: 250px");
          lottieElement.setAttribute("autoplay", "true");
          lottieElement.setAttribute("loop", "true");
          lottieRef.current.appendChild(lottieElement);
        }
      } catch (error) {
        console.error("Error loading Lottie:", error);
      }
    };

    loadLottie();

    // Auto-redirect after 3 seconds
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setTimeout(() => onRedirect(), 100);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onRedirect]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center max-w-2xl mx-auto px-6">
        {/* Lottie Animation */}
        <div ref={lottieRef} className="flex justify-center mb-8" />

        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Magic Wizard</h1>

        {/* Subtitle */}
        <p className="text-xl text-gray-700 mb-2">Your personalized Study Plan is ready.</p>
        <p className="text-lg text-gray-600 mb-8">
          We're syncing your setup — you'll be redirected automatically.
        </p>

        {/* Countdown */}
        <p className="text-sm text-gray-500">
          Redirecting to your Study Plan in {countdown} seconds..
        </p>
      </div>
    </div>
  );
}

