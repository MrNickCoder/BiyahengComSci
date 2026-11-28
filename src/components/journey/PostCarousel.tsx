"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface PostCarouselProps {
  label: string;
  children: ReactNode;
}

export function PostCarousel({ label, children }: PostCarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [scrollState, setScrollState] = useState({
    overflows: false,
    canScrollBack: false,
    canScrollForward: false,
  });

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const updateScrollState = () => {
      const maxScroll = viewport.scrollWidth - viewport.clientWidth;
      const nextState = {
        overflows: maxScroll > 1,
        canScrollBack: viewport.scrollLeft > 1,
        canScrollForward: viewport.scrollLeft < maxScroll - 1,
      };
      setScrollState((current) =>
        current.overflows === nextState.overflows &&
        current.canScrollBack === nextState.canScrollBack &&
        current.canScrollForward === nextState.canScrollForward
          ? current
          : nextState,
      );
    };

    const observer = new ResizeObserver(updateScrollState);
    observer.observe(viewport);
    if (viewport.firstElementChild) observer.observe(viewport.firstElementChild);
    viewport.addEventListener("scroll", updateScrollState, { passive: true });
    updateScrollState();

    return () => {
      observer.disconnect();
      viewport.removeEventListener("scroll", updateScrollState);
    };
  }, [children]);

  function scrollPosts(direction: -1 | 1) {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    viewport.scrollBy({ left: direction * viewport.clientWidth * 0.85, behavior });
  }

  return (
    <div className="relative">
      {scrollState.overflows && (
        <div className="mb-2 flex justify-end gap-2">
          <button
            type="button"
            aria-label={`Scroll ${label} posts left`}
            disabled={!scrollState.canScrollBack}
            onClick={() => scrollPosts(-1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            aria-label={`Scroll ${label} posts right`}
            disabled={!scrollState.canScrollForward}
            onClick={() => scrollPosts(1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
      <div
        ref={viewportRef}
        role="region"
        aria-label={`${label} posts`}
        tabIndex={0}
        className="post-carousel-viewport overflow-x-auto overscroll-x-contain pb-4 pt-6 focus-visible:rounded-xl focus-visible:outline-2 focus-visible:outline-blue-600 snap-x snap-mandatory"
      >
        <div className="flex items-stretch gap-8">
          {children}
        </div>
      </div>
      {scrollState.overflows && (
        <p className="mt-1 text-center text-xs text-slate-500 sm:hidden">
          Swipe to see more notes
        </p>
      )}
    </div>
  );
}
