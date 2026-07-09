import { cn } from "@/lib/cn";
import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";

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

export const SurfSection = forwardRef<HTMLElement, SurfSectionProps>(
  function SurfSection({ children, tone = "beige", className, ...props }, ref) {
    return (
      <section
        ref={ref}
        className={cn(
          "relative py-20 sm:py-28",
          toneClasses[tone],
          className,
        )}
        {...props}
      >
        {children}
      </section>
    );
  },
);
