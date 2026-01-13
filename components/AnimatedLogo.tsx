"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

interface AnimatedLogoProps {
  size?: number;
  className?: string;
  showLetter?: boolean;
  letter?: string;
}

export default function AnimatedLogo({
  size = 64,
  className = "",
  showLetter = true,
  letter = "S",
}: AnimatedLogoProps) {
  // Generate unique gradient ID to avoid conflicts
  const gradientId = useMemo(() => `logo-gradient-${Math.random().toString(36).substr(2, 9)}`, []);

  const viewBox = "0 0 64 64";
  const centerX = 32;
  const centerY = 32;
  const nucleusRadius = 4;
  const orbitRadiusX = 20;
  const orbitRadiusY = 12;

  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={viewBox}
        className="absolute inset-0"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Gradient Definitions */}
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#510DEA" />
            <stop offset="50%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#F97316" />
          </linearGradient>
        </defs>

        {/* Orbit 1 - Horizontal (rotates around center) */}
        <g transform={`translate(${centerX}, ${centerY})`}>
          <motion.g
            animate={{ rotate: 360 }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ transformOrigin: "0 0" }}
          >
            <ellipse
              cx="0"
              cy="0"
              rx={orbitRadiusX}
              ry={orbitRadiusY}
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </motion.g>
        </g>

        {/* Orbit 2 - Diagonal Top-Left to Bottom-Right */}
        <g transform={`translate(${centerX}, ${centerY})`}>
          <motion.g
            initial={{ rotate: 60 }}
            animate={{ rotate: 420 }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ transformOrigin: "0 0" }}
          >
            <ellipse
              cx="0"
              cy="0"
              rx={orbitRadiusX}
              ry={orbitRadiusY}
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </motion.g>
        </g>

        {/* Orbit 3 - Diagonal Top-Right to Bottom-Left */}
        <g transform={`translate(${centerX}, ${centerY})`}>
          <motion.g
            initial={{ rotate: 120 }}
            animate={{ rotate: 480 }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ transformOrigin: "0 0" }}
          >
            <ellipse
              cx="0"
              cy="0"
              rx={orbitRadiusX}
              ry={orbitRadiusY}
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </motion.g>
        </g>

        {/* Nucleus - Central Circle with subtle pulse */}
        <motion.circle
          cx={centerX}
          cy={centerY}
          r={nucleusRadius}
          fill={`url(#${gradientId})`}
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </svg>

      {/* Letter overlay (if showLetter is true) - positioned above orbits */}
      {showLetter && (
        <motion.span
          className="absolute text-white font-bold z-10 drop-shadow-sm"
          style={{ fontSize: size * 0.4, lineHeight: 1 }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {letter}
        </motion.span>
      )}
    </div>
  );
}
