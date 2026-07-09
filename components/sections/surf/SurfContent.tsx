import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

interface SurfContentProps {
  children: ReactNode;
  className?: string;
  /** Narrower column for text-heavy or card stacks */
  narrow?: boolean;
  /** Center-align text and inline children */
  center?: boolean;
}

/**
 * Single owner of surf page horizontal gutters + max-width centering.
 * Backgrounds stay full-bleed; content always sits in a centered column.
 */
export function SurfContent({
  children,
  className,
  narrow = false,
  center = false,
}: SurfContentProps) {
  return (
    <div
      data-testid="surf-content"
      className={cn(
        "mx-auto w-full px-page-x sm:px-6 lg:px-8 xl:px-12 2xl:px-16",
        narrow ? "max-w-3xl" : "max-w-surf",
        center && "text-center",
        className,
      )}
    >
      {children}
    </div>
  );
}
