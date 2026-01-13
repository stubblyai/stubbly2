import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f5f3ff",
          100: "#ede9fe",
          200: "#ddd6fe",
          300: "#c4b5fd",
          400: "#a78bfa",
          500: "#510DEA",
          600: "#4509d1",
          700: "#3a07b8",
          800: "#2f059f",
          900: "#240386",
        },
        accent: {
          green: "#10b981",
          blue: "#3b82f6",
          orange: "#f97316",
          amber: "#f59e0b",
        },
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
        "orbit-rotate-1": "orbitRotate1 8s linear infinite",
        "orbit-rotate-2": "orbitRotate2 10s linear infinite",
        "orbit-rotate-3": "orbitRotate3 12s linear infinite",
        "typing-dot-1": "typingDot 1.4s infinite",
        "typing-dot-2": "typingDot 1.4s infinite 0.2s",
        "typing-dot-3": "typingDot 1.4s infinite 0.4s",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        orbitRotate1: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        orbitRotate2: {
          "0%": { transform: "rotate(60deg)" },
          "100%": { transform: "rotate(420deg)" },
        },
        orbitRotate3: {
          "0%": { transform: "rotate(120deg)" },
          "100%": { transform: "rotate(480deg)" },
        },
        typingDot: {
          "0%, 60%, 100%": { opacity: "0.3", transform: "translateY(0)" },
          "30%": { opacity: "1", transform: "translateY(-4px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

