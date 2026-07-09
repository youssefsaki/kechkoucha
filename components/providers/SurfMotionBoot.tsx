"use client";

import { useEffect } from "react";

/**
 * Boots Lenis + GSAP after idle on desktop only.
 * Renders nothing — never wraps the page (so hero stays SSR'd).
 */
export function SurfMotionBoot() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const narrow = window.matchMedia("(max-width: 767px)").matches;

    if (reducedMotion || coarsePointer || narrow) return;

    let cancelled = false;
    let rafId = 0;
    let destroy: (() => void) | undefined;
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const boot = async () => {
      const [{ default: Lenis }, { loadGsap }] = await Promise.all([
        import("lenis"),
        import("@/hooks/use-gsap-scroll"),
      ]);
      if (cancelled) return;

      const { ScrollTrigger } = await loadGsap();
      if (cancelled) return;

      const instance = new Lenis({ lerp: 0.1, smoothWheel: true });
      instance.on("scroll", () => ScrollTrigger.update());

      const raf = (time: number) => {
        instance.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);

      destroy = () => {
        cancelAnimationFrame(rafId);
        instance.destroy();
      };
    };

    const start = () => {
      void boot();
    };

    const ric = window.requestIdleCallback;
    if (typeof ric === "function") {
      idleId = ric(start, { timeout: 3000 });
    } else {
      timeoutId = setTimeout(start, 1500);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) clearTimeout(timeoutId);
      destroy?.();
    };
  }, []);

  return null;
}
