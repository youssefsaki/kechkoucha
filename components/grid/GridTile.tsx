"use client";

import { cn } from "@/lib/cn";

type DoodleKind =
  | "board"
  | "wave"
  | "sun"
  | "star"
  | "starfish"
  | "flower"
  | "swirl"
  | "coral"
  | "shell"
  | "fish"
  | "wiggle"
  | "drops"
  | "spiral"
  | "hanger"
  | "shirt"
  | "pants"
  | "sunglasses"
  | "tag"
  | "basket"
  | "tent"
  | "map"
  | "pin"
  | "backpack"
  | "van"
  | "ball"
  | "dumbbell"
  | "bolt"
  | "note"
  | "guitar"
  | "headphones"
  | "record"
  | "palm"
  | "spark"
  | "dash";

interface DoodlePlacement {
  kind: DoodleKind;
  className: string;
}

interface TileTheme {
  bgClass: string;
  doodleColorClass: string;
  textClass: string;
  hero?: DoodlePlacement;
  doodles: DoodlePlacement[];
}

const tileThemes: Record<string, TileTheme> = {
  Surf: {
    bgClass: "bg-surf-walnut",
    doodleColorClass: "text-surf-cream",
    textClass: "text-surf-cream",
    hero: {
      kind: "board",
      className:
        "left-1/2 top-1/2 h-[118%] w-[62%] -translate-x-1/2 -translate-y-1/2 rotate-[28deg] opacity-75",
    },
    doodles: [
      { kind: "starfish", className: "-left-2 top-3 h-16 w-16 -rotate-12" },
      { kind: "wave", className: "-left-2 bottom-3 h-14 w-20 -rotate-3" },
      { kind: "flower", className: "right-[18%] top-[26%] h-14 w-14 -rotate-6" },
      { kind: "shell", className: "right-3 bottom-[19%] h-12 w-12 rotate-12" },
      { kind: "fish", className: "right-[24%] bottom-3 h-14 w-16 -rotate-12" },
      { kind: "sun", className: "right-2 top-3 h-10 w-10 rotate-6" },
    ],
  },
  Clothes: {
    bgClass: "bg-surf-rust",
    doodleColorClass: "text-surf-cream",
    textClass: "text-surf-cream",
    hero: {
      kind: "hanger",
      className:
        "left-1/2 top-[46%] h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 -rotate-6 opacity-45",
    },
    doodles: [
      { kind: "shirt", className: "left-3 top-3 h-14 w-14 rotate-6" },
      { kind: "pants", className: "right-4 top-5 h-14 w-12 -rotate-12" },
      { kind: "sunglasses", className: "left-4 bottom-6 h-11 w-16 rotate-12" },
      { kind: "tag", className: "right-5 bottom-5 h-12 w-12 rotate-[18deg]" },
      { kind: "spark", className: "left-[44%] top-6 h-8 w-8 rotate-12" },
      { kind: "dash", className: "right-[34%] bottom-[22%] h-8 w-12 -rotate-12" },
    ],
  },
  Bazzard: {
    bgClass: "bg-surf-olive",
    doodleColorClass: "text-surf-gold-light",
    textClass: "text-surf-gold-light",
    hero: {
      kind: "basket",
      className:
        "left-1/2 top-[55%] h-[76%] w-[76%] -translate-x-1/2 -translate-y-1/2 opacity-45",
    },
    doodles: [
      { kind: "tag", className: "left-4 top-4 h-12 w-12 -rotate-12" },
      { kind: "flower", className: "right-3 top-3 h-13 w-13 rotate-12" },
      { kind: "shirt", className: "left-2 bottom-8 h-11 w-11 rotate-12" },
      { kind: "shell", className: "right-5 bottom-4 h-12 w-12 -rotate-6" },
      { kind: "spark", className: "left-[45%] top-[20%] h-8 w-8" },
      { kind: "dash", className: "right-[32%] bottom-[30%] h-8 w-14 rotate-6" },
    ],
  },
  Activities: {
    bgClass: "bg-surf-beige",
    doodleColorClass: "text-surf-ink",
    textClass: "text-surf-ink",
    hero: {
      kind: "palm",
      className:
        "left-1/2 top-1/2 h-[88%] w-[88%] -translate-x-1/2 -translate-y-1/2 opacity-25",
    },
    doodles: [
      { kind: "wave", className: "left-2 top-4 h-12 w-16 -rotate-6" },
      { kind: "sun", className: "right-3 top-3 h-10 w-10" },
      { kind: "pin", className: "left-4 bottom-5 h-11 w-11 rotate-12" },
      { kind: "map", className: "right-4 bottom-4 h-12 w-12 -rotate-12" },
      { kind: "spark", className: "left-[45%] top-[18%] h-7 w-7 rotate-12" },
      { kind: "dash", className: "right-[34%] bottom-[30%] h-8 w-14" },
    ],
  },
  Packages: {
    bgClass: "bg-surf-vintage-yellow",
    doodleColorClass: "text-surf-walnut",
    textClass: "text-surf-walnut",
    hero: {
      kind: "backpack",
      className:
        "left-1/2 top-[52%] h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 opacity-35",
    },
    doodles: [
      { kind: "map", className: "left-3 top-4 h-13 w-13 -rotate-12" },
      { kind: "tag", className: "right-4 top-5 h-11 w-11 rotate-12" },
      { kind: "tent", className: "left-5 bottom-5 h-12 w-14" },
      { kind: "pin", className: "right-6 bottom-5 h-10 w-10 -rotate-6" },
      { kind: "spark", className: "left-[48%] top-[14%] h-7 w-7" },
      { kind: "dash", className: "right-[34%] bottom-[31%] h-8 w-14 rotate-12" },
    ],
  },
  Trips: {
    bgClass: "bg-surf-deep",
    doodleColorClass: "text-surf-gold-light",
    textClass: "text-surf-gold-light",
    hero: {
      kind: "van",
      className:
        "left-1/2 top-[54%] h-[76%] w-[86%] -translate-x-1/2 -translate-y-1/2 opacity-45",
    },
    doodles: [
      { kind: "palm", className: "left-3 top-3 h-12 w-12 -rotate-12" },
      { kind: "sun", className: "right-4 top-4 h-10 w-10 rotate-12" },
      { kind: "map", className: "left-5 bottom-4 h-12 w-12 rotate-6" },
      { kind: "wave", className: "right-2 bottom-6 h-12 w-16 -rotate-6" },
      { kind: "spark", className: "left-[45%] top-[16%] h-7 w-7" },
      { kind: "dash", className: "right-[38%] bottom-[28%] h-8 w-14" },
    ],
  },
  Sport: {
    bgClass: "bg-surf-ink",
    doodleColorClass: "text-surf-coral",
    textClass: "text-surf-coral",
    hero: {
      kind: "ball",
      className:
        "left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 opacity-35",
    },
    doodles: [
      { kind: "dumbbell", className: "left-2 top-5 h-12 w-16 -rotate-12" },
      { kind: "bolt", className: "right-5 top-4 h-12 w-10 rotate-12" },
      { kind: "wave", className: "left-3 bottom-4 h-11 w-16" },
      { kind: "sun", className: "right-4 bottom-5 h-10 w-10" },
      { kind: "spark", className: "left-[47%] top-[17%] h-8 w-8 rotate-12" },
      { kind: "dash", className: "right-[33%] bottom-[29%] h-8 w-14" },
    ],
  },
  Music: {
    bgClass: "bg-surf-slate",
    doodleColorClass: "text-surf-gold-light",
    textClass: "text-surf-gold-light",
    hero: {
      kind: "guitar",
      className:
        "left-1/2 top-[50%] h-[88%] w-[72%] -translate-x-1/2 -translate-y-1/2 rotate-12 opacity-40",
    },
    doodles: [
      { kind: "note", className: "left-4 top-4 h-12 w-12 -rotate-12" },
      { kind: "headphones", className: "right-4 top-5 h-12 w-12 rotate-12" },
      { kind: "record", className: "left-5 bottom-5 h-12 w-12" },
      { kind: "spark", className: "right-5 bottom-5 h-9 w-9 rotate-12" },
      { kind: "dash", className: "right-[36%] bottom-[30%] h-8 w-14 -rotate-6" },
      { kind: "wiggle", className: "left-[45%] top-[17%] h-10 w-8" },
    ],
  },
  Kechkoucha: {
    bgClass: "bg-surf-coral",
    doodleColorClass: "text-surf-cream",
    textClass: "text-surf-cream",
    hero: {
      kind: "sun",
      className:
        "left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 opacity-20",
    },
    doodles: [
      { kind: "palm", className: "left-3 top-4 h-13 w-13 -rotate-12" },
      { kind: "flower", className: "right-3 top-5 h-12 w-12 rotate-12" },
      { kind: "wave", className: "left-2 bottom-5 h-12 w-16" },
      { kind: "star", className: "right-5 bottom-5 h-10 w-10 -rotate-6" },
      { kind: "shell", className: "left-[44%] top-[16%] h-9 w-9" },
      { kind: "dash", className: "right-[33%] bottom-[30%] h-8 w-14 rotate-6" },
    ],
  },
};

interface GridTileProps {
  label: string;
  testId: string;
  labelSizeClass: string;
  onSelect?: () => void;
}

export function GridTile({
  label,
  testId,
  labelSizeClass,
  onSelect,
}: GridTileProps) {
  const labelClass = cn("grid-tile-label", labelSizeClass);
  const theme = tileThemes[label] ?? tileThemes.Surf;

  return (
    <button
      type="button"
      data-testid={testId}
      aria-label={label}
      onClick={onSelect}
      className="group relative aspect-square w-full overflow-hidden bg-surf-beige font-manic transition duration-200 active:scale-[0.98] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surf-gold-light"
    >
      <ThemedTile label={label} labelClass={labelClass} theme={theme} />
    </button>
  );
}

function ThemedTile({
  label,
  labelClass,
  theme,
}: {
  label: string;
  labelClass: string;
  theme: TileTheme;
}) {
  return (
    <>
      <div className={cn("absolute inset-0", theme.bgClass)} aria-hidden="true" />
      <div
        className="absolute inset-0 bg-surf-vintage-yellow/15 mix-blend-multiply"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0_28%,rgba(26,20,12,0.35)_100%)]"
        aria-hidden="true"
      />
      <TileDoodleLayer theme={theme} />
      <div className="absolute inset-0 flex items-center justify-center p-2 sm:p-3">
        <span
          className={cn(
            labelClass,
            "relative z-10 border-2 border-surf-walnut bg-surf-vintage-yellow px-2.5 py-1 text-center text-surf-walnut shadow-[3px_3px_0_#1a140c] sm:px-3 sm:py-1.5",
          )}
        >
          {label}
        </span>
      </div>
    </>
  );
}

function TileDoodleLayer({ theme }: { theme: TileTheme }) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", theme.doodleColorClass)}
      aria-hidden="true"
    >
      {theme.hero && (
        <DoodleIcon
          kind={theme.hero.kind}
          className={theme.hero.className}
          isHero
        />
      )}

      {theme.doodles.map((doodle, index) => (
        <DoodleIcon
          key={`${doodle.kind}-${index}`}
          kind={doodle.kind}
          className={doodle.className}
        />
      ))}

      {Array.from({ length: 18 }).map((_, index) => (
        <span
          key={index}
          className="absolute h-1.5 w-3 rounded-full bg-current opacity-65"
          style={{
            left: `${7 + ((index * 23) % 86)}%`,
            top: `${8 + ((index * 31) % 82)}%`,
            transform: `rotate(${(index % 7) * 22 - 55}deg)`,
          }}
        />
      ))}
    </div>
  );
}

function DoodleIcon({
  kind,
  className,
  isHero = false,
}: {
  kind: DoodleKind;
  className: string;
  isHero?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("absolute", isHero ? "opacity-60" : "opacity-80", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="4.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {kind === "starfish" && (
        <>
          <path d="M32 7 40 25 59 19 43 34 54 51 34 42 18 57 22 37 5 28 25 26 32 7Z" />
          <circle cx="32" cy="32" r="2" fill="currentColor" stroke="none" />
          <circle cx="24" cy="32" r="1.5" fill="currentColor" stroke="none" />
          <circle cx="40" cy="30" r="1.5" fill="currentColor" stroke="none" />
        </>
      )}
      {kind === "star" && <path d="M32 7 39 25 58 25 43 37 49 56 32 45 15 56 21 37 6 25 25 25 32 7Z" />}
      {kind === "sun" && (
        <>
          <circle cx="32" cy="32" r="7" />
          <path d="M32 8v10M32 46v10M8 32h10M46 32h10M15 15l7 7M42 42l7 7M49 15l-7 7M22 42l-7 7" />
        </>
      )}
      {kind === "flower" && (
        <>
          <path d="M32 32c-10-18 6-26 11-13 18-10 26 6 13 11 10 18-6 26-11 13-18 10-26-6-13-11Z" />
          <circle cx="32" cy="32" r="3" fill="currentColor" stroke="none" />
        </>
      )}
      {kind === "wave" && <path d="M5 44c15-26 34-28 48-12 6 8-2 15-12 10-12-6-17 4-24 11H5Z" />}
      {kind === "swirl" && <path d="M48 32c0 16-16 24-29 15C6 38 9 15 27 12c17-3 27 15 18 27-7 10-23 9-25-2-2-9 8-16 16-10" />}
      {kind === "coral" && <path d="M31 55V28M31 41c-12 0-17-8-17-17M31 37c13 0 18-9 18-21M31 32c-7-8-7-16-1-23" />}
      {kind === "shell" && (
        <>
          <path d="M9 48c2-19 11-31 23-31s21 12 23 31H9Z" />
          <path d="M32 17v31M18 25l9 23M46 25l-9 23" />
        </>
      )}
      {kind === "fish" && (
        <>
          <path d="M6 32c11-12 27-15 44 0-17 15-33 12-44 0Z" />
          <path d="M50 32l9-8v16l-9-8Z" />
          <circle cx="21" cy="29" r="1.5" fill="currentColor" stroke="none" />
        </>
      )}
      {kind === "wiggle" && <path d="M21 5c15 8-12 17 3 25s-12 17 3 29" />}
      {kind === "drops" && <path d="M10 30 28 40M20 15 35 28M36 8 44 26M50 18 42 36" />}
      {kind === "dash" && <path d="M8 28h10M28 36h9M45 26h11" />}
      {kind === "spiral" && <path d="M45 33c0 10-10 16-18 11-9-5-9-20 2-25 11-5 22 7 15 18-5 8-17 6-17-3 0-7 8-9 12-5" />}
      {kind === "hanger" && <path d="M32 12c0-5 7-5 7 0 0 4-7 4-7 9M32 21 9 39c-3 2-1 7 3 7h40c4 0 6-5 3-7L32 21Z" />}
      {kind === "shirt" && <path d="M22 13 13 19 7 32l9 5 4-8v25h24V29l4 8 9-5-6-13-9-6-6 6h-8l-6-6Z" />}
      {kind === "pants" && <path d="M22 10h20l3 45H34l-2-27-2 27H19l3-45Z" />}
      {kind === "sunglasses" && <path d="M7 28h18l3 5c2 4 8 4 10 0l3-5h16M9 28l4 14h12l5-14M55 28l-4 14H39l-5-14" />}
      {kind === "tag" && <path d="M14 13h23l14 14-24 24-14-14V13Z M24 24h.1" />}
      {kind === "basket" && <path d="M12 28h40l-5 24H17l-5-24Z M23 28c0-10 18-10 18 0 M18 36h28M20 44h24" />}
      {kind === "tent" && <path d="M6 52 32 12l26 40H6Z M32 12v40M32 52 43 35" />}
      {kind === "map" && <path d="M9 16l14-5 18 7 14-5v35l-14 5-18-7-14 5V16Z M23 11v35M41 18v35" />}
      {kind === "pin" && <path d="M32 58s16-17 16-31a16 16 0 0 0-32 0c0 14 16 31 16 31Z M32 27h.1" />}
      {kind === "backpack" && <path d="M18 22c0-10 28-10 28 0v31H18V22Z M24 22v-5c0-7 16-7 16 0v5 M18 34h28M26 44h12" />}
      {kind === "van" && <path d="M7 38V24h31l9 7h10v7H7Z M15 45a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z M49 45a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z M14 24v10M28 24v10M38 24v10" />}
      {kind === "ball" && <path d="M32 8a24 24 0 1 0 0 48 24 24 0 0 0 0-48Z M14 22c14 2 25 12 28 28M50 18c-14 7-23 18-26 35M8 35c14-5 30-5 48 0" />}
      {kind === "dumbbell" && <path d="M8 25v14M15 20v24M22 28h20M49 20v24M56 25v14" />}
      {kind === "bolt" && <path d="M37 5 14 35h17l-4 24 23-31H34l3-23Z" />}
      {kind === "note" && <path d="M24 44V13l25-5v31M24 44a8 8 0 1 1-1-4M49 39a8 8 0 1 1-1-4" />}
      {kind === "guitar" && <path d="M42 8 56 22 32 46c2 8-8 14-15 7s-1-17 7-15L48 14M39 11l14 14" />}
      {kind === "headphones" && <path d="M11 38V29a21 21 0 0 1 42 0v9M11 38c0 8 7 9 10 9V34c-3 0-10 0-10 4ZM53 38c0 8-7 9-10 9V34c3 0 10 0 10 4Z" />}
      {kind === "record" && <path d="M32 9a23 23 0 1 0 0 46 23 23 0 0 0 0-46Z M32 25a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z M45 18l.1.1M19 46l.1.1" />}
    </svg>
  );
}
