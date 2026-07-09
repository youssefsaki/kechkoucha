import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

type BlendMode =
  | "multiply"
  | "overlay"
  | "screen"
  | "soft-light"
  | "color-burn"
  | "difference"
  | "hard-light";

const blendClass: Record<BlendMode, string> = {
  multiply: "kc-surf-blend-multiply",
  overlay: "kc-surf-blend-overlay",
  screen: "kc-surf-blend-screen",
  "soft-light": "kc-surf-blend-soft-light",
  "color-burn": "kc-surf-blend-color-burn",
  difference: "kc-surf-blend-difference",
  "hard-light": "kc-surf-blend-hard-light",
};

/** Isolated stacking context for mix-blend-mode layers (Wix Studio pattern). */
export function SurfBlendStack({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative isolate overflow-hidden", className)}>
      {children}
    </div>
  );
}

/** Solid color wash that blends with layers beneath. */
export function SurfBlendWash({
  className,
  mode = "multiply",
}: {
  className?: string;
  mode?: BlendMode;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0",
        blendClass[mode],
        className,
      )}
    />
  );
}

/** Oversized display type that blends into photos/backgrounds. */
export function SurfBlendDisplayText({
  children,
  className,
  mode = "overlay",
}: {
  children: ReactNode;
  className?: string;
  mode?: BlendMode;
}) {
  return (
    <p
      aria-hidden
      className={cn(
        "pointer-events-none select-none font-display uppercase leading-none tracking-wide",
        blendClass[mode],
        className,
      )}
    >
      {children}
    </p>
  );
}

/** Circular or blob accent that blends over imagery. */
export function SurfBlendBlob({
  className,
  mode = "soft-light",
}: {
  className?: string;
  mode?: BlendMode;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full",
        blendClass[mode],
        className,
      )}
    />
  );
}

/** Fine grain / noise overlay — Blendmode “analog fatigue” texture. */
export function SurfBlendNoise({
  className,
  opacity = 0.35,
}: {
  className?: string;
  opacity?: number;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "kc-surf-blend-noise pointer-events-none absolute inset-0",
        className,
      )}
      style={{ opacity }}
    />
  );
}

/** Blueprint-style grid that blends into section backgrounds. */
export function SurfBlendGrid({
  className,
  mode = "soft-light",
}: {
  className?: string;
  mode?: BlendMode;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "kc-surf-blend-grid pointer-events-none absolute inset-0",
        blendClass[mode],
        className,
      )}
    />
  );
}

/**
 * Modular bordered panel with optional blend wash —
 * inspired by Blendmode’s bottom info modules.
 */
export function SurfBlendPanel({
  children,
  className,
  washClassName,
  washMode = "multiply",
}: {
  children: ReactNode;
  className?: string;
  washClassName?: string;
  washMode?: BlendMode;
}) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden border-2 border-surf-walnut bg-surf-beige",
        className,
      )}
    >
      {washClassName ? (
        <SurfBlendWash mode={washMode} className={washClassName} />
      ) : null}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
