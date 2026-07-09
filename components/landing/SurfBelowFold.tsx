"use client";

import dynamic from "next/dynamic";

const sectionFallback = () => (
  <div className="min-h-[32vh] sm:min-h-[40vh]" aria-hidden />
);

const SurfPackages = dynamic(
  () =>
    import("@/components/sections/surf/SurfPackages").then((m) => m.SurfPackages),
  { ssr: true, loading: sectionFallback },
);
const SurfAbout = dynamic(
  () => import("@/components/sections/surf/SurfAbout").then((m) => m.SurfAbout),
  { ssr: true, loading: sectionFallback },
);
const SurfCamp = dynamic(
  () => import("@/components/sections/surf/SurfCamp").then((m) => m.SurfCamp),
  { ssr: true, loading: sectionFallback },
);
const SurfActivities = dynamic(
  () =>
    import("@/components/sections/surf/SurfActivities").then(
      (m) => m.SurfActivities,
    ),
  { ssr: true, loading: sectionFallback },
);
const SurfSpots = dynamic(
  () => import("@/components/sections/surf/SurfSpots").then((m) => m.SurfSpots),
  { ssr: true, loading: sectionFallback },
);
const SurfRooms = dynamic(
  () => import("@/components/sections/surf/SurfRooms").then((m) => m.SurfRooms),
  { ssr: true, loading: sectionFallback },
);
const SurfFaq = dynamic(
  () => import("@/components/sections/surf/SurfFaq").then((m) => m.SurfFaq),
  { ssr: true, loading: sectionFallback },
);
const SurfBookCta = dynamic(
  () =>
    import("@/components/sections/surf/SurfBookCta").then((m) => m.SurfBookCta),
  { ssr: true, loading: sectionFallback },
);

/** Below-fold sections — code-split, after hero LCP */
export function SurfBelowFold() {
  return (
    <>
      <SurfPackages />
      <SurfAbout />
      <SurfCamp />
      <SurfActivities />
      <SurfSpots />
      <SurfRooms />
      <SurfFaq />
      <SurfBookCta />
    </>
  );
}
