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
      <header className="pb-4 pt-2 text-center sm:pb-5">
        <h1
          data-testid="profile-name"
          className="font-headline text-xl font-bold uppercase tracking-tight text-white drop-shadow sm:text-2xl"
        >
          {site.name}
        </h1>
      </header>

      <div
        data-testid="profile-grid-tiles"
        className="grid grid-cols-3 gap-grid overflow-hidden bg-ui-gridGap shadow-[0_24px_70px_rgba(11,61,58,0.14)]"
      >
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
  );
}
