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
        background: "#FFF8F1",
        surface: "#FFFFFF",
        "surface-light": "#FFF1E4",
        "surface-border": "#F1E2D1",
        primary: {
          DEFAULT: "#E63946",
          hover: "#C81E2C",
          glow: "rgba(230, 57, 70, 0.35)",
        },
        crust: {
          DEFAULT: "#F4A261",
          gold: "#E76F51",
          amber: "#FFB703",
          light: "#FFE8D6",
        },
        // "cream" is the text scale (kept name for compatibility): espresso tones on light UI
        cream: {
          DEFAULT: "#1E1714",
          muted: "#3F342E",
          dark: "#7A6C62",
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
        luxury: "0 1px 0 rgba(255,255,255,0.9) inset, 0 24px 48px -20px rgba(120, 53, 15, 0.28), 0 10px 20px -12px rgba(230, 57, 70, 0.18)",
        gold: "0 14px 30px -12px rgba(231, 111, 81, 0.45)",
        glow: "0 14px 30px -10px rgba(230, 57, 70, 0.55), 0 4px 10px -4px rgba(230, 57, 70, 0.35)",
        inset: "inset 0 2px 6px 0 rgba(120, 53, 15, 0.08)",
        card3d: "0 1px 0 rgba(255,255,255,1) inset, 0 2px 4px rgba(120,53,15,0.04), 0 12px 24px -8px rgba(120,53,15,0.12), 0 32px 64px -24px rgba(120,53,15,0.22)",
        lift: "0 2px 4px rgba(120,53,15,0.06), 0 24px 40px -12px rgba(230,57,70,0.28), 0 40px 80px -30px rgba(120,53,15,0.30)",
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
