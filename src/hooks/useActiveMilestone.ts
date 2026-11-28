"use client";

import { useEffect, useState } from "react";
import { MILESTONES } from "@/config/milestones";

export function useActiveMilestone() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0);

        const trigger = window.innerHeight * 0.38;
        let current = 0;
        MILESTONES.forEach((milestone, index) => {
          const section = document.getElementById(milestone.id);
          if (section && section.getBoundingClientRect().top <= trigger) current = index;
        });
        setActiveIndex(current);
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return { activeIndex, progress };
}
