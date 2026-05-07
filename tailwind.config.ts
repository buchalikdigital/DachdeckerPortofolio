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
        slate: {
          950: "#1A1D1E",
          900: "#2D3436",
          800: "#3D4446",
          700: "#4A5568",
        },
        copper: {
          300: "#E8B88A",
          400: "#D4956A",
          500: "#B87333",
          600: "#9A6020",
        },
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
        bebas: ["var(--font-bebas)", "sans-serif"],
      },
      animation: {
        "float-slow": "floatSlow 8s ease-in-out infinite",
        "pulse-copper": "pulseCoppper 3s ease-in-out infinite",
        "shimmer": "shimmer 2.5s linear infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-20px) rotate(3deg)" },
        },
        pulseCoppper: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
      backgroundImage: {
        "copper-gradient": "linear-gradient(135deg, #B87333, #E8B88A, #B87333)",
        "slate-gradient": "linear-gradient(135deg, #1A1D1E, #3D4446)",
      },
    },
  },
  plugins: [],
};

export default config;
