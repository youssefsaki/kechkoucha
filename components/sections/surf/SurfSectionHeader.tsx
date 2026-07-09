import { cn } from "@/lib/cn";
import type { ReactNode } from "react";
import type { SurfSectionTone } from "./SurfSection";

type SurfSectionHeaderProps = {
  label: string;
  title: ReactNode;
  description?: string;
  className?: string;
  tone?: SurfSectionTone;
  /** Match book CTA / hero VHS display treatment */
  vhs?: boolean;
};

const headerTone: Record<
  SurfSectionTone,
  { label: string; title: string; desc: string }
> = {
  beige: {
    label: "text-surf-rust",
    title: "text-surf-ink font-display",
    desc: "text-surf-ink font-vintage",
  },
  olive: {
    label: "text-surf-gold-light",
    title: "text-surf-cream font-display",
    desc: "text-surf-cream font-vintage",
  },
  warm: {
    label: "text-surf-rust",
    title: "text-surf-ink font-display",
    desc: "text-surf-ink font-vintage",
  },
  deep: {
    label: "text-surf-gold-light",
    title: "text-surf-cream font-display",
    desc: "text-surf-cream font-vintage",
  },
  gold: {
    label: "text-surf-walnut",
    title: "text-surf-walnut font-display",
    desc: "text-surf-walnut font-vintage",
  },
  sage: {
    label: "text-surf-rust",
    title: "text-surf-ink font-display",
    desc: "text-surf-ink font-vintage",
  },
  slate: {
    label: "text-surf-gold-light",
    title: "text-surf-cream font-display",
    desc: "text-surf-cream font-vintage",
  },
};

export function SurfSectionHeader({
  label,
  title,
  description,
  className,
  tone = "beige",
  vhs = false,
}: SurfSectionHeaderProps) {
  const colors = headerTone[tone];

  return (
    <div className={cn("mx-auto mb-10 max-w-2xl text-center sm:mb-12", className)}>
      <p
        className={cn(
          "mb-3 font-vintage text-xs font-bold uppercase tracking-[0.35em]",
          colors.label,
        )}
      >
        ✦ {label} ✦
      </p>
      <h2
        className={cn(
          "uppercase leading-none tracking-wide",
          vhs
            ? "kc-surf-vhs-text text-[clamp(1.75rem,6vw,3.75rem)]"
            : "text-3xl sm:text-5xl md:text-6xl",
          colors.title,
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-sm leading-relaxed sm:text-lg",
            colors.desc,
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
