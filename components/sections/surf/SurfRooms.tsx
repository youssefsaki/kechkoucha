import Link from "next/link";
import {
  SurfBlendBlob,
  SurfBlendNoise,
  SurfBlendStack,
  SurfBlendWash,
} from "@/components/sections/surf/SurfBlend";
import { SurfContent } from "@/components/sections/surf/SurfContent";
import { SurfImg } from "@/components/sections/surf/SurfImg";
import { RoomBookButton } from "@/components/sections/rooms/RoomBookButton";
import { surfImages } from "@/lib/surf-data";
import { SurfSection } from "./SurfSection";

export function SurfRooms() {
  return (
    <SurfSection
      id="rooms"
      data-testid="surf-rooms"
      tone="sage"
      className="overflow-hidden font-vintage"
    >
      <p
        aria-hidden
        className="pointer-events-none absolute -left-2 top-12 z-0 hidden select-none font-display text-[clamp(5rem,18vw,11rem)] uppercase leading-none tracking-wide text-surf-olive/[0.1] md:block"
      >
        Stay
      </p>

      <SurfContent className="relative z-10">
        <div
          data-rooms-content
          className="mx-auto grid max-w-5xl grid-cols-1 items-stretch overflow-hidden border-2 border-surf-rust bg-surf-beige shadow-[6px_6px_0_#2c2416] md:grid-cols-2"
        >
          <div className="relative min-h-[240px] aspect-[4/3] md:aspect-auto md:min-h-full">
            <SurfBlendStack className="absolute inset-0">
              <SurfImg
                src={surfImages.rooms.bedroom}
                alt="Private twin bedroom in Tamraght with sea-facing window"
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={68}
                className="sepia-[0.35] saturate-[0.85] contrast-[1.05]"
              />
              <SurfBlendWash className="bg-surf-olive/40" mode="multiply" />
              <SurfBlendWash
                className="bg-surf-vintage-yellow/25"
                mode="soft-light"
              />
              <SurfBlendBlob
                mode="screen"
                className="-right-[20%] -top-[15%] h-[50%] w-[50%] bg-surf-coral/35"
              />
              <SurfBlendNoise opacity={0.18} />
              <div className="absolute inset-0 bg-gradient-to-t from-surf-walnut/40 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-surf-beige/15" />
            </SurfBlendStack>
          </div>

          <div className="relative isolate p-6 sm:p-8">
            <SurfBlendWash className="bg-surf-warm/60" mode="multiply" />
            <div className="relative z-10">
              <p className="mb-3 font-vintage text-xs font-bold uppercase tracking-[0.35em] text-surf-rust">
                Our rooms
              </p>
              <h2 className="font-display text-3xl uppercase text-surf-ink sm:text-4xl">
                Stay in the heart of Tamraght
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-surf-ink sm:text-base">
                Comfort, sea views, and Moroccan charm — just minutes from the
                beach. Cozy private rooms with shared spaces, a large terrace,
                and stunning ocean views.
              </p>
              <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                <RoomBookButton
                  data-testid="surf-rooms-book"
                  className="kc-surf-retro-btn bg-surf-walnut px-7 py-3.5 font-display text-sm uppercase tracking-widest text-surf-gold-light"
                >
                  Book your room
                </RoomBookButton>
                <Link
                  href="/rooms"
                  data-testid="surf-rooms-explore"
                  className="inline-flex items-center justify-center border-2 border-surf-rust bg-surf-vintage-yellow px-7 py-3.5 font-display text-sm uppercase tracking-widest text-surf-walnut hover:bg-surf-gold-light/40"
                >
                  Explore rooms
                </Link>
              </div>
            </div>
          </div>
        </div>
      </SurfContent>
    </SurfSection>
  );
}
