"use client";

import Image from "next/image";
import { useScreenSize } from "@/hooks/use-screen-size";
import { PixelTrail } from "@/components/ui/pixel-trail";
import { GooeyFilter } from "@/components/ui/gooey-filter";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1920&q=80";

function GooeyDemo() {
  const screenSize = useScreenSize();

  return (
    <div
      data-testid="gooey-demo"
      className="relative w-full h-full min-h-[600px] flex flex-col items-center justify-center gap-8 bg-brand-teal text-center text-pretty"
    >
      <Image
        src={HERO_IMAGE}
        alt="Surfers on the Atlantic coast near Tamraght, Morocco"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-70"
      />

      <GooeyFilter id="gooey-filter-pixel-trail" strength={5} />

      <div
        className="absolute inset-0 z-0"
        style={{ filter: "url(#gooey-filter-pixel-trail)" }}
      >
        <PixelTrail
          pixelSize={screenSize.lessThan("md") ? 24 : 32}
          fadeDuration={0}
          delay={500}
          pixelClassName="bg-brand-yellow"
        />
      </div>

      <p className="text-text-onPhoto text-4xl sm:text-6xl lg:text-7xl z-10 font-headline w-11/12 sm:w-2/3 font-bold uppercase tracking-tight">
        Surf trips &amp; vintage drops from Tamraght
      </p>
    </div>
  );
}

export { GooeyDemo };
