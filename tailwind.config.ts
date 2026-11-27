import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1240px" },
    },
    extend: {
      colors: {
        ink: {
          950: "#05070F",
          900: "#080C18",
          850: "#0B1020",
          800: "#0F1529",
          700: "#161E38",
          600: "#222B4A",
        },
        mist: {
          50: "#F7F6F2",
          100: "#ECEBE6",
          200: "#D5D7E0",
          300: "#AEB3C5",
          400: "#8A90A8",
          500: "#6B7190",
        },
        azure: {
          300: "#9DB6FF",
          400: "#7395FF",
          500: "#4F74FF",
          600: "#3A5CF0",
        },
        iris: {
          300: "#C4B5FD",
          400: "#A78BFA",
          500: "#8B5CF6",
        },
        champagne: "#E9D8B4",
      },
      fontFamily: {
        sans: ['"Inter Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        display: ['"Manrope Variable"', '"Inter Variable"', "ui-sans-serif", "sans-serif"],
        serif: ['"Instrument Serif"', "ui-serif", "Georgia", "serif"],
      },
      letterSpacing: { tightest: "-0.04em" },
      boxShadow: {
        glow: "0 0 0 1px rgba(115,149,255,0.25), 0 20px 60px -20px rgba(79,116,255,0.45)",
        card: "0 1px 0 0 rgba(255,255,255,0.05) inset, 0 30px 60px -30px rgba(0,0,0,0.6)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        drift: {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(30px,-20px) scale(1.05)" },
          "66%": { transform: "translate(-20px,15px) scale(0.97)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "grow-bar": {
          "0%": { transform: "scaleY(0.2)" },
          "100%": { transform: "scaleY(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s cubic-bezier(0.22,1,0.36,1) both",
        float: "float 7s ease-in-out infinite",
        drift: "drift 22s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        "grow-bar": "grow-bar 1.4s cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
