"use client";

import {
  SurfBlendBlob,
  SurfBlendDisplayText,
  SurfBlendGrid,
  SurfBlendNoise,
  SurfBlendStack,
  SurfBlendWash,
} from "@/components/sections/surf/SurfBlend";
import { SurfContent } from "@/components/sections/surf/SurfContent";
import { SurfImg } from "@/components/sections/surf/SurfImg";
import { SurfSectionHeader } from "@/components/sections/surf/SurfSectionHeader";
import { useSurfReveal } from "@/hooks/use-surf-motion";
import { surfAbout, surfImages } from "@/lib/surf-data";
import { site } from "@/lib/site";
import { useRef } from "react";
import { SurfSection } from "./SurfSection";

export function SurfAbout() {
  const sectionRef = useRef<HTMLElement>(null);
  useSurfReveal(sectionRef, "[data-about-block]");

  return (
    <SurfSection
      id="about"
      ref={sectionRef}
      data-testid="surf-about"
      tone="beige"
      className="relative overflow-hidden font-vintage"
    >
      <SurfBlendStack className="pointer-events-none absolute inset-0">
        <SurfBlendGrid mode="soft-light" className="opacity-30" />
        <SurfBlendNoise opacity={0.15} />
      </SurfBlendStack>

      <SurfContent className="relative z-10">
        <SurfSectionHeader tone="beige" label="About us" title={surfAbout.title} />

        <div
          data-about-block
          className="relative mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-6"
        >
          <SurfBlendStack className="relative aspect-[4/5] max-h-[520px] w-full md:aspect-auto md:min-h-[480px]">
            <SurfImg
              src={surfImages.spots.taghazout}
              alt="Surf lifestyle in Taghazout, Morocco"
              sizes="(max-width: 768px) 100vw, 480px"
              className="sepia-[0.4] saturate-[0.85] contrast-[1.05]"
            />
            <SurfBlendWash className="bg-surf-rust/45" mode="multiply" />
            <SurfBlendWash className="bg-surf-vintage-yellow/30" mode="soft-light" />
            <SurfBlendBlob
              mode="screen"
              className="-left-[15%] bottom-[10%] h-[40%] w-[40%] bg-surf-coral/40"
            />
            <SurfBlendNoise opacity={0.28} />
            <SurfBlendDisplayText
              mode="multiply"
              className="absolute -bottom-[8%] -right-[5%] z-[2] text-[clamp(3.5rem,14vw,9rem)] text-surf-walnut/80 md:-right-[20%]"
            >
              Morocco
            </SurfBlendDisplayText>
          </SurfBlendStack>

          <div className="relative z-10 space-y-6 md:pl-4">
            <p className="text-base leading-relaxed text-surf-ink sm:text-lg">
              {surfAbout.body}
            </p>
            <ul className="grid gap-3 text-left text-sm sm:text-base">
              {surfAbout.bullets.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-2 border-surf-rust/40 bg-surf-warm/80 px-4 py-3 text-surf-ink backdrop-blur-[2px]"
                >
                  <span className="text-surf-rust">✦</span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href={`${site.liveSiteUrl}about/`}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="surf-about-learn-more"
              className="inline-block font-display text-sm uppercase tracking-widest text-surf-rust underline-offset-4 hover:underline"
            >
              Learn more on kechekouchasurf.com
            </a>
          </div>
        </div>
      </SurfContent>
    </SurfSection>
  );
}
