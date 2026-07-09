import {
  SurfBlendNoise,
  SurfBlendWash,
} from "@/components/sections/surf/SurfBlend";
import { surfStats } from "@/lib/surf-data";

export function SurfStatsMarquee() {
  const items = [...surfStats, ...surfStats];

  return (
    <section
      data-testid="surf-stats-marquee"
      className="relative isolate overflow-hidden border-y-4 border-surf-walnut py-4"
    >
      <SurfBlendWash className="bg-surf-vintage-yellow" mode="multiply" />
      <SurfBlendWash className="bg-surf-rust/40" mode="soft-light" />
      <SurfBlendNoise opacity={0.3} />
      <div className="kc-surf-stripes absolute inset-0 opacity-90" />

      <div className="kc-surf-marquee-track relative z-10 flex w-max items-center gap-10 whitespace-nowrap bg-surf-walnut/85 px-6 py-2 font-vintage">
        {items.map((label, i) => (
          <div key={`${label}-${i}`} className="flex items-center gap-10">
            <span className="font-manic text-xl uppercase text-surf-cream sm:text-2xl">
              {label}
            </span>
            <span className="text-surf-coral">✦</span>
          </div>
        ))}
      </div>
    </section>
  );
}
