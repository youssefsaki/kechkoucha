import { SurfAbout } from "@/components/sections/surf/SurfAbout";
import { SurfActivities } from "@/components/sections/surf/SurfActivities";
import { SurfBookCta } from "@/components/sections/surf/SurfBookCta";
import { SurfCamp } from "@/components/sections/surf/SurfCamp";
import { SurfFaq } from "@/components/sections/surf/SurfFaq";
import { SurfHero } from "@/components/sections/surf/SurfHero";
import { SurfNav } from "@/components/sections/surf/SurfNav";
import { SurfPackages } from "@/components/sections/surf/SurfPackages";
import { SurfRooms } from "@/components/sections/surf/SurfRooms";
import { SurfSpots } from "@/components/sections/surf/SurfSpots";
import { SurfStatsMarquee } from "@/components/sections/surf/SurfStatsMarquee";

/**
 * Fully server-rendered surf page — no GSAP/Lenis/client hydration
 * on the critical path. Biggest TBT win for Lighthouse mobile.
 */
export function SurfLandingPage() {
  return (
    <div data-theme="surf-vintage" className="min-h-dvh">
      <SurfNav />
      <main
        data-testid="surf-landing-page"
        className="kc-surf-vintage-grain overflow-x-hidden bg-surf-beige font-vintage text-surf-ink antialiased"
      >
        <SurfHero />
        <SurfStatsMarquee />
        <SurfPackages />
        <SurfAbout />
        <SurfCamp />
        <SurfActivities />
        <SurfSpots />
        <SurfRooms />
        <SurfFaq />
        <SurfBookCta />
      </main>
    </div>
  );
}
