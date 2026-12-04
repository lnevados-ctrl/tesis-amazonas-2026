import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        editorial: {
          navy: "#1B365D",
          navyDeep: "#12243E",
          forest: "#1F5146",
          forestSoft: "#E7EFEA",
          paper: "#F9F8F4",
          stone: "#F1EFE9",
          ink: "#17212B",
          muted: "#52606D",
          wine: "#B83B4A",
          wineHover: "#992E3C",
          ochre: "#9A6B2F",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-merriweather)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
