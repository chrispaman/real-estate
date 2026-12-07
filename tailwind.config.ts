import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: {
            DEFAULT: "#1A1A1A",
            light: "#2A2A2A",
            lighter: "#3A3A3A",
            dark: "#0D0D0D",
          },
          orange: {
            DEFAULT: "#FF6B35",
            light: "#FF8C5A",
            lighter: "#FFAD7F",
            dark: "#E85D2D",
            darker: "#CC4A1F",
          },
          white: "#FFFFFF",
          offWhite: "#F7F7F7",
          cream: "#FAF6F0",
        },
        surface: {
          DEFAULT: "rgba(255, 255, 255, 0.95)",
          dark: "rgba(26, 26, 26, 0.95)",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        display: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(3.5rem, 8vw, 7rem)", { lineHeight: "1.05", letterSpacing: "-0.03em", fontWeight: "700" }],
        "display-lg": ["clamp(2.5rem, 5vw, 4.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }],
        "display-md": ["clamp(2rem, 4vw, 3.5rem)", { lineHeight: "1.15", letterSpacing: "-0.01em", fontWeight: "700" }],
        "display-sm": ["clamp(1.5rem, 3vw, 2.5rem)", { lineHeight: "1.2", fontWeight: "700" }],
        "heading-xl": ["clamp(1.75rem, 2.5vw, 2.25rem)", { lineHeight: "1.25", fontWeight: "700" }],
        "heading-lg": ["clamp(1.5rem, 2vw, 1.875rem)", { lineHeight: "1.3", fontWeight: "600" }],
        "heading-md": ["clamp(1.25rem, 1.5vw, 1.5rem)", { lineHeight: "1.35", fontWeight: "600" }],
        "heading-sm": ["clamp(1.125rem, 1.25vw, 1.25rem)", { lineHeight: "1.4", fontWeight: "600" }],
        "body-lg": ["1.125rem", { lineHeight: "1.7", fontWeight: "400" }],
        "body": ["1rem", { lineHeight: "1.6", fontWeight: "400" }],
        "body-sm": ["0.875rem", { lineHeight: "1.55", fontWeight: "400" }],
        "caption": ["0.75rem", { lineHeight: "1.5", fontWeight: "500", letterSpacing: "0.05em" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "26": "6.5rem",
        "30": "7.5rem",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        "glare": "inset 0 1px 0 rgba(255,255,255,0.1), 0 4px 20px rgba(0,0,0,0.15)",
        "glare-lg": "inset 0 1px 0 rgba(255,255,255,0.15), 0 8px 30px rgba(0,0,0,0.2)",
        "elevation-1": "0 2px 8px rgba(0,0,0,0.08)",
        "elevation-2": "0 8px 24px rgba(0,0,0,0.12)",
        "elevation-3": "0 16px 48px rgba(0,0,0,0.16)",
        "inner-glow": "inset 0 0 0 1px rgba(139, 111, 71, 0.15)",
      },
      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
        "800": "800ms",
      },
      transitionTimingFunction: {
        "spring": "cubic-bezier(0.16, 1, 0.3, 1)",
        "expo": "cubic-bezier(0.19, 1, 0.22, 1)",
      },
      backgroundImage: {
        "noise": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "hero-gradient": "linear-gradient(180deg, rgba(10,22,40,0) 0%, rgba(10,22,40,0.85) 100%)",
        "card-gradient": "linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-out": {
          "0%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-down": {
          "0%": { opacity: "0", transform: "translateY(-30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-left": {
          "0%": { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "slide-right": {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "reveal-text": {
          "0%": { transform: "translateY(100%)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(139, 111, 71, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(139, 111, 71, 0.5)" },
        },
        "morph": {
          "0%, 100%": { borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" },
          "50%": { borderRadius: "40% 60% 70% 30% / 40% 70% 30% 60%" },
        },
      },
      animation: {
        "fade-in": "fade-in 600ms var(--ease, cubic-bezier(0.16, 1, 0.3, 1)) forwards",
        "fade-out": "fade-out 400ms var(--ease, cubic-bezier(0.16, 1, 0.3, 1)) forwards",
        "slide-up": "slide-up 800ms var(--ease, cubic-bezier(0.16, 1, 0.3, 1)) forwards",
        "slide-down": "slide-down 800ms var(--ease, cubic-bezier(0.16, 1, 0.3, 1)) forwards",
        "slide-left": "slide-left 800ms var(--ease, cubic-bezier(0.16, 1, 0.3, 1)) forwards",
        "slide-right": "slide-right 800ms var(--ease, cubic-bezier(0.16, 1, 0.3, 1)) forwards",
        "scale-in": "scale-in 600ms var(--ease, cubic-bezier(0.16, 1, 0.3, 1)) forwards",
        "reveal-text": "reveal-text 1000ms var(--ease, cubic-bezier(0.16, 1, 0.3, 1)) forwards",
        "shimmer": "shimmer 2s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "morph": "morph 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;