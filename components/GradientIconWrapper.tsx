"use client";

import { useEffect, useRef } from "react";

interface GradientIconWrapperProps {
  children: React.ReactElement;
  gradientId: string;
  isActive: boolean;
  className?: string;
}

export default function GradientIconWrapper({ 
  children, 
  gradientId, 
  isActive,
  className = ""
}: GradientIconWrapperProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (wrapperRef.current) {
      const svg = wrapperRef.current.querySelector('svg');
      if (svg) {
        const paths = svg.querySelectorAll('path, circle, line, polyline, polygon, rect, ellipse');
        paths.forEach((path) => {
          (path as SVGElement).setAttribute('stroke', `url(#${gradientId}-${isActive ? 'active' : 'inactive'})`);
          (path as SVGElement).setAttribute('stroke-width', '2.5');
        });
      }
    }
  }, [gradientId, isActive]);

  return (
    <div ref={wrapperRef} className={className}>
      {children}
    </div>
  );
}

