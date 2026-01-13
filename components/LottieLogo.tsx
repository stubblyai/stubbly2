'use client';

import { useEffect, useRef, useState } from 'react';

interface LottieLogoProps {
  size?: number;
  className?: string;
}

export default function LottieLogo({ size = 100, className = '' }: LottieLogoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  useEffect(() => {
    const loadScript = async () => {
      // Check if script is already loaded
      if (customElements.get('dotlottie-wc')) {
        setScriptLoaded(true);
        return;
      }

      // Check if script tag already exists
      const existingScript = document.querySelector(
        'script[src="https://unpkg.com/@lottiefiles/dotlottie-wc@0.8.5/dist/dotlottie-wc.js"]'
      );

      if (existingScript) {
        // Wait for existing script to load
        existingScript.addEventListener('load', () => {
          if (customElements.get('dotlottie-wc')) {
            setScriptLoaded(true);
          }
        });
        // Check if it's already loaded
        if (customElements.get('dotlottie-wc')) {
          setScriptLoaded(true);
        }
        return;
      }

      // Create and load script
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/@lottiefiles/dotlottie-wc@0.8.5/dist/dotlottie-wc.js';
      script.type = 'module';
      script.onload = () => {
        // Wait for custom element to be defined
        customElements.whenDefined('dotlottie-wc').then(() => {
          setScriptLoaded(true);
        });
      };
      document.body.appendChild(script);
    };

    loadScript();
  }, []);

  useEffect(() => {
    if (!scriptLoaded || !containerRef.current) return;

    // Create the dotlottie element once script is loaded
    if (!containerRef.current.querySelector('dotlottie-wc')) {
      const lottieElement = document.createElement('dotlottie-wc');
      lottieElement.setAttribute('src', 'https://lottie.host/88b27e4f-ab6b-4490-b0ce-08c944ec0336/u1B6GKDWbw.lottie');
      lottieElement.setAttribute('autoplay', '');
      lottieElement.setAttribute('loop', '');
      lottieElement.style.width = '100%';
      lottieElement.style.height = '100%';
      containerRef.current.appendChild(lottieElement);
    }
  }, [scriptLoaded]);

  return (
    <div 
      ref={containerRef}
      className={className} 
      style={{ width: `${size}px`, height: `${size}px` }}
    />
  );
}
