"use client";

import {
  SurfBlendGrid,
  SurfBlendNoise,
  SurfBlendStack,
  SurfBlendWash,
} from "@/components/sections/surf/SurfBlend";
import { SurfContent } from "@/components/sections/surf/SurfContent";
import { useSurfReveal } from "@/hooks/use-surf-motion";
import { site, telUrl, whatsappUrl } from "@/lib/site";
import { useRef } from "react";
import { SurfSection } from "./SurfSection";

export function SurfBookCta() {
  const sectionRef = useRef<HTMLElement>(null);
  useSurfReveal(sectionRef, "[data-book-content]");

  return (
    <SurfSection
      id="book"
      ref={sectionRef}
      data-testid="surf-book-cta"
      tone="slate"
      className="isolate overflow-hidden font-vintage"
    >
      {/* Layer 0 — ghost watermark (always behind everything) */}
      <p
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[clamp(5rem,24vw,14rem)] uppercase leading-none tracking-wide text-surf-cream opacity-[0.07]"
      >
        Book
      </p>

      {/* Layer 1 — textures above watermark, still behind content */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] hidden overflow-hidden md:block"
      >
        <div className="kc-contour-lines absolute inset-0 opacity-15" />
        <div className="kc-surf-sunburst absolute inset-0 opacity-25" />
        <SurfBlendStack className="absolute inset-0">
          <SurfBlendGrid mode="soft-light" className="opacity-20" />
          <SurfBlendWash className="bg-surf-vintage-yellow/30" mode="multiply" />
          <SurfBlendWash className="bg-surf-rust/20" mode="screen" />
          <SurfBlendNoise opacity={0.25} />
        </SurfBlendStack>
      </div>

      {/* Layer 2 — CTA content on top */}
      <SurfContent center narrow className="relative z-10">
        <div
          data-book-content
          className="relative z-10 rounded-sm bg-surf-slate/80 px-4 py-6 backdrop-blur-[1px] sm:px-8"
        >
          <h2
            data-testid="surf-book-headline"
            className="kc-surf-vhs-text font-display text-[clamp(1.85rem,6vw,4.5rem)] uppercase leading-none text-surf-cream"
          >
            Ride Your First Wave Today!
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-surf-cream sm:mt-5 sm:text-base">
            Join our expert instructors for an unforgettable surf experience in
            Tamraght. We&apos;ll make every wave count.
          </p>
          <div className="mt-7 flex flex-col items-stretch justify-center gap-2.5 sm:mt-9 sm:flex-row sm:items-center sm:gap-3">
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="surf-book-online-button"
              className="kc-surf-retro-btn bg-surf-vintage-yellow px-6 py-3.5 text-center font-display text-sm uppercase tracking-widest text-surf-walnut sm:px-9 sm:py-4"
            >
              Book your lesson
            </a>
            <a
              href={whatsappUrl(
                `Hi ${site.name} — I'd like to book a surf package. My dates are: `,
              )}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="surf-book-whatsapp-button"
              className="border-2 border-surf-gold-light bg-surf-walnut/30 px-6 py-3.5 text-center font-display text-sm uppercase tracking-widest text-surf-gold-light hover:bg-surf-gold-light/15 sm:px-9 sm:py-4"
            >
              WhatsApp us
            </a>
            <a
              href={telUrl()}
              data-testid="surf-book-call-button"
              className="border-2 border-surf-cream bg-surf-walnut/30 px-6 py-3.5 text-center font-vintage text-sm font-bold uppercase tracking-widest text-surf-cream hover:bg-surf-cream/10 sm:px-9 sm:py-4"
            >
              {site.phone}
            </a>
          </div>
        </div>
      </SurfContent>
    </SurfSection>
  );
}
