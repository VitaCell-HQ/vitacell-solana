import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F8F4E9",
        "cream-soft": "#FDFAF1",
        ink: "#0A0A0A",
        neon: "#39FF14",
        "neon-soft": "#4ADE80",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
      },
      boxShadow: {
        brutal: "8px 8px 0 0 #0A0A0A",
        "brutal-sm": "4px 4px 0 0 #0A0A0A",
        "brutal-lg": "12px 12px 0 0 #0A0A0A",
        "brutal-neon": "8px 8px 0 0 #39FF14",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "battery-fill": {
          "0%": { width: "10%" },
          "50%": { width: "92%" },
          "100%": { width: "10%" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "battery-fill": "battery-fill 6s ease-in-out infinite",
        "pulse-soft": "pulse-soft 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
