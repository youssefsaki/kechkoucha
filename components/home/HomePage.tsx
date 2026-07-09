"use client";

import Image from "next/image";
import { DoorIntro } from "@/components/intro/DoorIntro";
import { ProfileGrid } from "@/components/grid/ProfileGrid";
import { PageShell } from "@/components/layout/PageShell";
import { Waves } from "@/components/ui/wave-background";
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
        className="relative flex min-h-dvh items-center bg-background-primary"
      >
        <div
          data-testid="home-page-photo-bg"
          className="pointer-events-none absolute inset-0 z-0"
          aria-hidden="true"
        >
          <Image
            src="/ocean-sunset-bg.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <Waves
          className="z-[1]"
          colorMode="spectrum"
          backgroundColor="transparent"
          pointerSize={0}
        />

        <PageShell
          centered={false}
          className="relative z-10 flex min-h-dvh items-center py-4 sm:py-6"
        >
          <ProfileGrid />
        </PageShell>
      </main>
    </>
  );
}
