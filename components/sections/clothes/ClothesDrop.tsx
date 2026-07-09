"use client";

import { ClothesContent } from "@/components/sections/clothes/ClothesContent";
import { ClothesSection } from "@/components/sections/clothes/ClothesSection";
import { useSurfReveal } from "@/hooks/use-surf-motion";
import { clothesDropSteps } from "@/lib/clothes-data";
import { useRef } from "react";

/** sticky-stack — how the drop works */
export function ClothesDrop() {
  const sectionRef = useRef<HTMLElement>(null);
  useSurfReveal(sectionRef, "[data-drop-card]", { stagger: 0.12 });

  return (
    <ClothesSection
      id="drop"
      ref={sectionRef}
      data-testid="clothes-drop"
      tone="paper"
      className="overflow-hidden"
    >
      <ClothesContent>
        <div className="mb-12 max-w-2xl sm:mb-16">
          <p className="mb-3 font-display text-xs uppercase tracking-[0.35em] text-clothes-rose">
            The drop
          </p>
          <h2
            data-testid="clothes-drop-headline"
            className="font-display text-4xl uppercase leading-none text-clothes-ink sm:text-5xl"
          >
            Hunt. Shoot. Claim.
          </h2>
          <p className="mt-4 max-w-lg font-vintage text-sm leading-relaxed text-clothes-ink/80 sm:text-base">
            Three steps. No marketplace middleman. Direct from Tamraght to you.
          </p>
        </div>

        <div className="relative space-y-5 md:space-y-8">
          {clothesDropSteps.map((step, i) => (
            <article
              key={step.id}
              data-drop-card
              data-testid={`clothes-drop-step-${step.id}`}
              className="md:sticky border border-clothes-ink/10 bg-clothes-bone p-6 shadow-[0_12px_40px_rgba(28,20,24,0.08)] sm:p-8 md:min-h-[14rem]"
              style={{ top: `calc(5.5rem + ${i * 1.5}rem)`, zIndex: i + 1 }}
            >
              <p className="mb-2 font-display text-xs uppercase tracking-[0.3em] text-clothes-sand">
                0{i + 1}
              </p>
              <h3 className="font-display text-3xl uppercase text-clothes-plum sm:text-4xl">
                {step.title}
              </h3>
              <p className="mt-3 max-w-xl font-vintage text-sm leading-relaxed text-clothes-ink/85 sm:text-base">
                {step.body}
              </p>
            </article>
          ))}
        </div>
      </ClothesContent>
    </ClothesSection>
  );
}
