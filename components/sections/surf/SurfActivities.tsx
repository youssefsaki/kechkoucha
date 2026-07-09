"use client";

import {
  SurfBlendStack,
  SurfBlendWash,
} from "@/components/sections/surf/SurfBlend";
import { SurfContent } from "@/components/sections/surf/SurfContent";
import { SurfSectionHeader } from "@/components/sections/surf/SurfSectionHeader";
import { SurfImg } from "@/components/sections/surf/SurfImg";
import { useSurfReveal } from "@/hooks/use-surf-motion";
import { surfActivities } from "@/lib/surf-data";
import { site, whatsappUrl } from "@/lib/site";
import { useRef, useState } from "react";
import { SurfSection } from "./SurfSection";

const INITIAL = 6;

export function SurfActivities() {
  const sectionRef = useRef<HTMLElement>(null);
  const [showAll, setShowAll] = useState(false);
  useSurfReveal(sectionRef, "[data-activity-card]", { stagger: 0.05 });

  const visible = showAll ? surfActivities : surfActivities.slice(0, INITIAL);

  return (
    <SurfSection
      id="activities"
      ref={sectionRef}
      data-testid="surf-activities"
      tone="olive"
      className="kc-surf-section-texture isolate overflow-hidden font-vintage"
    >
      <p
        aria-hidden
        className="pointer-events-none absolute -right-4 top-20 z-0 hidden select-none font-display text-[clamp(4rem,16vw,11rem)] uppercase leading-none tracking-wide text-surf-cream opacity-[0.07] md:block"
      >
        Explore
      </p>
      <SurfContent className="relative z-10">
        <SurfSectionHeader
          tone="olive"
          label="Our services"
          title="Activities"
          description="Surf, explore, and experience the Moroccan lifestyle beyond the lineup."
        />
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {visible.map((activity, i) => (
            <article
              key={activity.name}
              data-activity-card
              data-testid={`surf-activity-${activity.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              className="group overflow-hidden border-2 border-surf-beige/35 bg-surf-walnut/30 transition-transform hover:-translate-y-1"
            >
              <SurfBlendStack className="relative aspect-[16/10]">
                <SurfImg
                  src={activity.image}
                  alt={activity.name}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                  quality={60}
                  className="sepia-[0.3] saturate-[0.85] transition-transform duration-300 group-hover:scale-105"
                />
                <SurfBlendWash
                  mode={i % 3 === 0 ? "multiply" : "soft-light"}
                  className={
                    i % 3 === 0
                      ? "bg-surf-vintage-yellow/30"
                      : "bg-surf-coral/25"
                  }
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surf-walnut/85 to-transparent" />
              </SurfBlendStack>
              <div className="p-3.5 sm:p-4">
                <h3 className="font-manic text-base text-surf-gold-light sm:text-lg">
                  {activity.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-surf-cream">
                  {activity.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-center gap-3 sm:mt-10">
          {!showAll && surfActivities.length > INITIAL ? (
            <button
              type="button"
              data-testid="surf-activities-show-all"
              onClick={() => setShowAll(true)}
              className="border-2 border-surf-beige/50 px-6 py-2.5 font-display text-xs uppercase tracking-widest text-surf-cream hover:bg-surf-beige/10"
            >
              Show all {surfActivities.length} activities
            </button>
          ) : null}
          <a
            href={whatsappUrl(
              `Hi ${site.name} — I'd like to book an activity in Tamraght: `,
            )}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="surf-activities-book"
            className="kc-surf-retro-btn inline-flex bg-surf-vintage-yellow px-8 py-3.5 font-display text-sm uppercase tracking-widest text-surf-walnut"
          >
            Book an activity
          </a>
        </div>
      </SurfContent>
    </SurfSection>
  );
}
