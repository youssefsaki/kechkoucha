import { SurfLandingPage } from "@/components/landing/SurfLandingPage";
import { site } from "@/lib/site";
import { surfImages } from "@/lib/surf-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Surf · ${site.name}`,
  description: `Try surfing in Tamraght & Taghazout with ${site.name}. Beginner-friendly coaching, gear included, direct booking.`,
};

export default function SurfPage() {
  return (
    <>
      {/* Direct static WebP — no /_next/image hop on LCP */}
      <link
        rel="preload"
        as="image"
        href={surfImages.hero}
        fetchPriority="high"
        type="image/webp"
      />
      <SurfLandingPage />
    </>
  );
}
