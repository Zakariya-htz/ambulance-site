import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue:     "#0D2F6E",
          blueMid:  "#1A4B9C",
          blueLight:"#EBF0FA",
          red:      "#E31E24",
          redDark:  "#B5181D",
          gray:     "#F5F7FA",
          text:     "#1C2B4A",
          muted:    "#6B7A99",
        },
      },
      fontFamily: {
        heading: ["'Barlow'", "sans-serif"],
        body:    ["'Inter'", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(90deg, rgba(13,47,110,0.92) 45%, rgba(13,47,110,0.45) 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
