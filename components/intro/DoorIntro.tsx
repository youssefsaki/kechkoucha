"use client";

import { site } from "@/lib/site";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

interface DoorIntroProps {
  onComplete: () => void;
}

export function DoorIntro({ onComplete }: DoorIntroProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const sunburstRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      setVisible(false);
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(centerRef.current, { scale: 0.82, opacity: 0, rotate: -2 });
      gsap.set(flashRef.current, { opacity: 0 });
      gsap.set(sunburstRef.current, { scale: 0.7, opacity: 0 });

      const tl = gsap.timeline({
        delay: 0.2,
        onComplete: () => {
          setVisible(false);
          onComplete();
        },
      });

      tl.to(sunburstRef.current, {
        scale: 1,
        opacity: 0.55,
        duration: 0.6,
        ease: "power2.out",
      })
        .to(
          centerRef.current,
          {
            scale: 1,
            opacity: 1,
            rotate: 0,
            duration: 0.55,
            ease: "back.out(1.8)",
          },
          "-=0.35",
        )
        // brief VHS flash
        .to(flashRef.current, {
          opacity: 0.35,
          duration: 0.06,
          ease: "none",
        })
        .to(flashRef.current, {
          opacity: 0,
          duration: 0.12,
          ease: "power1.out",
        })
        .to({}, { duration: 0.7 })
        .to(centerRef.current, {
          opacity: 0,
          scale: 1.08,
          y: -16,
          duration: 0.35,
          ease: "power2.in",
        })
        .to(
          sunburstRef.current,
          { opacity: 0, scale: 1.2, duration: 0.4, ease: "power2.in" },
          "<",
        )
        .to(
          leftDoorRef.current,
          { xPercent: -105, duration: 1.05, ease: "power3.inOut" },
          "-=0.1",
        )
        .to(
          rightDoorRef.current,
          { xPercent: 105, duration: 1.05, ease: "power3.inOut" },
          "<",
        )
        .to(
          overlayRef.current,
          { opacity: 0, duration: 0.3, ease: "power1.out" },
          "-=0.25",
        );
    });

    return () => ctx.revert();
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      data-testid="door-intro-overlay"
      data-theme="home-vintage"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-surf-walnut"
      aria-hidden="true"
    >
      {/* Left gate */}
      <div
        ref={leftDoorRef}
        data-testid="door-intro-left"
        className="absolute inset-y-0 left-0 z-[1] w-1/2 origin-left overflow-hidden border-r-4 border-surf-walnut"
      >
        <div className="kc-home-header-stripes absolute inset-0" />
        <div className="absolute inset-0 bg-surf-vintage-yellow/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-surf-walnut/20 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-4 bg-surf-walnut/30" />
        <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 sm:block">
          <p className="rotate-[-90deg] whitespace-nowrap font-display text-sm uppercase tracking-[0.45em] text-surf-walnut/75">
            Surf · Vintage
          </p>
        </div>
        {/* Ticket notches */}
        <span
          aria-hidden
          className="absolute right-[-10px] top-1/3 h-5 w-5 rounded-full bg-surf-walnut"
        />
        <span
          aria-hidden
          className="absolute right-[-10px] top-2/3 h-5 w-5 rounded-full bg-surf-walnut"
        />
      </div>

      {/* Right gate */}
      <div
        ref={rightDoorRef}
        data-testid="door-intro-right"
        className="absolute inset-y-0 right-0 z-[1] w-1/2 origin-right overflow-hidden border-l-4 border-surf-walnut"
      >
        <div className="kc-home-header-stripes absolute inset-0" />
        <div className="absolute inset-0 bg-surf-rust/45 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-l from-surf-walnut/25 to-transparent" />
        <div className="absolute inset-y-0 left-0 w-4 bg-surf-walnut/30" />
        <div className="absolute left-6 top-1/2 hidden -translate-y-1/2 sm:block">
          <p className="rotate-90 whitespace-nowrap font-display text-sm uppercase tracking-[0.45em] text-surf-cream/85">
            Tamraght · 90s
          </p>
        </div>
        <span
          aria-hidden
          className="absolute left-[-10px] top-1/3 h-5 w-5 rounded-full bg-surf-walnut"
        />
        <span
          aria-hidden
          className="absolute left-[-10px] top-2/3 h-5 w-5 rounded-full bg-surf-walnut"
        />
      </div>

      {/* Sunburst behind stamp */}
      <div
        ref={sunburstRef}
        aria-hidden
        className="kc-home-sunburst pointer-events-none absolute left-1/2 top-1/2 z-[2] h-[min(110vw,42rem)] w-[min(110vw,42rem)] -translate-x-1/2 -translate-y-1/2"
      />

      {/* Center stamp / ticket */}
      <div
        ref={centerRef}
        data-testid="door-intro-label"
        className="relative z-10 mx-4 w-full max-w-md border-4 border-surf-walnut bg-surf-beige px-6 py-7 text-center shadow-[10px_10px_0_#1a140c] sm:px-10 sm:py-9"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(26,20,12,0.07) 2px, rgba(26,20,12,0.07) 4px)",
          }}
        />
        {/* Corner marks */}
        <span
          aria-hidden
          className="absolute left-2 top-2 h-3 w-3 border-l-2 border-t-2 border-surf-walnut"
        />
        <span
          aria-hidden
          className="absolute right-2 top-2 h-3 w-3 border-r-2 border-t-2 border-surf-walnut"
        />
        <span
          aria-hidden
          className="absolute bottom-2 left-2 h-3 w-3 border-b-2 border-l-2 border-surf-walnut"
        />
        <span
          aria-hidden
          className="absolute bottom-2 right-2 h-3 w-3 border-b-2 border-r-2 border-surf-walnut"
        />

        <p className="relative mb-3 inline-block border-2 border-surf-walnut bg-surf-vintage-yellow px-3 py-0.5 font-display text-[10px] uppercase tracking-[0.32em] text-surf-walnut sm:text-xs">
          Welcome
        </p>
        <p className="kc-home-chrome-text relative font-display text-[clamp(2.25rem,9vw,3.75rem)] uppercase leading-[0.88] tracking-wide text-surf-walnut">
          {site.name}
        </p>
        <p className="relative mt-4 border-t-2 border-dashed border-surf-walnut/30 pt-3 font-vintage text-sm font-bold text-surf-ink sm:text-base">
          Surf trips · vintage drops
        </p>
        <p className="relative mt-2 font-display text-[10px] uppercase tracking-[0.28em] text-surf-rust sm:text-xs">
          Morocco · Est. Tamraght
        </p>
      </div>

      {/* VHS flash */}
      <div
        ref={flashRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 bg-surf-cream"
      />

      <div
        aria-hidden
        className="kc-surf-scanlines pointer-events-none absolute inset-0 z-[15] opacity-[0.18]"
      />
    </div>
  );
}
