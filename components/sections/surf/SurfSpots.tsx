"use client";

import {
  SurfBlendGrid,
  SurfBlendNoise,
  SurfBlendStack,
  SurfBlendWash,
} from "@/components/sections/surf/SurfBlend";
import { SurfContent } from "@/components/sections/surf/SurfContent";
import { SurfImg } from "@/components/sections/surf/SurfImg";
import { SurfSectionHeader } from "@/components/sections/surf/SurfSectionHeader";
import { useSurfReveal } from "@/hooks/use-surf-motion";
import { surfSpots } from "@/lib/surf-data";
import { useRef } from "react";
import { SurfSection } from "./SurfSection";

export function SurfSpots() {
  const sectionRef = useRef<HTMLElement>(null);
  useSurfReveal(sectionRef, "[data-spot-card]", { stagger: 0.08 });

  return (
    <SurfSection
      ref={sectionRef}
      data-testid="surf-spots"
      tone="gold"
      className="relative overflow-hidden font-vintage"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <SurfBlendStack className="absolute inset-0">
          <SurfBlendGrid mode="soft-light" className="opacity-35" />
          <SurfBlendNoise opacity={0.2} />
        </SurfBlendStack>
        <p className="absolute -left-4 top-24 hidden select-none font-display text-[clamp(6rem,18vw,14rem)] uppercase leading-none tracking-wide text-surf-walnut/[0.08] lg:block">
          Lineup
        </p>
      </div>

      <SurfContent className="relative z-10">
        <SurfSectionHeader
          tone="gold"
          label="Local line-up"
          title="Spots & day trips"
          description="From Tamraght home breaks to Imsouane and Paradise Valley — we match the day to your level."
        />
        {/* items-start prevents short cards stretching to tall neighbors (half-image bug) */}
        <div className="relative mx-auto grid max-w-4xl grid-cols-1 items-start gap-6 sm:grid-cols-2">
          {surfSpots.map((spot, i) => (
            <figure
              key={spot.name}
              data-spot-card
              className={`kc-surf-retro-card relative w-full overflow-hidden border-surf-walnut ${
                spot.tall ? "aspect-[3/4]" : "aspect-[4/3]"
              }`}
            >
              {/* Image fills the entire figure — no empty half */}
              <SurfBlendStack className="absolute inset-0">
                <SurfImg
                  src={spot.image}
                  alt={`${spot.name} surf spot`}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                  quality={68}
                  objectPosition={spot.tall ? "center 30%" : "center"}
                  className="sepia-[0.3] saturate-[0.9] contrast-[1.05]"
                />
                <SurfBlendWash
                  mode={i % 2 === 0 ? "multiply" : "color-burn"}
                  className={
                    i % 2 === 0
                      ? "bg-surf-vintage-yellow/35"
                      : "bg-surf-rust/30"
                  }
                />
                <SurfBlendNoise opacity={0.15} />
                <div className="absolute inset-0 bg-gradient-to-t from-surf-walnut/90 via-surf-walnut/20 to-surf-walnut/10" />
              </SurfBlendStack>

              <figcaption className="absolute bottom-0 left-0 right-0 z-10 p-5">
                <span className="mb-2 inline-block border border-surf-walnut bg-surf-beige px-3 py-1 font-vintage text-[10px] uppercase tracking-widest text-surf-walnut">
                  {spot.tag}
                </span>
                <p className="font-manic text-2xl uppercase text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]">
                  {spot.name}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </SurfContent>
    </SurfSection>
  );
}
