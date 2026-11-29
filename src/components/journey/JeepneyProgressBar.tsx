"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MILESTONES } from "@/config/milestones";
import { useActiveMilestone } from "@/hooks/useActiveMilestone";
import Link from "next/link";
import { usePathname } from "next/navigation";
import jeepneyIcon from "@/public/images/jeepney.png";

export function JeepneyProgressBar() {
  const activeIndex = useActiveMilestone();
  const isHomePage = usePathname() === "/";
  const visibleActiveIndex = isHomePage ? activeIndex : 0;
  const routeRef = useRef<HTMLDivElement>(null);
  const routeTrackRef = useRef<HTMLDivElement>(null);
  const stopRefs = useRef<Array<HTMLElement | null>>([]);
  const [routeProgress, setRouteProgress] = useState<{ stopCenter: number; fillWidth: number } | null>(null);

  useEffect(() => {
    let frame = 0;
    const updatePosition = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const route = routeRef.current;
        const routeTrack = routeTrackRef.current;
        const stop = stopRefs.current[visibleActiveIndex];
        if (!route || !routeTrack || !stop) return;

        const routeBounds = route.getBoundingClientRect();
        const trackBounds = routeTrack.getBoundingClientRect();
        const stopBounds = stop.getBoundingClientRect();
        const stopCenter = stopBounds.left + stopBounds.width / 2 - routeBounds.left;
        const fillWidth = Math.max(0, stopBounds.left + stopBounds.width / 2 - trackBounds.left);
        setRouteProgress((current) =>
          current &&
          Math.abs(current.stopCenter - stopCenter) < 0.5 &&
          Math.abs(current.fillWidth - fillWidth) < 0.5
            ? current
            : { stopCenter, fillWidth },
        );
      });
    };

    updatePosition();
    const observer = new ResizeObserver(updatePosition);
    if (routeRef.current) observer.observe(routeRef.current);
    window.addEventListener("resize", updatePosition);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", updatePosition);
    };
  }, [visibleActiveIndex]);

  return (
    <nav
      aria-label="Journey milestones"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-journey-mist/70 bg-white/95 shadow-[0_-8px_25px_-5px_rgba(23,107,135,.1)] backdrop-blur-md"
    >
      <div className="mx-auto max-w-5xl px-2 pb-2.5 pt-3 sm:px-6">
        <div ref={routeRef} className="relative flex items-center justify-between">
          <div ref={routeTrackRef} className="absolute left-3 right-3 top-3.5 h-1.5 overflow-hidden rounded-full bg-journey-mist/60">
            <div
              className="h-full rounded-full bg-journey-teal"
              style={{ width: `${routeProgress?.fillWidth ?? 0}px` }}
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 z-20 -translate-x-1/2 transition-[left] duration-200"
            style={{
              left: `${routeProgress?.stopCenter ?? 0}px`,
              visibility: routeProgress === null ? "hidden" : "visible",
            }}
          >
            <Image src={jeepneyIcon} alt="" width={32} height={32} className="h-5 w-5 object-contain drop-shadow-sm" />
          </div>
          <div className="relative z-10 flex w-full items-center justify-between">
            {MILESTONES.map((milestone, index) => {
              const isActive = index === visibleActiveIndex;
              const isPassed = index < visibleActiveIndex;
              const className = "group flex min-w-0 flex-col items-center px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-journey-teal focus-visible:ring-offset-2";
              const content = (
                <>
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full border-2 font-display text-xs font-bold shadow-sm transition-all sm:h-8 sm:w-8 ${
                      isActive
                        ? "scale-110 border-journey-teal bg-journey-teal text-white shadow-md"
                        : isPassed
                          ? "border-journey-sky bg-journey-ice text-journey-teal"
                          : "border-slate-300 bg-white text-slate-600 group-hover:border-journey-sky"
                    }`}
                  >
                    {milestone.point}
                  </span>
                  <span className={`mt-1 hidden whitespace-nowrap text-[10px] font-semibold sm:block sm:text-xs ${isActive ? "font-bold text-journey-teal" : isPassed ? "text-journey-teal/80" : "text-slate-500"}`}>
                    {milestone.shortLabel}
                  </span>
                </>
              );

              return (
                isHomePage ? (
                  <button
                    type="button"
                    key={milestone.id}
                    title={`Jump to Stop ${milestone.point}: ${milestone.label}`}
                    aria-label={`Jump to Stop ${milestone.point}: ${milestone.label}`}
                    aria-current={isActive ? "step" : undefined}
                    onClick={() => document.getElementById(milestone.id)?.scrollIntoView({ behavior: "smooth", block: "start" })}
                    className={className}
                    ref={(element) => { stopRefs.current[index] = element; }}
                  >
                    {content}
                  </button>
                ) : (
                  <Link
                    key={milestone.id}
                    href={`/#${milestone.id}`}
                    title={`Go to Stop ${milestone.point}: ${milestone.label}`}
                    aria-label={`Go to Stop ${milestone.point}: ${milestone.label}`}
                    className={className}
                    ref={(element) => { stopRefs.current[index] = element; }}
                  >
                    {content}
                  </Link>
                )
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
