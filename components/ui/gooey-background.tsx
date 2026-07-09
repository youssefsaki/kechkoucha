"use client";

import { useEffect, useState, type RefObject } from "react";
import { useScreenSize } from "@/hooks/use-screen-size";
import { GooeyFilter } from "@/components/ui/gooey-filter";
import { PixelTrail } from "@/components/ui/pixel-trail";

const FILTER_ID = "gooey-page-pixel-trail";

interface GooeyBackgroundProps {
  /** Element that receives mouse movement (e.g. the page main wrapper). */
  trackRef: RefObject<HTMLElement | null>;
}

export function GooeyBackground({ trackRef }: GooeyBackgroundProps) {
  const screenSize = useScreenSize();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setEnabled(!reducedMotion);
  }, []);

  if (!enabled) return null;

  return (
    <div
      data-testid="gooey-background"
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    >
      <GooeyFilter id={FILTER_ID} strength={5} />
      <div
        className="absolute inset-0"
        style={{ filter: `url(#${FILTER_ID})` }}
      >
        <PixelTrail
          trackRef={trackRef}
          pixelSize={screenSize.lessThan("md") ? 24 : 32}
          fadeDuration={0}
          delay={500}
          pixelClassName="bg-brand-yellow"
        />
      </div>
    </div>
  );
}
