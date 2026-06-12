"use client";

import { GridTile } from "@/components/grid/GridTile";
import { ProfileTabsStub } from "@/components/grid/ProfileTabsStub";
import { StoryHighlightsStub } from "@/components/grid/StoryHighlightsStub";
import { gridPillars, placeholderTints } from "@/lib/grid-data";
import { site } from "@/lib/site";

export function ProfileGrid() {
  return (
    <div data-testid="profile-grid" className="pb-8">
      <header className="py-6 text-center">
        <h1
          data-testid="profile-name"
          className="font-headline text-xl font-bold uppercase tracking-tight text-text-primary"
        >
          {site.name}
        </h1>
        <p
          data-testid="profile-tagline"
          className="mt-1 text-xs text-text-secondary/70"
        >
          {site.tagline}
        </p>
      </header>

      <StoryHighlightsStub />
      <ProfileTabsStub />

      <div
        data-testid="profile-grid-tiles"
        className="mt-1 grid grid-cols-3 gap-grid bg-ui-gridGap"
      >
        {gridPillars.map((pillar, index) => (
          <GridTile
            key={pillar.id}
            label={pillar.label}
            variant={pillar.variant}
            tintClass={placeholderTints[index]}
            testId={pillar.testId}
            onSelect={() => {
              /* Phase 2: navigate to pillar section */
            }}
          />
        ))}
      </div>
    </div>
  );
}
