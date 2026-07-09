import { SurfBelowFold } from "@/components/landing/SurfBelowFold";
import { SurfMotionBoot } from "@/components/providers/SurfMotionBoot";
import { SurfHero } from "@/components/sections/surf/SurfHero";
import { SurfNav } from "@/components/sections/surf/SurfNav";
import { SurfStatsMarquee } from "@/components/sections/surf/SurfStatsMarquee";

/**
 * Server Component shell — hero HTML + image ship without GSAP/Lenis.
 * SurfMotionBoot is a null client island that idle-loads scroll libs.
 */
export function SurfLandingPage() {
  return (
    <>
      <SurfNav />
      <main
        data-testid="surf-landing-page"
        data-theme="surf-vintage"
        className="kc-surf-vintage-grain overflow-x-hidden bg-surf-beige font-vintage text-surf-ink antialiased"
      >
        <SurfHero />
        <SurfStatsMarquee />
        <SurfBelowFold />
      </main>
      <SurfMotionBoot />
    </>
  );
}
