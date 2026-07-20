import {
  SurfBlendGrid,
  SurfBlendNoise,
  SurfBlendStack,
  SurfBlendWash,
} from "@/components/sections/surf/SurfBlend";
import { SurfContent } from "@/components/sections/surf/SurfContent";
import { SurfImg } from "@/components/sections/surf/SurfImg";
import { SurfSection } from "@/components/sections/surf/SurfSection";
import { RoomBookButton } from "@/components/sections/rooms/RoomBookButton";
import { surfImages } from "@/lib/surf-data";
import { site, telUrl } from "@/lib/site";

export function RoomsCta() {
  return (
    <SurfSection
      data-testid="rooms-book-cta"
      tone="deep"
      className="isolate overflow-hidden font-vintage"
    >
      <SurfBlendStack className="pointer-events-none absolute inset-0 z-0">
        <SurfImg
          src={surfImages.rooms.hallway}
          alt=""
          sizes="100vw"
          quality={55}
          className="opacity-25 sepia-[0.35]"
        />
        <SurfBlendWash className="bg-surf-walnut/80" mode="multiply" />
        <SurfBlendWash className="bg-surf-rust/20" mode="screen" />
        <SurfBlendGrid mode="soft-light" className="opacity-20" />
        <SurfBlendNoise opacity={0.22} />
        <div className="kc-surf-sunburst absolute inset-0 opacity-20" />
      </SurfBlendStack>

      <p
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[clamp(5rem,22vw,14rem)] uppercase leading-none tracking-wide text-surf-cream opacity-[0.06]"
      >
        Book
      </p>

      <SurfContent center narrow className="relative z-10">
        <p className="mb-3 font-vintage text-xs font-bold uppercase tracking-[0.35em] text-surf-gold-light">
          Direct booking
        </p>
        <h2 className="kc-surf-vhs-text font-display text-[clamp(2rem,7vw,4rem)] uppercase leading-none text-surf-cream">
          Ready to stay?
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-surf-cream sm:mt-5 sm:text-base">
          Tell us your dates — we confirm the private room directly. No OTA,
          no middleman.
        </p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:items-center sm:gap-3">
          <RoomBookButton
            data-testid="rooms-bottom-book"
            className="kc-surf-retro-btn bg-surf-vintage-yellow px-8 py-4 font-display text-sm uppercase tracking-widest text-surf-walnut"
          >
            Book your room
          </RoomBookButton>
          <a
            href={telUrl()}
            data-testid="rooms-bottom-call"
            className="border-2 border-surf-gold-light bg-transparent px-8 py-4 text-center font-display text-sm uppercase tracking-widest text-surf-gold-light hover:bg-surf-gold-light/10"
          >
            {site.phone}
          </a>
        </div>
      </SurfContent>
    </SurfSection>
  );
}
