export type GridTileVariant = "photo" | "postcard" | "solid" | "collage";

export interface GridPillar {
  id: number;
  label: string;
  variant: GridTileVariant;
  testId: string;
  /** Per-tile type scale for editorial / hand-placed look */
  labelSizeClass: string;
}

export const gridPillars: GridPillar[] = [
  {
    id: 1,
    label: "Surf",
    variant: "photo",
    testId: "grid-tile-surf",
    labelSizeClass: "text-[clamp(1.55rem,5vw,2.35rem)]",
  },
  {
    id: 2,
    label: "Clothes",
    variant: "postcard",
    testId: "grid-tile-clothes",
    labelSizeClass: "text-[clamp(1.05rem,3.1vw,1.4rem)]",
  },
  {
    id: 3,
    label: "Bazzard",
    variant: "photo",
    testId: "grid-tile-bazzard",
    labelSizeClass: "text-[clamp(1.25rem,3.8vw,1.75rem)]",
  },
  {
    id: 4,
    label: "Activities",
    variant: "collage",
    testId: "grid-tile-activities",
    labelSizeClass: "text-[clamp(0.88rem,2.4vw,1.05rem)]",
  },
  {
    id: 5,
    label: "Packages",
    variant: "solid",
    testId: "grid-tile-packages",
    labelSizeClass: "text-[clamp(1.15rem,3.4vw,1.55rem)]",
  },
  {
    id: 6,
    label: "Trips",
    variant: "photo",
    testId: "grid-tile-trips",
    labelSizeClass: "text-[clamp(1.7rem,5.2vw,2.5rem)]",
  },
  {
    id: 7,
    label: "Sport",
    variant: "photo",
    testId: "grid-tile-sport",
    labelSizeClass: "text-[clamp(1.35rem,4vw,1.9rem)]",
  },
  {
    id: 8,
    label: "Music",
    variant: "postcard",
    testId: "grid-tile-music",
    labelSizeClass: "text-[clamp(1.45rem,4.2vw,2rem)]",
  },
  {
    id: 9,
    label: "Kechkoucha",
    variant: "solid",
    testId: "grid-tile-kechkoucha",
    labelSizeClass: "text-[clamp(0.92rem,2.6vw,1.15rem)] leading-[1.05]",
  },
];

/** Neutral placeholder tints — no product imagery yet */
export const placeholderTints = [
  "from-brand-teal/80 to-brand-teal",
  "from-text-secondary/60 to-text-secondary/80",
  "from-brand-teal/60 to-brand-teal/90",
  "from-background-secondary to-ui-border",
  "from-brand-yellow to-brand-yellow",
  "from-brand-teal/70 to-text-secondary/70",
  "from-brand-yellow/90 to-brand-yellow",
  "from-background-secondary to-background-secondary",
  "from-brand-yellow to-brand-yellow",
] as const;
