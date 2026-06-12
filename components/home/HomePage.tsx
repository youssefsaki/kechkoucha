"use client";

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
        className="min-h-dvh bg-background-primary"
      >
        <PageShell>
          <ProfileGrid />
        </PageShell>
      </main>
    </>
  );
}
