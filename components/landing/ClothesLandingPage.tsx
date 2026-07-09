import { ClothesBelowFold } from "@/components/landing/ClothesBelowFold";
import { SurfMotionBoot } from "@/components/providers/SurfMotionBoot";
import { ClothesHero } from "@/components/sections/clothes/ClothesHero";
import { ClothesMarquee } from "@/components/sections/clothes/ClothesMarquee";
import { ClothesNav } from "@/components/sections/clothes/ClothesNav";

/**
 * Server Component shell — hero ships without GSAP/Lenis.
 * SurfMotionBoot idle-loads Lenis + ScrollTrigger on desktop.
 */
export function ClothesLandingPage() {
  return (
    <>
      <ClothesNav />
      <main
        data-testid="clothes-landing-page"
        data-theme="clothes-vintage"
        className="kc-clothes-grain overflow-x-hidden bg-clothes-paper font-vintage text-clothes-ink antialiased"
      >
        <ClothesHero />
        <ClothesMarquee />
        <ClothesBelowFold />
      </main>
      <SurfMotionBoot />
    </>
  );
}
