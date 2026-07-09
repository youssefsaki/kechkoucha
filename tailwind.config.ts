import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          primary: "var(--color-background-primary)",
          secondary: "var(--color-background-secondary)",
          accent: "var(--color-background-accent)",
        },
        text: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
          onPhoto: "var(--color-text-on-photo)",
          highlight: "var(--color-text-highlight)",
        },
        brand: {
          teal: "var(--color-brand-teal)",
          yellow: "var(--color-brand-yellow)",
        },
        ui: {
          gridGap: "var(--color-ui-grid-gap)",
          border: "var(--color-ui-border)",
        },
        surf: {
          gold: "var(--color-surf-gold)",
          "gold-light": "var(--color-surf-gold-light)",
          sage: "var(--color-surf-sage)",
          deep: "var(--color-surf-deep)",
          slate: "var(--color-surf-slate)",
          sand: "var(--color-surf-sand)",
          cream: "var(--color-surf-cream)",
          ocean: "var(--color-surf-ocean)",
          "ocean-light": "var(--color-surf-ocean-light)",
          neon: "var(--color-surf-neon)",
          "hot-pink": "var(--color-surf-hot-pink)",
          "neon-cyan": "var(--color-surf-neon-cyan)",
          midnight: "var(--color-surf-midnight)",
          beige: "var(--color-surf-beige)",
          olive: "var(--color-surf-olive)",
          terracotta: "var(--color-surf-terracotta)",
          "vintage-yellow": "var(--color-surf-vintage-yellow)",
          warm: "var(--color-surf-warm)",
          "sage-tint": "var(--color-surf-sage-tint)",
          ink: "var(--color-surf-ink)",
          rust: "var(--color-surf-rust)",
          coral: "var(--color-surf-coral)",
          walnut: "var(--color-surf-walnut)",
        },
        clothes: {
          plum: "var(--color-clothes-plum)",
          "plum-deep": "var(--color-clothes-plum-deep)",
          cream: "var(--color-clothes-cream)",
          paper: "var(--color-clothes-paper)",
          bone: "var(--color-clothes-bone)",
          ink: "var(--color-clothes-ink)",
          sand: "var(--color-clothes-sand)",
          rose: "var(--color-clothes-rose)",
          chalk: "var(--color-clothes-chalk)",
        },
      },
      maxWidth: {
        profile: "var(--layout-profile-max-width)",
        surf: "var(--layout-surf-max-width)",
        clothes: "var(--layout-clothes-max-width)",
      },
      spacing: {
        "page-x": "var(--spacing-page-x)",
      },
      gap: {
        grid: "var(--spacing-grid-gap)",
      },
      fontFamily: {
        headline: ["var(--font-headline)", "system-ui", "sans-serif"],
        display: ["var(--font-vintage-display)", "Impact", "sans-serif"],
        vintage: ["var(--font-vintage-body)", "Georgia", "serif"],
        manic: ["Manic Alternates", "var(--font-manic-alternates)", "cursive"],
      },
    },
  },
  plugins: [],
};

export default config;
