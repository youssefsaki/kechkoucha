import {
  SurfBlendBlob,
  SurfBlendNoise,
  SurfBlendStack,
} from "@/components/sections/surf/SurfBlend";
import { SurfContent } from "@/components/sections/surf/SurfContent";
import { SurfImg } from "@/components/sections/surf/SurfImg";
import { RoomBookButton } from "@/components/sections/rooms/RoomBookButton";
import { surfImages, surfRoom } from "@/lib/surf-data";
import { site } from "@/lib/site";

export function RoomsHero() {
  return (
    <section
      data-testid="rooms-hero"
      className="relative overflow-hidden bg-surf-walnut font-vintage text-surf-cream"
    >
      <div className="relative min-h-[78dvh] sm:min-h-[88dvh] md:min-h-[100dvh]">
        <SurfBlendStack className="absolute inset-0">
          <div className="relative h-full w-full bg-surf-walnut">
            <SurfImg
              src={surfImages.rooms.bedroom}
              alt={surfRoom.gallery[0].alt}
              priority
              sizes="100vw"
              quality={78}
              objectPosition="center 40%"
              className="object-cover opacity-80"
            />
          </div>

          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-surf-vintage-yellow/15 mix-blend-multiply"
          />
          <SurfBlendBlob
            mode="soft-light"
            className="hidden -right-[8%] top-[10%] h-[50vmin] w-[50vmin] bg-surf-coral/25 md:block"
          />
          <SurfBlendNoise opacity={0.1} />
          <div className="absolute inset-0 bg-gradient-to-t from-surf-walnut via-surf-walnut/45 to-surf-walnut/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-surf-walnut/55 via-surf-walnut/15 to-transparent sm:via-transparent" />
        </SurfBlendStack>

        <div className="relative z-10 flex min-h-[78dvh] flex-col justify-end pb-10 pt-24 sm:min-h-[88dvh] sm:pb-16 sm:pt-28 md:min-h-[100dvh] md:pb-20 md:pt-32">
          <SurfContent>
            <p className="mb-2 font-manic text-xl text-surf-gold-light sm:mb-3 sm:text-3xl md:text-4xl">
              {site.name}
            </p>
            <h1
              data-testid="rooms-hero-headline"
              className="kc-surf-vhs-text max-w-3xl font-display text-[clamp(1.85rem,8.5vw,5.5rem)] uppercase leading-[0.92] tracking-wide text-white"
            >
              Private room in Tamraght
            </h1>
            <p className="mt-3 max-w-lg font-vintage text-sm leading-relaxed text-surf-cream sm:mt-5 sm:text-base md:text-lg">
              Top-floor stay with sea views, shared kitchen, and a terrace for
              sunsets — minutes from the beach.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:mt-9 sm:flex-row sm:items-center sm:gap-3">
              <RoomBookButton
                data-testid="rooms-hero-book"
                className="kc-surf-retro-btn w-full bg-surf-vintage-yellow px-6 py-3.5 font-display text-sm uppercase tracking-widest text-surf-walnut sm:w-auto sm:px-9 sm:py-4"
              >
                Book your room
              </RoomBookButton>
              <a
                href="#gallery"
                data-testid="rooms-hero-gallery"
                className="w-full border-2 border-surf-cream/80 bg-transparent px-6 py-3.5 text-center font-display text-sm uppercase tracking-widest text-surf-cream hover:bg-surf-cream/10 sm:w-auto sm:px-9 sm:py-4"
              >
                See the space
              </a>
            </div>
          </SurfContent>
        </div>
      </div>
    </section>
  );
}
