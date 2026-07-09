import { ClothesLandingPage } from "@/components/landing/ClothesLandingPage";
import { site } from "@/lib/site";
import { clothesImages } from "@/lib/clothes-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Clothes · ${site.name}`,
  description: `One-of-a-kind thrift and vintage finds from Tamraght with ${site.name}. Inquire direct — no cart, no restocks.`,
};

export default function ClothesPage() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href={clothesImages.hero}
        fetchPriority="high"
        type="image/svg+xml"
      />
      <ClothesLandingPage />
    </>
  );
}
