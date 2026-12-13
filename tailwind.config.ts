import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#0F0F12",
        surface: "#17181F",
        "surface-light": "#22242E",
        "surface-border": "#2E303D",
        primary: {
          DEFAULT: "#E63946",
          hover: "#D62839",
          glow: "rgba(230, 57, 70, 0.4)",
        },
        crust: {
          DEFAULT: "#F4A261",
          gold: "#E76F51",
          amber: "#FFB703",
          light: "#FFE8D6",
        },
        cream: {
          DEFAULT: "#FFF8F0",
          muted: "#D8D4CF",
          dark: "#A39F99",
        },
        accent: {
          green: "#2A9D8F",
          teal: "#48CAE4",
          purple: "#7209B7",
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-outfit)", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 20px 40px -15px rgba(0, 0, 0, 0.7), 0 0 30px rgba(230, 57, 70, 0.15)",
        gold: "0 10px 30px -10px rgba(244, 162, 97, 0.35)",
        glow: "0 0 25px rgba(230, 57, 70, 0.5)",
        inset: "inset 0 2px 4px 0 rgba(0, 0, 0, 0.4)",
      },
      animation: {
        "float-slow": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 20s linear infinite",
        "shimmer": "shimmer 2.5s infinite linear",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) rotate(2deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        }
      }
    },
  },
  plugins: [],
};
export default config;
