"use client";

import { ClothesContent } from "@/components/sections/clothes/ClothesContent";
import { ClothesImg } from "@/components/sections/clothes/ClothesImg";
import { ClothesSection } from "@/components/sections/clothes/ClothesSection";
import { useSurfReveal } from "@/hooks/use-surf-motion";
import { loadGsap } from "@/hooks/use-gsap-scroll";
import {
  clothesPieces,
  pieceInquireUrl,
  type ClothesPiece,
} from "@/lib/clothes-data";
import { cn } from "@/lib/cn";
import { useEffect, useRef } from "react";

function PieceCard({ piece, index }: { piece: ClothesPiece; index: number }) {
  return (
    <article
      data-rack-item
      data-testid={`clothes-rack-piece-${piece.id}`}
      className={cn(
        "group relative break-inside-avoid mb-4 sm:mb-5",
        piece.tall ? "min-h-[22rem] sm:min-h-[28rem]" : "min-h-[16rem] sm:min-h-[20rem]",
      )}
      style={{ ["--parallax" as string]: `${(index % 3) * 12 - 12}px` }}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden bg-clothes-plum",
          piece.tall ? "aspect-[3/4]" : "aspect-[4/5]",
        )}
      >
        <ClothesImg
          src={piece.image}
          alt=""
          sizes="(max-width: 768px) 50vw, 33vw"
          className="transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-clothes-plum-deep/80 via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <h3 className="font-display text-xl uppercase tracking-wide text-clothes-cream sm:text-2xl">
            {piece.name}
          </h3>
          <p className="mt-1 font-vintage text-xs leading-relaxed text-clothes-cream/80 sm:text-sm">
            {piece.note}
          </p>
          <a
            href={pieceInquireUrl(piece.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            data-testid={`clothes-rack-inquire-${piece.id}`}
            className="mt-3 inline-block font-display text-xs uppercase tracking-[0.2em] text-clothes-cream underline underline-offset-4 hover:text-white"
          >
            Inquire →
          </a>
        </div>
      </div>
    </article>
  );
}

/** masonry-parallax — the rack of one-off pieces */
export function ClothesRack() {
  const sectionRef = useRef<HTMLElement>(null);
  useSurfReveal(sectionRef, "[data-rack-item]", { stagger: 0.06, y: 36 });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    if (reduced || mobile || !sectionRef.current) return;

    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    void loadGsap().then(({ gsap }) => {
      if (cancelled || !sectionRef.current) return;
      ctx = gsap.context(() => {
        sectionRef.current!.querySelectorAll<HTMLElement>("[data-rack-item]").forEach((el, i) => {
          const y = ((i % 3) - 1) * 40;
          gsap.to(el, {
            y,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      }, sectionRef);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <ClothesSection
      id="rack"
      ref={sectionRef}
      data-testid="clothes-rack"
      tone="bone"
      className="overflow-hidden"
    >
      <ClothesContent>
        <div className="mb-10 max-w-2xl sm:mb-14">
          <p className="mb-3 font-display text-xs uppercase tracking-[0.35em] text-clothes-rose">
            The rack
          </p>
          <h2
            data-testid="clothes-rack-headline"
            className="font-display text-4xl uppercase leading-none text-clothes-ink sm:text-5xl"
          >
            Current finds
          </h2>
          <p className="mt-4 max-w-lg font-vintage text-sm leading-relaxed text-clothes-ink/80 sm:text-base">
            Placeholder visuals until real piece photos are confirmed. Every
            item is one-of-a-kind — inquire for photos, fit, and price.
          </p>
        </div>

        <div className="columns-2 gap-4 sm:columns-3 sm:gap-5">
          {clothesPieces.map((piece, i) => (
            <PieceCard key={piece.id} piece={piece} index={i} />
          ))}
        </div>
      </ClothesContent>
    </ClothesSection>
  );
}
