import { cn } from "@/lib/cn";
import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";

export type ClothesSectionTone = "paper" | "bone" | "plum" | "chalk" | "ink";

const toneClasses: Record<ClothesSectionTone, string> = {
  paper: "bg-clothes-paper text-clothes-ink",
  bone: "bg-clothes-bone text-clothes-ink",
  plum: "bg-clothes-plum text-clothes-cream",
  chalk: "bg-clothes-chalk text-clothes-ink",
  ink: "bg-clothes-plum-deep text-clothes-cream",
};

type ClothesSectionProps = ComponentPropsWithoutRef<"section"> & {
  children: ReactNode;
  tone?: ClothesSectionTone;
  className?: string;
};

export const ClothesSection = forwardRef<HTMLElement, ClothesSectionProps>(
  function ClothesSection(
    { children, tone = "paper", className, ...props },
    ref,
  ) {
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
