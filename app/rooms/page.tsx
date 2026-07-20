import { RoomsLandingPage } from "@/components/landing/RoomsLandingPage";
import { site } from "@/lib/site";
import { surfImages } from "@/lib/surf-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Rooms · ${site.name}`,
  description: `Private room in the heart of Tamraght — sea views, shared kitchen, terrace, and beach access. Book direct with ${site.name}.`,
};

export default function RoomsPage() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href={surfImages.rooms.bedroom}
        fetchPriority="high"
      />
      <RoomsLandingPage />
    </>
  );
}
