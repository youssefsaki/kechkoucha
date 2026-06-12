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
      },
      spacing: {
        "page-x": "var(--spacing-page-x)",
      },
      gap: {
        grid: "var(--spacing-grid-gap)",
      },
      maxWidth: {
        profile: "var(--layout-profile-max-width)",
      },
      fontFamily: {
        // TODO: Replace with final Kechkoucha brand fonts
        headline: ["var(--font-headline)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
