"use client";

import { useEffect, useRef } from "react";
import { ClothesContent } from "@/components/sections/clothes/ClothesContent";
import { ClothesImg } from "@/components/sections/clothes/ClothesImg";
import { clothesImages } from "@/lib/clothes-data";
import { loadGsap } from "@/hooks/use-gsap-scroll";
import { site, whatsappUrl } from "@/lib/site";

/**
 * pinned-scrub hero — full-bleed visual plane (Vans) + lifestyle grade (Hurley).
 * Brand is the hero signal; one headline, one line, one CTA group.
 */
export function ClothesHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    if (reduced || mobile || !sectionRef.current || !mediaRef.current) return;

    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    void loadGsap().then(({ gsap }) => {
      if (cancelled || !sectionRef.current || !mediaRef.current) return;
      ctx = gsap.context(() => {
        gsap.fromTo(
          mediaRef.current,
          { scale: 1.08, yPercent: 0 },
          {
            scale: 1,
            yPercent: 12,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
              pin: false,
            },
          },
        );
      }, sectionRef);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-testid="clothes-hero"
      className="relative overflow-hidden bg-clothes-plum-deep font-vintage text-clothes-cream"
    >
      <div className="relative min-h-[92dvh] sm:min-h-[100dvh]">
        <div ref={mediaRef} className="absolute inset-0 will-change-transform">
          <ClothesImg
            src={clothesImages.hero}
            alt="Kechekoucha vintage clothes — thrift finds from Tamraght"
            priority
            sizes="100vw"
            className="scale-105 opacity-80"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-clothes-plum-deep via-clothes-plum-deep/55 to-clothes-plum/30"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(255,232,199,0.12),transparent_55%)]"
          />
        </div>

        <div className="relative z-10 flex min-h-[92dvh] flex-col justify-end pb-16 pt-28 sm:min-h-[100dvh] sm:pb-24 sm:pt-32">
          <ClothesContent>
            <div className="max-w-3xl">
              <p
                data-testid="clothes-hero-brand"
                className="mb-3 font-manic text-4xl leading-none text-clothes-cream sm:mb-4 sm:text-6xl"
              >
                {site.name}
              </p>
              <h1
                data-testid="clothes-hero-headline"
                className="font-display text-[clamp(2.75rem,10vw,7rem)] uppercase leading-[0.88] tracking-wide text-clothes-cream"
              >
                One-of-a-kind
                <br />
                thrift
              </h1>
              <p
                data-testid="clothes-hero-sub"
                className="mt-5 max-w-md font-vintage text-base leading-relaxed text-clothes-cream/90 sm:mt-6 sm:text-lg"
              >
                Worn-in finds from Tamraght. Budget-friendly. Gone when claimed.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center">
                <a
                  href="#rack"
                  data-testid="clothes-hero-cta-rack"
                  className="kc-clothes-btn bg-clothes-cream px-8 py-3.5 text-center font-display text-sm uppercase tracking-[0.22em] text-clothes-plum"
                >
                  See the rack
                </a>
                <a
                  href={whatsappUrl(
                    `Hi ${site.name} — I'd like first look at the next clothes drop.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="clothes-hero-cta-inquire"
                  className="kc-clothes-btn border-clothes-cream bg-transparent px-8 py-3.5 text-center font-display text-sm uppercase tracking-[0.22em] text-clothes-cream hover:bg-clothes-cream/10"
                >
                  Inquire on WhatsApp
                </a>
              </div>
            </div>
          </ClothesContent>
        </div>
      </div>
    </section>
  );
}
