"use client";

import { useRef } from "react";
import { useParallax } from "@/hooks/useParallax";

export function ParallaxClouds() {
  const containerRef = useRef<HTMLDivElement>(null);
  useParallax(containerRef);

  return (
    <div ref={containerRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="night-stars absolute inset-0" />
      <div
        data-parallax-sun
        className="absolute right-[8%] top-20 h-28 w-28 rounded-full bg-gradient-to-br from-amber-200 via-yellow-200 to-orange-200 opacity-70 blur-sm sm:h-36 sm:w-36"
      />
      {[0.025, 0.04, 0.018].map((speed, index) => (
        <svg
          key={speed}
          data-parallax-speed={speed}
          className={`absolute ${index === 0 ? "left-[4%] top-28 w-40 sm:w-56" : index === 1 ? "right-[5%] top-80 w-44 sm:w-64" : "left-[10%] top-[620px] w-36 text-journey-ice sm:w-48"} ${index < 2 ? "text-white/80 drop-shadow-sm" : ""}`}
          viewBox="0 0 200 80"
          fill="currentColor"
        >
          <path d="M45 65h110a25 25 0 0 0 4-49.7A35 35 0 0 0 92 10a30 30 0 0 0-53 18A22 22 0 0 0 45 65z" />
        </svg>
      ))}
    </div>
  );
}
