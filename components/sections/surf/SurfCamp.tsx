"use client";

import {
  SurfBlendGrid,
  SurfBlendNoise,
  SurfBlendStack,
  SurfBlendWash,
} from "@/components/sections/surf/SurfBlend";
import { SurfContent } from "@/components/sections/surf/SurfContent";
import { SurfSectionHeader } from "@/components/sections/surf/SurfSectionHeader";
import { useSurfReveal } from "@/hooks/use-surf-motion";
import { surfCampServices } from "@/lib/surf-data";
import { useRef } from "react";
import { SurfSection } from "./SurfSection";

export function SurfCamp() {
  const sectionRef = useRef<HTMLElement>(null);
  useSurfReveal(sectionRef, "[data-camp-card]", { stagger: 0.1 });

  return (
    <SurfSection
      ref={sectionRef}
      data-testid="surf-camp"
      tone="deep"
      className="isolate overflow-hidden font-vintage"
    >
      {/* Layer 0 — ghost watermark (always behind everything) */}
      <p
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[58%] z-0 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[clamp(5.5rem,30vw,17rem)] uppercase leading-none tracking-wide text-surf-cream opacity-[0.07]"
      >
        Camp
      </p>

      {/* Layer 1 — textures above watermark, still behind content */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] hidden overflow-hidden md:block"
      >
        <div className="kc-contour-lines absolute inset-0 opacity-20" />
        <SurfBlendStack className="absolute inset-0">
          <SurfBlendGrid mode="soft-light" className="opacity-25" />
          <SurfBlendWash className="bg-surf-vintage-yellow/20" mode="soft-light" />
          <SurfBlendNoise opacity={0.18} />
        </SurfBlendStack>
      </div>

      {/* Layer 2 — all real content on top */}
      <SurfContent className="relative z-10">
        <SurfSectionHeader
          tone="deep"
          vhs
          label="Why us"
          title="Our service: Surf Camp"
          description="Daily lessons, quality gear, and recovery built around your surf week in Tamraght."
        />
        <div className="relative mx-auto grid max-w-4xl grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
          {surfCampServices.map((service, i) => (
            <article
              key={service.title}
              data-camp-card
              className="relative z-10 overflow-hidden border-2 border-surf-gold-light bg-surf-slate p-5 shadow-[4px_4px_0_#c4a035] sm:p-6"
            >
              <SurfBlendWash
                mode={i === 1 ? "screen" : "multiply"}
                className={
                  i === 0
                    ? "bg-surf-rust/20"
                    : i === 1
                      ? "bg-surf-coral/15"
                      : "bg-surf-vintage-yellow/20"
                }
              />
              <div className="relative z-10">
                <h3 className="font-display text-lg uppercase text-surf-gold-light">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-surf-cream">
                  {service.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </SurfContent>
    </SurfSection>
  );
}
