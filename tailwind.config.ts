import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    // The layout is built on these breakpoints, not Tailwind's defaults.
    screens: {
      sm: "540px",
      md: "720px",
      lg: "960px",
      xl: "1140px",
      "2xl": "1320px",
    },
    container: {
      screens: {
        "2xl": "1320px",
      },
    },
    extend: {
      fontFamily: {
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        // gray 200 and 400 are also Tailwind's default border and placeholder.
        gray: { 200: "#eeeeee", 400: "#bdbdbd", 600: "#757575" },
        blue: { 600: "#1e88e5" },
        // Ventro design system (warm ink + gold). Lime and old ink are retired.
        ventro: {
          ink: "var(--bg)",
          graphite: "var(--surface)",
          steel: "var(--line)",
          fog: "var(--muted)",
          bone: "var(--fg)",
          mist: "var(--fg-2)",
          slate: "#6B727C",
          gold: "#ECD06F",
          "gold-deep": "#8A6A0E",
        },
      },
      borderRadius: {
        tag: "8px",
        input: "12px",
        card: "12px",
      },
      transitionDuration: {
        "2000": "2000ms",
        "3000": "3000ms",
        "4000": "4000ms",
        "5000": "5000ms",
        "6000": "6000ms",
        "7000": "7000ms",
        "8000": "8000ms",
      },
    },
  },

  plugins: [require("tailwindcss-animate")],
};

export default config;
