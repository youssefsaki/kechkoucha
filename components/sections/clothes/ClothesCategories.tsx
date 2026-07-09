"use client";

import { ClothesContent } from "@/components/sections/clothes/ClothesContent";
import { ClothesSection } from "@/components/sections/clothes/ClothesSection";
import { useSurfReveal } from "@/hooks/use-surf-motion";
import { clothesCategories } from "@/lib/clothes-data";
import { whatsappUrl } from "@/lib/site";
import { useRef } from "react";

/** reveal-from-bottom — Hurley-style category strips */
export function ClothesCategories() {
  const sectionRef = useRef<HTMLElement>(null);
  useSurfReveal(sectionRef, "[data-cat-tile]", { stagger: 0.08 });

  return (
    <ClothesSection
      id="categories"
      ref={sectionRef}
      data-testid="clothes-categories"
      tone="plum"
      className="overflow-hidden"
    >
      <ClothesContent>
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-3 font-display text-xs uppercase tracking-[0.35em] text-clothes-cream/70">
            Browse
          </p>
          <h2
            data-testid="clothes-categories-headline"
            className="font-display text-4xl uppercase leading-none text-clothes-cream sm:text-5xl"
          >
            What we pull
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {clothesCategories.map((cat) => (
            <a
              key={cat.id}
              href={whatsappUrl(
                `Hi Kechekoucha — looking for ${cat.label.toLowerCase()} from the thrift rack. What's available?`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              data-cat-tile
              data-testid={`clothes-category-${cat.id}`}
              className="group flex min-h-[10rem] flex-col justify-end border border-clothes-cream/25 bg-clothes-plum-deep/60 p-5 transition hover:border-clothes-cream/60 hover:bg-clothes-plum-deep sm:min-h-[12rem] sm:p-6"
            >
              <p className="font-display text-2xl uppercase tracking-wide text-clothes-cream sm:text-3xl">
                {cat.label}
              </p>
              <p className="mt-1 font-vintage text-xs text-clothes-cream/70 sm:text-sm">
                {cat.hint}
              </p>
            </a>
          ))}
        </div>
      </ClothesContent>
    </ClothesSection>
  );
}
