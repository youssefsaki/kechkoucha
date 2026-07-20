"use client";

import { useRef } from "react";
import {
  SurfBlendGrid,
  SurfBlendNoise,
  SurfBlendStack,
  SurfBlendWash,
} from "@/components/sections/surf/SurfBlend";
import { SurfContent } from "@/components/sections/surf/SurfContent";
import { SurfImg } from "@/components/sections/surf/SurfImg";
import { SurfSection } from "@/components/sections/surf/SurfSection";
import { SurfSectionHeader } from "@/components/sections/surf/SurfSectionHeader";
import { useSurfReveal } from "@/hooks/use-surf-motion";
import { surfRoom } from "@/lib/surf-data";

export function RoomsGallery() {
  const scope = useRef<HTMLDivElement>(null);
  useSurfReveal(scope, "[data-gallery-item]", { y: 36, stagger: 0.06 });

  const photos = surfRoom.gallery.slice(1);

  return (
    <SurfSection
      id="gallery"
      data-testid="rooms-gallery"
      tone="warm"
      className="overflow-hidden font-vintage"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <SurfBlendStack className="absolute inset-0">
          <SurfBlendGrid mode="soft-light" className="opacity-30" />
          <SurfBlendNoise opacity={0.14} />
        </SurfBlendStack>
      </div>

      <SurfContent className="relative z-10">
        <SurfSectionHeader
          tone="warm"
          label="The space"
          title="Look around"
          description="Bedroom, kitchen, terrace, and common areas — the real Tamraght stay."
        />

        <div
          ref={scope}
          className="mx-auto grid max-w-6xl grid-cols-2 gap-2 sm:gap-3 md:grid-cols-6 md:gap-4"
        >
          {photos.map((photo, i) => {
            const layout = galleryLayout(i, photo.tall);
            return (
              <figure
                key={photo.src}
                data-gallery-item
                data-testid={`rooms-photo-${i + 1}`}
                className={`group relative overflow-hidden border-2 border-surf-walnut bg-surf-beige shadow-[3px_3px_0_#2c2416] sm:shadow-[4px_4px_0_#2c2416] ${layout}`}
              >
                <SurfBlendStack className="absolute inset-0">
                  <SurfImg
                    src={photo.src}
                    alt={photo.alt}
                    sizes="(max-width: 768px) 50vw, 33vw"
                    quality={70}
                    className="sepia-[0.12] saturate-[0.95] transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <SurfBlendWash
                    mode={i % 3 === 0 ? "multiply" : "soft-light"}
                    className={
                      i % 3 === 0
                        ? "bg-surf-olive/15"
                        : i % 3 === 1
                          ? "bg-surf-vintage-yellow/20"
                          : "bg-surf-rust/15"
                    }
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surf-walnut/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </SurfBlendStack>
              </figure>
            );
          })}
        </div>
      </SurfContent>
    </SurfSection>
  );
}

function galleryLayout(index: number, tall: boolean) {
  // Keep mobile simple (even tiles); asymmetric only from md up
  const patterns = [
    "aspect-[4/3] md:col-span-3 md:aspect-[5/4]",
    "aspect-[4/3] md:col-span-3 md:aspect-[5/4]",
    "aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto md:min-h-[24rem] lg:min-h-[28rem]",
    "aspect-[4/3] md:col-span-2 md:aspect-[4/3]",
    "aspect-[4/3] md:col-span-2 md:aspect-[4/3]",
    "aspect-[4/3] md:col-span-3 md:aspect-[16/10]",
    "aspect-[4/3] md:col-span-3 md:aspect-[16/10]",
    "aspect-[4/3] md:col-span-2 md:aspect-[3/4]",
    "aspect-[4/3] md:col-span-4 md:aspect-[21/9]",
  ];

  if (patterns[index]) return patterns[index];
  return tall
    ? "aspect-[4/3] md:col-span-2 md:aspect-[3/4]"
    : "aspect-[4/3] md:col-span-2";
}
