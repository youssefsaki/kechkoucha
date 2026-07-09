"use client";

import { ClothesContent } from "@/components/sections/clothes/ClothesContent";
import { ClothesSection } from "@/components/sections/clothes/ClothesSection";
import { useSurfReveal } from "@/hooks/use-surf-motion";
import { site, telUrl, whatsappUrl } from "@/lib/site";
import { useRef } from "react";

/** reveal-from-bottom — inquire CTA */
export function ClothesInquireCta() {
  const sectionRef = useRef<HTMLElement>(null);
  useSurfReveal(sectionRef, "[data-inquire-content]");

  return (
    <ClothesSection
      id="inquire"
      ref={sectionRef}
      data-testid="clothes-inquire-cta"
      tone="ink"
      className="overflow-hidden"
    >
      <p
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[clamp(4rem,20vw,12rem)] uppercase leading-none tracking-wide text-clothes-cream opacity-[0.06]"
      >
        Claim
      </p>

      <ClothesContent center narrow className="relative z-10">
        <div data-inquire-content>
          <h2
            data-testid="clothes-inquire-headline"
            className="kc-clothes-display-shadow font-display text-[clamp(2rem,7vw,4.5rem)] uppercase leading-none text-clothes-cream"
          >
            Claim your piece
          </h2>
          <p className="mx-auto mt-4 max-w-md font-vintage text-sm leading-relaxed text-clothes-cream/85 sm:mt-5 sm:text-base">
            Message us with the piece you want. We&apos;ll send real photos and
            details — first clear claim gets it.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:items-center">
            <a
              href={whatsappUrl(
                `Hi ${site.name} — I'd like to inquire about a piece from the clothes rack.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="clothes-inquire-whatsapp"
              className="kc-clothes-btn bg-clothes-cream px-8 py-3.5 text-center font-display text-sm uppercase tracking-[0.2em] text-clothes-plum"
            >
              WhatsApp inquire
            </a>
            <a
              href={telUrl()}
              data-testid="clothes-inquire-call"
              className="kc-clothes-btn border-clothes-cream bg-transparent px-8 py-3.5 text-center font-display text-sm uppercase tracking-[0.2em] text-clothes-cream hover:bg-clothes-cream/10"
            >
              {site.phone}
            </a>
          </div>
        </div>
      </ClothesContent>
    </ClothesSection>
  );
}
