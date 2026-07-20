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
import { RoomBookButton } from "@/components/sections/rooms/RoomBookButton";
import { useSurfReveal } from "@/hooks/use-surf-motion";
import { surfImages, surfRoom } from "@/lib/surf-data";

const FACTS = [
  { label: "Beds", value: "2" },
  { label: "Guests", value: "Max 2" },
  { label: "Bath", value: "Shared" },
  { label: "Beach", value: "Minutes" },
] as const;

export function RoomsStay() {
  const scope = useRef<HTMLDivElement>(null);
  useSurfReveal(scope, "[data-rooms-reveal]");

  return (
    <SurfSection
      data-testid="rooms-stay"
      tone="beige"
      className="overflow-hidden py-12 font-vintage sm:py-20 md:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <SurfBlendStack className="absolute inset-0">
          <SurfBlendGrid mode="soft-light" className="opacity-25" />
          <SurfBlendNoise opacity={0.12} />
        </SurfBlendStack>
        <p className="absolute -right-2 top-16 hidden select-none font-display text-[clamp(5rem,16vw,12rem)] uppercase leading-none tracking-wide text-surf-rust/[0.07] lg:block">
          Stay
        </p>
      </div>

      <div ref={scope} className="relative z-10">
        <SurfContent>
          <div
            data-rooms-reveal
            data-testid="rooms-facts"
            className="mx-auto grid max-w-3xl grid-cols-2 gap-px overflow-hidden border-2 border-surf-walnut bg-surf-walnut shadow-[4px_4px_0_#2c2416] sm:grid-cols-4"
          >
            {FACTS.map((fact) => (
              <div
                key={fact.label}
                className="bg-surf-beige px-3 py-4 text-center sm:px-4 sm:py-5"
              >
                <p className="font-vintage text-[10px] font-bold uppercase tracking-[0.22em] text-surf-rust sm:tracking-[0.28em]">
                  {fact.label}
                </p>
                <p className="mt-1.5 font-display text-base uppercase leading-none text-surf-ink sm:text-lg md:text-xl">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 items-center gap-8 sm:mt-12 lg:mt-16 lg:grid-cols-12 lg:gap-12">
            <div
              data-rooms-reveal
              className="relative order-1 aspect-[4/3] overflow-hidden border-2 border-surf-walnut shadow-[5px_5px_0_#2c2416] sm:aspect-[16/10] lg:order-2 lg:col-span-7 lg:aspect-[5/4]"
            >
              <SurfBlendStack className="absolute inset-0">
                <SurfImg
                  src={surfImages.rooms.terrace}
                  alt="Mosaic terrace seating with woven chairs and plants"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  quality={72}
                  className="sepia-[0.15] saturate-[0.95]"
                />
                <SurfBlendWash className="bg-surf-warm/20" mode="multiply" />
                <SurfBlendNoise opacity={0.1} />
              </SurfBlendStack>
            </div>

            <div
              data-rooms-reveal
              className="order-2 lg:order-1 lg:col-span-5"
            >
              <p className="mb-2 font-vintage text-[10px] font-bold uppercase tracking-[0.3em] text-surf-rust sm:mb-3 sm:text-xs sm:tracking-[0.35em]">
                The stay
              </p>
              <h2 className="font-display text-[clamp(1.75rem,6vw,3rem)] uppercase leading-[0.95] text-surf-ink md:text-4xl lg:text-5xl">
                Quiet top floor.
                <span className="mt-1.5 block font-manic text-[clamp(1.35rem,4.5vw,1.85rem)] normal-case tracking-normal text-surf-rust sm:mt-2 sm:text-3xl">
                  Sea in the window.
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-surf-ink sm:mt-5 sm:text-base">
                {surfRoom.body}
              </p>
              <p className="mt-3 font-vintage text-xs text-surf-ink/75 sm:mt-4 sm:text-sm">
                Tamraght · Private room · Shared apartment
              </p>

              <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap">
                <RoomBookButton
                  data-testid="rooms-stay-book"
                  className="kc-surf-retro-btn w-full bg-surf-walnut px-6 py-3.5 text-center font-display text-sm uppercase tracking-widest text-surf-gold-light sm:w-auto sm:px-8 sm:py-4"
                >
                  Book your room
                </RoomBookButton>
                <a
                  href="#gallery"
                  data-testid="rooms-stay-gallery"
                  className="w-full border-2 border-surf-walnut bg-surf-vintage-yellow px-6 py-3.5 text-center font-display text-sm uppercase tracking-widest text-surf-walnut hover:bg-surf-gold-light/40 sm:w-auto sm:px-8 sm:py-4"
                >
                  See photos
                </a>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-10 sm:mt-14 lg:mt-20 lg:grid-cols-2 lg:gap-14">
            <div data-rooms-reveal>
              <h3 className="font-display text-xl uppercase text-surf-ink sm:text-2xl md:text-3xl">
                What&apos;s inside
              </h3>
              <ul className="mt-4 space-y-0 border-t-2 border-surf-walnut/25 sm:mt-6">
                {surfRoom.amenities.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 border-b-2 border-surf-walnut/25 py-3 text-sm leading-snug text-surf-ink sm:py-3.5 sm:text-base"
                  >
                    <span
                      className="mt-0.5 shrink-0 font-display text-surf-rust"
                      aria-hidden
                    >
                      ✦
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div data-rooms-reveal>
              <h3 className="font-display text-xl uppercase text-surf-ink sm:text-2xl md:text-3xl">
                Why stay here
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4">
                {surfRoom.highlights.map((item) => (
                  <li
                    key={item.title}
                    className="border-2 border-surf-walnut/30 bg-surf-warm/30 px-4 py-3.5 sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:border-l-4 sm:border-surf-rust sm:pl-4"
                  >
                    <p className="font-display text-xs uppercase tracking-wide text-surf-rust sm:text-sm">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-surf-ink">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="relative mt-6 aspect-[16/10] overflow-hidden border-2 border-surf-walnut shadow-[4px_4px_0_#2c2416] sm:mt-8">
                <SurfBlendStack className="absolute inset-0">
                  <SurfImg
                    src={surfImages.rooms.kitchen}
                    alt="Shared kitchen and dining area"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    quality={68}
                    className="sepia-[0.2] saturate-[0.9]"
                  />
                  <SurfBlendWash className="bg-surf-olive/20" mode="multiply" />
                </SurfBlendStack>
              </div>

              <RoomBookButton
                data-testid="rooms-stay-book-secondary"
                className="kc-surf-retro-btn mt-6 w-full bg-surf-vintage-yellow px-6 py-3.5 font-display text-sm uppercase tracking-widest text-surf-walnut sm:mt-8 lg:hidden"
              >
                Book your room
              </RoomBookButton>
            </div>
          </div>
        </SurfContent>
      </div>
    </SurfSection>
  );
}
