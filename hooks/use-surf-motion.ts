"use client";

import { useEffect, type RefObject } from "react";
import { loadGsap } from "@/hooks/use-gsap-scroll";

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const isMobileViewport = () =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

export function useSurfReveal(
  scope: RefObject<HTMLElement | null>,
  selector: string,
  opts?: { y?: number; stagger?: number; start?: string },
) {
  useEffect(() => {
    if (reduced() || isMobileViewport() || !scope.current) return;

    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const start = () => {
      void loadGsap().then(({ gsap }) => {
        if (cancelled || !scope.current) return;
        ctx = gsap.context(() => {
          const targets = scope.current!.querySelectorAll(selector);
          if (!targets.length) return;
          gsap.from(targets, {
            y: opts?.y ?? 28,
            opacity: 0,
            duration: 0.5,
            stagger: opts?.stagger ?? 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: scope.current,
              start: opts?.start ?? "top 85%",
              once: true,
            },
          });
        }, scope);
      });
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
      ctx?.revert();
    };
  }, [scope, selector, opts?.y, opts?.stagger, opts?.start]);
}
