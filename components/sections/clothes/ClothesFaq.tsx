"use client";

import { ClothesContent } from "@/components/sections/clothes/ClothesContent";
import { ClothesSection } from "@/components/sections/clothes/ClothesSection";
import { useSurfReveal } from "@/hooks/use-surf-motion";
import { clothesFaq } from "@/lib/clothes-data";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import { useRef, useState } from "react";

/** accordion-reveal */
export function ClothesFaq() {
  const sectionRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);
  useSurfReveal(sectionRef, "[data-faq-item]", { stagger: 0.05 });

  return (
    <ClothesSection
      id="faq"
      ref={sectionRef}
      data-testid="clothes-faq"
      tone="chalk"
      className="overflow-hidden"
    >
      <ClothesContent>
        <div className="mb-10 text-center sm:mb-12">
          <p className="mb-3 font-display text-xs uppercase tracking-[0.35em] text-clothes-rose">
            FAQ
          </p>
          <h2
            data-testid="clothes-faq-headline"
            className="font-display text-4xl uppercase text-clothes-ink sm:text-5xl"
          >
            Before you claim
          </h2>
        </div>

        <div className="mx-auto max-w-2xl divide-y divide-clothes-ink/15 border border-clothes-ink/15 bg-clothes-paper">
          {clothesFaq.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} data-faq-item>
                <button
                  type="button"
                  data-testid={`clothes-faq-item-${i}`}
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left hover:bg-clothes-bone/60 sm:px-6"
                >
                  <span className="font-display text-base uppercase tracking-wide text-clothes-ink">
                    {item.q}
                  </span>
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center border border-clothes-plum font-display text-sm text-clothes-plum transition-transform",
                      isOpen && "rotate-45 bg-clothes-plum text-clothes-cream",
                    )}
                  >
                    +
                  </span>
                </button>
                <div
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 font-vintage text-sm leading-relaxed text-clothes-ink/85 sm:px-6">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-6 text-center font-vintage text-xs uppercase tracking-wider text-clothes-ink/70">
          {site.email} · {site.phone}
        </p>
      </ClothesContent>
    </ClothesSection>
  );
}
