import { clothesMarquee } from "@/lib/clothes-data";

export function ClothesMarquee() {
  const items = [...clothesMarquee, ...clothesMarquee];

  return (
    <section
      data-testid="clothes-marquee"
      className="relative isolate overflow-hidden border-y border-clothes-ink/10 bg-clothes-cream py-3.5"
    >
      <div className="kc-clothes-marquee-track relative z-10 flex w-max items-center gap-10 whitespace-nowrap px-6">
        {items.map((label, i) => (
          <div key={`${label}-${i}`} className="flex items-center gap-10">
            <span className="font-display text-sm uppercase tracking-[0.25em] text-clothes-plum sm:text-base">
              {label}
            </span>
            <span className="text-clothes-rose" aria-hidden>
              ·
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
