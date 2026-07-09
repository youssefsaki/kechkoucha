/**
 * Clothes landing — premium vintage thrift.
 * Extracted from Vans (high-contrast product hero, bold grotesque)
 * + Hurley (full-bleed lifestyle, category strips, clean nav)
 * + Kechkoucha Clothes tile (plum #351d2b / cream #ffe8c7).
 */
export const clothesTokens = {
  colors: {
    plum: "#351d2b",
    plumDeep: "#24141e",
    cream: "#ffe8c7",
    paper: "#faf7f2",
    bone: "#efe8dc",
    ink: "#1c1418",
    sand: "#c9b89a",
    rose: "#b87a6a",
    chalk: "#f3ece2",
  },
  typography: {
    display: "Bebas Neue, Impact, sans-serif",
    body: "Libre Baskerville, Georgia, serif",
    script: "Manic Alternates, cursive",
  },
  motion: {
    hero: "pinned-scrub",
    marquee: "marquee",
    drop: "sticky-stack",
    rack: "masonry-parallax",
    categories: "reveal-from-bottom",
    faq: "accordion-reveal",
    cta: "reveal-from-bottom",
  },
  layout: {
    maxWidth: "1200px",
    sectionPadding: "py-24 sm:py-32",
  },
} as const;

export const clothesSections = [
  { id: "hero", name: "Hero", pattern: "pinned-scrub" },
  { id: "marquee", name: "Thrift Marquee", pattern: "marquee" },
  { id: "drop", name: "The Drop", pattern: "sticky-stack" },
  { id: "rack", name: "The Rack", pattern: "masonry-parallax" },
  { id: "categories", name: "Categories", pattern: "reveal-from-bottom" },
  { id: "faq", name: "FAQ", pattern: "accordion-reveal" },
  { id: "inquire", name: "Inquire CTA", pattern: "reveal-from-bottom" },
] as const;
