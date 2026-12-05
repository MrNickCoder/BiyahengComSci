"use client";

import { useEffect, type RefObject } from "react";

export function useParallax(containerRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;

        container.querySelectorAll<HTMLElement>("[data-parallax-speed]").forEach((cloud) => {
          const speed = Number(cloud.dataset.parallaxSpeed);
          const offset = Math.max(0, Math.min(window.scrollY * speed, 96));
          cloud.style.transform = `translate3d(0, ${offset}px, 0)`;
        });

        container.querySelectorAll<SVGGElement>("[data-cityscape-speed]").forEach((layer) => {
          const speed = Number(layer.dataset.cityscapeSpeed);
          const travelDistance = window.innerWidth * 0.08 * speed;
          const offset = (0.5 - progress) * travelDistance;
          layer.style.transform = `translate3d(${offset}px, 0, 0)`;
        });

        const sun = container.querySelector<HTMLElement>("[data-parallax-sun]");
        if (sun) {
          const travelDistance = Math.max(0, window.innerWidth - sun.offsetWidth - window.innerWidth * 0.16);
          const verticalOffset = (1 - Math.sin(progress * Math.PI)) * 24;
          sun.style.transform = `translate3d(${-travelDistance * progress}px, ${verticalOffset}px, 0)`;
        }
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
  }, [containerRef]);
}
