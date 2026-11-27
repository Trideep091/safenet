import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F3EFE6",
        "paper-light": "#FAF8F5",
        "paper-card": "#EAE5DA",
        "paper-dark": "#E3DDCF",
        "paper-night": "#181715",
        "paper-night-card": "#201E1B",
        "paper-night-border": "#36332E",
        "paper-night-subtle": "#2A2723",
        ink: "#1C1B18",
        "ink-muted": "#5C5952",
        "ink-light": "#8C877D",
        "ink-night": "#EDE8DF",
        "ink-night-muted": "#9E988D",
        forest: "#1F4D3A",
        "forest-dark": "#16392B",
        "forest-light": "#2B6A50",
        "risk-low": "#2F6B4F",
        "risk-medium": "#9A6A0B",
        "risk-high": "#B04A12",
        "risk-critical": "#8E1B1B",
      },
      fontFamily: {
        serif: ['"Source Serif 4"', "Georgia", "serif"],
        sans: ['"IBM Plex Sans"', "sans-serif"],
        mono: ['"IBM Plex Mono"', "monospace"],
      },
      borderRadius: {
        none: "0px",
        sm: "2px",
        DEFAULT: "3px",
        md: "4px",
        lg: "4px",
      },
      boxShadow: {
        none: "none",
        sm: "none",
        DEFAULT: "none",
        md: "none",
        lg: "none",
        xl: "none",
        "2xl": "none",
      },
    },
  },
  plugins: [],
};

export default config;
