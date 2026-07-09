import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

interface ClothesContentProps {
  children: ReactNode;
  className?: string;
  narrow?: boolean;
  center?: boolean;
}

/** Single owner of clothes page horizontal gutters + max-width. */
export function ClothesContent({
  children,
  className,
  narrow = false,
  center = false,
}: ClothesContentProps) {
  return (
    <div
      data-testid="clothes-content"
      className={cn(
        "mx-auto w-full px-page-x sm:px-6 lg:px-8 xl:px-12 2xl:px-16",
        narrow ? "max-w-3xl" : "max-w-clothes",
        center && "text-center",
        className,
      )}
    >
      {children}
    </div>
  );
}
