"use client";

import dynamic from "next/dynamic";

const sectionFallback = () => (
  <div className="min-h-[32vh] sm:min-h-[40vh]" aria-hidden />
);

const ClothesDrop = dynamic(
  () =>
    import("@/components/sections/clothes/ClothesDrop").then((m) => m.ClothesDrop),
  { ssr: true, loading: sectionFallback },
);
const ClothesRack = dynamic(
  () =>
    import("@/components/sections/clothes/ClothesRack").then((m) => m.ClothesRack),
  { ssr: true, loading: sectionFallback },
);
const ClothesCategories = dynamic(
  () =>
    import("@/components/sections/clothes/ClothesCategories").then(
      (m) => m.ClothesCategories,
    ),
  { ssr: true, loading: sectionFallback },
);
const ClothesFaq = dynamic(
  () =>
    import("@/components/sections/clothes/ClothesFaq").then((m) => m.ClothesFaq),
  { ssr: true, loading: sectionFallback },
);
const ClothesInquireCta = dynamic(
  () =>
    import("@/components/sections/clothes/ClothesInquireCta").then(
      (m) => m.ClothesInquireCta,
    ),
  { ssr: true, loading: sectionFallback },
);

/** Below-fold sections — code-split after hero LCP */
export function ClothesBelowFold() {
  return (
    <>
      <ClothesDrop />
      <ClothesRack />
      <ClothesCategories />
      <ClothesFaq />
      <ClothesInquireCta />
    </>
  );
}
