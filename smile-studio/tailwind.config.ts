import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        mint: {
          DEFAULT: "#A8D5BA",
          light: "#D4EDE1",
          dark: "#5BB88A",
        },
        carbon: "#1C1C1C",
        "off-white": "#FAFAF7",
        cream: "#F0EFEA",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: [
          "var(--font-instrument-serif)",
          "ui-serif",
          "Georgia",
          "serif",
        ],
      },
      animation: {
        "glow-pulse": "glow-pulse 2.5s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        "glow-pulse": {
          "0%, 100%": { "box-shadow": "0 0 20px 0px rgba(168, 213, 186, 0.4)" },
          "50%": { "box-shadow": "0 0 55px 18px rgba(168, 213, 186, 0.75)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
