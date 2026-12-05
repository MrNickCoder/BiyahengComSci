"use client";

import { useRef } from "react";
import { useParallax } from "@/hooks/useParallax";

export function ParallaxEffect() {
  const containerRef = useRef<HTMLDivElement>(null);
  useParallax(containerRef);

  return (
    <div ref={containerRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="night-stars absolute inset-0" />
      <svg
        data-cityscape
        className="cityscape absolute -left-[6%] bottom-0 h-56 w-[112%] sm:h-72 lg:h-96"
        viewBox="0 0 1440 220"
        preserveAspectRatio="xMidYMax slice"
        fill="none"
      >
        <g data-cityscape-speed="0.35">
          <path
            className="cityscape-far"
            d="M0 220V160h55v-34h35v34h28V96h44v64h36v-45h48v45h31V82h54v78h35v-30h42v30h31V105h62v55h34v-73h48v73h43v-42h54v42h37V92h43v68h38v-35h61v35h38v-66h48v66h36v-48h58v48h44v-82h52v82h44v-39h46v39h47v-62h52v62h40v60H0Z"
          />
        </g>
        <g data-cityscape-speed="0.6">
          <path
            className="cityscape-mid"
            d="M0 220v-49h78v-23h41v23h42v-38h61v38h37v-19h45v19h39v-56h71v56h41v-28h49v28h34v-44h63v44h43v-24h52v24h33v-58h68v58h32v-33h56v33h40v-46h72v46h36v-23h55v23h42v-52h69v52h60v49H0Z"
          />
        </g>
        <g data-cityscape-speed="0.85">
          <path
            className="cityscape-near"
            d="M0 220v-33h44v-24h58v24h37v-39h69v39h34v-25h61v25h42v-50h74v50h40v-31h67v31h34v-42h78v42h42v-21h56v21h39v-51h73v51h35v-31h63v31h38v-42h72v42h38v-24h60v24h47v-48h76v48h39v-29h61v29h44v33H0Z"
          />
          <path
            className="cityscape-windows"
            d="M57 195h8v8h-8zm19 0h8v8h-8zm97-24h9v9h-9zm19 0h9v9h-9zm117 18h8v8h-8zm18 0h8v8h-8zm56-39h9v9h-9zm20 0h9v9h-9zm105 29h9v9h-9zm20 0h9v9h-9zm94-20h9v9h-9zm19 0h9v9h-9zm120 14h9v9h-9zm19 0h9v9h-9zm105-35h9v9h-9zm20 0h9v9h-9zm103 21h9v9h-9zm20 0h9v9h-9zm97-35h9v9h-9zm20 0h9v9h-9z"
          />
        </g>
      </svg>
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
