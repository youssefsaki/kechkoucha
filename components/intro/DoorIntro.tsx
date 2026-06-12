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
  const labelRef = useRef<HTMLParagraphElement>(null);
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
      const tl = gsap.timeline({
        delay: 0.4,
        onComplete: () => {
          setVisible(false);
          onComplete();
        },
      });

      tl.to(labelRef.current, {
        opacity: 0,
        y: -12,
        duration: 0.35,
        ease: "power2.in",
      })
        .to(
          leftDoorRef.current,
          { xPercent: -100, duration: 0.9, ease: "power3.inOut" },
          "-=0.1",
        )
        .to(
          rightDoorRef.current,
          { xPercent: 100, duration: 0.9, ease: "power3.inOut" },
          "<",
        )
        .to(
          overlayRef.current,
          { opacity: 0, duration: 0.25, ease: "power1.out" },
          "-=0.15",
        );
    });

    return () => ctx.revert();
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      data-testid="door-intro-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-teal"
      aria-hidden="true"
    >
      <div
        ref={leftDoorRef}
        data-testid="door-intro-left"
        className="absolute inset-y-0 left-0 w-1/2 origin-left bg-brand-yellow"
      />
      <div
        ref={rightDoorRef}
        data-testid="door-intro-right"
        className="absolute inset-y-0 right-0 w-1/2 origin-right bg-brand-yellow"
      />

      <p
        ref={labelRef}
        data-testid="door-intro-label"
        className="relative z-10 px-6 text-center font-headline text-2xl font-bold uppercase tracking-tight text-brand-teal sm:text-3xl"
      >
        {site.name}
      </p>

      <button
        type="button"
        data-testid="door-intro-skip"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-xs font-medium uppercase tracking-widest text-brand-teal/70 underline-offset-2 hover:underline"
        onClick={() => {
          setVisible(false);
          onComplete();
        }}
      >
        Skip
      </button>
    </div>
  );
}
