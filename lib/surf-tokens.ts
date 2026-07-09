/**
 * Surf landing page design tokens — faded 70s surf zine palette.
 */
export const surfTokens = {
  colors: {
    paper: "#E8DCC4",
    paperLight: "#F0E6D2",
    ink: "#3D2914",
    walnut: "#2C2416",
    rust: "#8B4513",
    mustard: "#C4A035",
    mustardLight: "#D4B96A",
    dustyTeal: "#4A6670",
    olive: "#6B705C",
    coral: "#C67B5C",
    fadedGold: "#B8956A",
  },
  typography: {
    display: "Bebas Neue, Impact, sans-serif",
    body: "Libre Baskerville, Georgia, serif",
    script: "Manic Alternates, cursive",
  },
  motion: {
    hero: "pinned-scrub",
    stats: "marquee",
    firstWave: "sticky-stack",
    included: "reveal-from-bottom",
    spots: "masonry-parallax",
    faq: "accordion-reveal",
    cta: "reveal-from-bottom",
  },
  layout: {
    maxWidth: "1200px",
    sectionPadding: "py-24 sm:py-32",
  },
} as const;

export const surfSections = [
  { id: "hero", name: "Hero", pattern: "pinned-scrub" },
  { id: "stats", name: "Stats Marquee", pattern: "marquee" },
  { id: "first-wave", name: "First Wave", pattern: "sticky-stack" },
  { id: "included", name: "What's Included", pattern: "reveal-from-bottom" },
  { id: "spots", name: "Spots", pattern: "masonry-parallax" },
  { id: "faq", name: "FAQ", pattern: "accordion-reveal" },
  { id: "book", name: "Book CTA", pattern: "reveal-from-bottom" },
] as const;
