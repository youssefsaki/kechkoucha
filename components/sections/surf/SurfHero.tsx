import {
  SurfBlendBlob,
  SurfBlendDisplayText,
  SurfBlendStack,
  SurfBlendWash,
} from "@/components/sections/surf/SurfBlend";
import { SurfContent } from "@/components/sections/surf/SurfContent";
import { SurfImg } from "@/components/sections/surf/SurfImg";
import { surfImages } from "@/lib/surf-data";
import { site, telUrl, whatsappUrl } from "@/lib/site";

/** Server Component — no client JS on the LCP path */
export function SurfHero() {
  return (
    <section
      data-testid="surf-hero"
      className="relative overflow-hidden bg-surf-walnut font-vintage text-surf-cream"
    >
      <div className="relative min-h-[88dvh] sm:min-h-[100dvh]">
        <SurfBlendStack className="absolute inset-0">
          <div className="relative h-full w-full bg-surf-walnut">
            <SurfImg
              src={surfImages.hero}
              alt="Kechekoucha surf camp in Tamraght, Morocco"
              priority
              unoptimized
              sizes="100vw"
              className="opacity-60"
            />
          </div>

          {/* CSS-only overlays — no filter() on the LCP image */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-surf-vintage-yellow/25 mix-blend-multiply"
          />
          <SurfBlendWash className="hidden bg-surf-rust/20 md:block" mode="color-burn" />
          <SurfBlendBlob
            mode="soft-light"
            className="hidden -left-[10%] top-[15%] h-[55vmin] w-[55vmin] bg-surf-coral/40 md:block"
          />
          <SurfBlendBlob
            mode="screen"
            className="hidden -right-[5%] bottom-[10%] h-[45vmin] w-[45vmin] bg-surf-gold-light/30 md:block"
          />

          <SurfBlendDisplayText
            mode="soft-light"
            className="absolute left-1/2 top-[38%] z-[1] hidden -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[clamp(5rem,22vw,16rem)] text-surf-cream/40 md:block"
          >
            Surf
          </SurfBlendDisplayText>

          <div className="absolute inset-0 bg-surf-walnut/50" />
          <div className="absolute inset-0 bg-gradient-to-b from-surf-walnut/65 via-surf-walnut/40 to-surf-walnut/90" />
        </SurfBlendStack>

        <div className="relative z-10 flex min-h-[88dvh] flex-col items-center justify-center pb-16 pt-24 sm:min-h-[100dvh] sm:pb-20 sm:pt-28">
          <SurfContent center>
            <div className="rounded-sm bg-surf-walnut/80 px-4 py-6 shadow-[0_8px_40px_rgba(0,0,0,0.55)] sm:bg-surf-walnut/75 sm:px-10 sm:py-8">
              <p className="mb-3 inline-block border-2 border-surf-gold-light bg-surf-walnut px-3 py-1 font-vintage text-[10px] font-bold uppercase tracking-[0.3em] text-surf-gold-light sm:mb-4 sm:px-4 sm:py-1.5 sm:text-xs sm:tracking-[0.35em]">
                {site.location}
              </p>
              <h1
                data-testid="surf-hero-headline"
                className="kc-surf-vhs-text font-display text-[clamp(2.1rem,8vw,5.5rem)] uppercase leading-[0.9] tracking-wide text-white"
              >
                Ride the Kechekoucha Wave
              </h1>
              <p
                data-testid="surf-hero-sub"
                className="mx-auto mt-4 max-w-2xl font-vintage text-base font-medium leading-relaxed text-white sm:mt-5 sm:text-lg"
              >
                From first paddle to your best ride —{" "}
                <span className="font-manic normal-case text-xl text-surf-gold-light sm:text-2xl">
                  {site.name}
                </span>{" "}
                is your home for surfing in Morocco.
              </p>
              <div className="mt-6 flex flex-col items-stretch justify-center gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <a
                  href="#packages"
                  data-testid="surf-hero-cta-primary"
                  className="kc-surf-retro-btn bg-surf-vintage-yellow px-6 py-3.5 text-center font-display text-sm uppercase tracking-widest text-surf-walnut sm:px-8 sm:py-4"
                >
                  Explore packages
                </a>
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="surf-hero-cta-booking"
                  className="kc-surf-retro-btn border-2 border-white bg-white px-6 py-3.5 text-center font-display text-sm uppercase tracking-widest text-surf-walnut sm:px-8 sm:py-4"
                >
                  Book online
                </a>
                <a
                  href={telUrl()}
                  data-testid="surf-hero-cta-call"
                  className="border-2 border-white bg-transparent px-6 py-3.5 text-center font-display text-sm uppercase tracking-widest text-white hover:bg-white/15 sm:px-8 sm:py-4"
                >
                  Call us
                </a>
              </div>
              <a
                href={whatsappUrl(
                  `Hi ${site.name} — I'd like to book a surf package in Tamraght. My dates are: `,
                )}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="surf-hero-cta-whatsapp"
                className="mt-4 inline-block font-vintage text-sm font-bold uppercase tracking-wider text-surf-gold-light underline underline-offset-4 hover:text-white"
              >
                WhatsApp us →
              </a>
            </div>
          </SurfContent>
        </div>
      </div>
    </section>
  );
}
