"use client";

import {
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
import {
  packageBookUrl,
  packagePricing,
  surfPackages,
} from "@/lib/surf-data";
import { site } from "@/lib/site";
import { useRef } from "react";
import { SurfSection } from "./SurfSection";

export function SurfPackages() {
  const sectionRef = useRef<HTMLElement>(null);
  useSurfReveal(sectionRef, "[data-package-card]", { stagger: 0.08 });

  return (
    <SurfSection
      id="packages"
      ref={sectionRef}
      data-testid="surf-packages"
      tone="warm"
      className="kc-surf-section-texture relative overflow-hidden font-vintage"
    >
      <SurfBlendStack className="pointer-events-none absolute inset-0">
        <SurfBlendGrid mode="soft-light" className="opacity-40" />
        <SurfBlendNoise opacity={0.2} />
        <SurfBlendDisplayText
          mode="multiply"
          className="absolute -right-4 top-20 hidden text-[clamp(5rem,16vw,12rem)] text-surf-rust/25 lg:block"
        >
          Pack
        </SurfBlendDisplayText>
      </SurfBlendStack>

      <SurfContent className="relative z-10">
        <SurfSectionHeader
          tone="warm"
          label="Our packages"
          title="Choose your wave"
          description="Find the experience that fits your vibe — from first waves to full retreats. All packages available in 3, 4, or 7-day options."
        />

        <div className="mx-auto mb-10 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
          {packagePricing.map((tier, i) => (
            <div
              key={tier.days}
              data-testid={`surf-pricing-${tier.days}d`}
              className="relative isolate overflow-hidden border-2 border-surf-rust bg-surf-beige p-4 text-center shadow-[4px_4px_0_#2c2416]"
            >
              <SurfBlendWash
                mode={i === 1 ? "soft-light" : "multiply"}
                className={
                  i === 1
                    ? "bg-surf-vintage-yellow/50"
                    : "bg-surf-rust/15"
                }
              />
              <div className="relative z-10">
                <p className="font-manic text-3xl text-surf-rust sm:text-4xl">
                  {tier.days} days
                </p>
                <p className="mt-1 font-display text-2xl text-surf-ink">
                  From {tier.from}
                </p>
                <p className="mt-2 text-sm text-surf-ink">{tier.note}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {surfPackages.map((pkg, i) => (
            <article
              key={pkg.id}
              data-package-card
              data-testid={`surf-package-${pkg.id}`}
              className="kc-surf-retro-card flex flex-col overflow-hidden border-surf-rust bg-surf-beige"
            >
              <SurfBlendStack className="relative aspect-[4/3]">
                <SurfImg
                  src={pkg.image}
                  alt={`${pkg.name} — ${pkg.subtitle}`}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 360px"
                  quality={68}
                  className="sepia-[0.25] saturate-[0.9]"
                />
                <SurfBlendWash
                  mode={i % 2 === 0 ? "multiply" : "color-burn"}
                  className={
                    i % 2 === 0
                      ? "bg-surf-vintage-yellow/35"
                      : "bg-surf-rust/30"
                  }
                />
                <SurfBlendWash
                  mode="soft-light"
                  className="bg-surf-coral/20"
                />
                <SurfBlendDisplayText
                  mode="overlay"
                  className="absolute left-1/2 top-[42%] z-[1] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[clamp(2rem,8vw,3.5rem)] text-surf-beige/70"
                >
                  {pkg.tag}
                </SurfBlendDisplayText>
                <div className="absolute inset-0 bg-gradient-to-t from-surf-walnut/95 via-surf-walnut/25 to-transparent" />
                <span className="absolute left-4 top-4 z-10 border-2 border-surf-walnut bg-surf-vintage-yellow px-3 py-1 font-display text-xs uppercase text-surf-walnut">
                  {pkg.tag}
                </span>
                <div className="absolute bottom-4 left-4 right-4 z-10">
                  <p className="font-manic text-xl text-surf-cream">
                    {pkg.subtitle}
                  </p>
                  <p className="text-xs text-surf-cream">{pkg.tagline}</p>
                </div>
              </SurfBlendStack>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-display text-xl uppercase text-surf-ink">
                  {pkg.name}
                </h3>
                <ul className="mt-3 flex-1 space-y-1.5 text-sm text-surf-ink">
                  {pkg.highlights.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-surf-rust">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-col gap-2">
                  <a
                    href={packageBookUrl(pkg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`surf-package-book-${pkg.id}`}
                    className="kc-surf-retro-btn bg-surf-walnut px-5 py-3 text-center font-display text-xs uppercase tracking-widest text-surf-gold-light"
                  >
                    Book via WhatsApp
                  </a>
                  <a
                    href={site.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`surf-package-online-${pkg.id}`}
                    className="border-2 border-surf-rust bg-surf-warm px-5 py-3 text-center font-display text-xs uppercase tracking-widest text-surf-ink hover:bg-surf-gold-light/25"
                  >
                    Book online
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </SurfContent>
    </SurfSection>
  );
}
