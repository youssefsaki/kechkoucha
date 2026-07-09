import { cn } from "@/lib/cn";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type SurfSectionTone =
  | "beige"
  | "olive"
  | "warm"
  | "deep"
  | "gold"
  | "sage"
  | "slate";

const toneClasses: Record<SurfSectionTone, string> = {
  beige: "bg-surf-beige text-surf-ink",
  olive: "bg-surf-olive text-surf-cream",
  warm: "bg-surf-warm text-surf-ink",
  deep: "bg-surf-walnut text-surf-cream",
  gold: "bg-surf-gold text-surf-walnut",
  sage: "bg-surf-sage-tint text-surf-ink",
  slate: "bg-surf-slate text-surf-cream",
};

type SurfSectionProps = ComponentPropsWithoutRef<"section"> & {
  children: ReactNode;
  tone?: SurfSectionTone;
  className?: string;
};

export function SurfSection({
  children,
  tone = "beige",
  className,
  ...props
}: SurfSectionProps) {
  return (
    <section
      className={cn(
        "relative py-16 sm:py-24 md:py-28",
        toneClasses[tone],
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
