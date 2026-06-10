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
        lime: {
          DEFAULT: "#D9FF5F",
          dark: "#C8F050",
        },
        muted: {
          DEFAULT: "#888888",
          light: "#A1A1A1",
        },
        surface: {
          DEFAULT: "#111111",
          card: "#0D0D0D",
          input: "#1A1A1A",
        },
        olive: {
          DEFAULT: "#3D4A2A",
        },
      },
      fontFamily: {
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.2em",
      },
    },
  },
  plugins: [],
};

export default config;
