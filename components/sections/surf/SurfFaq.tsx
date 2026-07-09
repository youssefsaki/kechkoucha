import {
  SurfBlendDisplayText,
  SurfBlendGrid,
  SurfBlendNoise,
  SurfBlendPanel,
  SurfBlendStack,
} from "@/components/sections/surf/SurfBlend";
import { SurfContent } from "@/components/sections/surf/SurfContent";
import { site } from "@/lib/site";
import { SurfSection } from "./SurfSection";

const FAQ_ITEMS = [
  {
    q: "What packages do you offer?",
    a: "Surf Beginner, Surf Advanced, Surf Trip, Long Board Beginner, Long Board Advanced, and Surf Guide — each available in 3, 4, or 7-day options.",
  },
  {
    q: "What's included in a surf week?",
    a: "Accommodation, daily surf coaching, board & wetsuit, meals, transport to spots, airport pick-up, and camp activities. Exact inclusions vary by package.",
  },
  {
    q: "How much does it cost?",
    a: "Published starting rates: 3 days from €249, 4 days from €299, 7 days from €499. Final price depends on dates and package — contact us to confirm.",
  },
  {
    q: "How do I book?",
    a: "Book online at kechekouchasurf.com/booking, WhatsApp us, or call +212 689-519394. We confirm availability directly.",
  },
  {
    q: "Where are you based?",
    a: "Tamraght Beach, Morocco — minutes from Taghazout and Agadir airport.",
  },
];

/** Server Component — native <details> accordion, zero JS */
export function SurfFaq() {
  return (
    <SurfSection
      data-testid="surf-faq"
      tone="warm"
      className="relative overflow-hidden font-vintage"
    >
      <SurfBlendStack className="pointer-events-none absolute inset-0">
        <SurfBlendGrid mode="soft-light" className="opacity-35" />
        <SurfBlendNoise opacity={0.18} />
        <SurfBlendDisplayText
          mode="multiply"
          className="absolute right-0 top-1/3 hidden text-[clamp(4rem,14vw,9rem)] text-surf-rust/20 lg:block"
        >
          FAQ
        </SurfBlendDisplayText>
      </SurfBlendStack>

      <SurfContent className="relative z-10">
        <div className="mb-10 text-center">
          <p className="mb-3 font-vintage text-xs font-bold uppercase tracking-[0.35em] text-surf-rust">
            ✦ FAQ ✦
          </p>
          <h2
            data-testid="surf-faq-headline"
            className="font-display text-4xl uppercase text-surf-ink sm:text-5xl"
          >
            Good to know before you book
          </h2>
        </div>

        <div className="mx-auto mb-8 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
          <SurfBlendPanel
            washClassName="bg-surf-vintage-yellow/40"
            washMode="multiply"
            className="border-surf-rust p-3 text-center shadow-[3px_3px_0_#2c2416]"
          >
            <p className="font-vintage text-[10px] font-bold uppercase tracking-widest text-surf-ink">
              From
            </p>
            <p className="font-manic text-2xl text-surf-rust">€249</p>
          </SurfBlendPanel>
          <SurfBlendPanel
            washClassName="bg-surf-rust/20"
            washMode="multiply"
            className="border-surf-rust p-3 text-center shadow-[3px_3px_0_#2c2416]"
          >
            <p className="font-vintage text-[10px] font-bold uppercase tracking-widest text-surf-ink">
              Days
            </p>
            <p className="font-manic text-2xl text-surf-ink">3 · 4 · 7</p>
          </SurfBlendPanel>
          <SurfBlendPanel
            washClassName="bg-surf-olive/25"
            washMode="multiply"
            className="border-surf-rust p-3 text-center shadow-[3px_3px_0_#2c2416]"
          >
            <p className="font-vintage text-[10px] font-bold uppercase tracking-widest text-surf-ink">
              Base
            </p>
            <p className="font-manic text-lg text-surf-ink">Tamraght</p>
          </SurfBlendPanel>
          <SurfBlendPanel
            washClassName="bg-surf-coral/25"
            washMode="soft-light"
            className="border-surf-rust p-3 text-center shadow-[3px_3px_0_#2c2416]"
          >
            <p className="font-vintage text-[10px] font-bold uppercase tracking-widest text-surf-ink">
              Book
            </p>
            <p className="font-manic text-lg text-surf-rust">Direct</p>
          </SurfBlendPanel>
        </div>

        <div className="mx-auto max-w-2xl divide-y-2 divide-surf-rust/30 border-2 border-surf-rust bg-surf-beige shadow-[6px_6px_0_#2c2416]">
          {FAQ_ITEMS.map((item, i) => (
            <details
              key={item.q}
              data-faq-item
              data-testid={`surf-faq-item-${i}`}
              className="group"
              {...(i === 0 ? { open: true } : {})}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left hover:bg-surf-warm/70 [&::-webkit-details-marker]:hidden">
                <span className="font-display text-base uppercase text-surf-ink">
                  {item.q}
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-surf-vintage-yellow font-display text-sm text-surf-walnut transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="px-6 pb-5 text-sm leading-relaxed text-surf-ink">
                {item.a}
              </p>
            </details>
          ))}
        </div>
        <p className="mt-6 text-center font-vintage text-xs font-bold uppercase tracking-wider text-surf-ink">
          {site.email} · {site.phone}
        </p>
      </SurfContent>
    </SurfSection>
  );
}
