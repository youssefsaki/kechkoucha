export type GridTileVariant = "photo" | "postcard" | "solid" | "collage";

export interface GridPillar {
  id: number;
  label: string;
  variant: GridTileVariant;
  testId: string;
}

export const gridPillars: GridPillar[] = [
  { id: 1, label: "Surf", variant: "photo", testId: "grid-tile-surf" },
  {
    id: 2,
    label: "Vintage / Clothes",
    variant: "postcard",
    testId: "grid-tile-vintage",
  },
  { id: 3, label: "Trips", variant: "photo", testId: "grid-tile-trips" },
  { id: 4, label: "Stories", variant: "collage", testId: "grid-tile-stories" },
  { id: 5, label: "About", variant: "solid", testId: "grid-tile-about" },
  { id: 6, label: "Gallery", variant: "photo", testId: "grid-tile-gallery" },
  { id: 7, label: "FAQ", variant: "solid", testId: "grid-tile-faq" },
  {
    id: 8,
    label: "Contact",
    variant: "postcard",
    testId: "grid-tile-contact",
  },
  { id: 9, label: "Drop / New", variant: "solid", testId: "grid-tile-drop" },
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
