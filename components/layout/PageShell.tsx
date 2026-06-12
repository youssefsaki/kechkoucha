import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

interface PageShellProps {
  children: ReactNode;
  className?: string;
  /** Center content in Instagram-profile-width column */
  centered?: boolean;
}

/**
 * Single owner of page-level horizontal padding.
 * Sections must NOT set their own px-* for page gutters.
 */
export function PageShell({
  children,
  className,
  centered = true,
}: PageShellProps) {
  return (
    <div
      data-testid="page-shell"
      className={cn(
        "w-full pl-[var(--spacing-page-x)] pr-[var(--spacing-page-x)]",
        centered && "mx-auto max-w-profile",
        className,
      )}
    >
      {children}
    </div>
  );
}
