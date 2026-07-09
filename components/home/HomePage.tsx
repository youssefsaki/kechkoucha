"use client";

import Image from "next/image";
import { DoorIntro } from "@/components/intro/DoorIntro";
import { ProfileGrid } from "@/components/grid/ProfileGrid";
import { PageShell } from "@/components/layout/PageShell";
import { useCallback, useState } from "react";

export function HomePage() {
  const [introComplete, setIntroComplete] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  return (
    <>
      {!introComplete && <DoorIntro onComplete={handleIntroComplete} />}

      <main
        data-testid="home-page"
        data-theme="home-vintage"
        className="kc-home-vintage-grain relative flex min-h-dvh items-center overflow-hidden bg-surf-walnut font-vintage text-surf-cream antialiased"
      >
        <div
          data-testid="home-page-photo-bg"
          className="pointer-events-none absolute inset-0 z-0"
          aria-hidden="true"
        >
          <Image
            src="/images/home/background.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover sepia-[0.4] saturate-[0.8] contrast-[1.08] brightness-[0.85]"
          />
          <div className="absolute inset-0 bg-surf-vintage-yellow/35 mix-blend-multiply" />
          <div className="absolute inset-0 bg-surf-rust/30 mix-blend-soft-light" />
          {/* Darker vignette so the card pops */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(26,20,12,0.35)_55%,rgba(26,20,12,0.75)_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-surf-walnut/50 via-transparent to-surf-walnut/70" />
          <div className="kc-surf-scanlines absolute inset-0 opacity-[0.12]" />
        </div>

        {/* Soft 90s sunburst behind the card */}
        <div
          aria-hidden
          className="kc-home-sunburst pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[min(120vw,56rem)] w-[min(120vw,56rem)] -translate-x-1/2 -translate-y-1/2 opacity-40"
        />

        <PageShell
          centered={false}
          className="relative z-10 flex min-h-dvh items-center py-5 sm:py-8"
        >
          <ProfileGrid />
        </PageShell>
      </main>
    </>
  );
}
