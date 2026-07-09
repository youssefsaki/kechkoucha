"use client";

import { GridTile } from "@/components/grid/GridTile";
import { gridPillars } from "@/lib/grid-data";
import { site } from "@/lib/site";
import { useRouter } from "next/navigation";

const pillarRoutes: Partial<Record<string, string>> = {
  Surf: "/surf",
  Clothes: "/clothes",
};

export function ProfileGrid() {
  const router = useRouter();

  return (
    <div
      data-testid="profile-grid"
      className="mx-auto w-full max-w-[min(100%,44rem,calc(100dvh_-_7rem))]"
    >
      {/* One retro unit: header ticket + grid — readable on any photo */}
      <div className="overflow-hidden border-4 border-surf-walnut bg-surf-beige shadow-[8px_8px_0_#1a140c]">
        <header className="relative isolate overflow-hidden border-b-4 border-surf-walnut bg-surf-walnut px-4 py-5 text-center sm:px-6 sm:py-6">
          <div
            aria-hidden
            className="kc-home-header-stripes pointer-events-none absolute inset-0 opacity-90"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-surf-walnut/75"
          />

          <div className="relative z-10">
            <p className="mb-2 inline-block border-2 border-surf-vintage-yellow bg-surf-vintage-yellow px-3 py-0.5 font-display text-[10px] uppercase tracking-[0.28em] text-surf-walnut sm:text-xs sm:tracking-[0.35em]">
              Tamraght · Taghazout
            </p>
            <h1
              data-testid="profile-name"
              className="kc-home-chrome-text font-display text-[clamp(2.25rem,8vw,3.75rem)] uppercase leading-[0.9] tracking-wide text-surf-cream"
            >
              {site.name}
            </h1>
            <p className="mx-auto mt-3 max-w-md border-t-2 border-surf-gold-light/40 pt-3 font-vintage text-sm font-bold text-surf-gold-light sm:text-base">
              Surf trips · vintage drops · one lifestyle brand
            </p>
          </div>
        </header>

        <div
          data-testid="profile-grid-tiles"
          className="bg-surf-walnut p-[3px]"
        >
          <div className="grid grid-cols-3 gap-[3px] bg-surf-walnut">
            {gridPillars.map((pillar) => (
              <GridTile
                key={pillar.id}
                label={pillar.label}
                testId={pillar.testId}
                labelSizeClass={pillar.labelSizeClass}
                onSelect={() => {
                  const route = pillarRoutes[pillar.label];
                  if (route) router.push(route);
                }}
              />
            ))}
          </div>
        </div>

        <footer className="flex items-center justify-between gap-2 border-t-4 border-surf-walnut bg-surf-vintage-yellow px-3 py-2 font-display text-[10px] uppercase tracking-[0.2em] text-surf-walnut sm:px-4 sm:text-xs">
          <span>Est. Tamraght</span>
          <span aria-hidden>✦</span>
          <span>Direct booking</span>
        </footer>
      </div>
    </div>
  );
}
