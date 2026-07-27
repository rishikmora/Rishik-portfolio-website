import type { Config } from "tailwindcss";

// Y2K / neo-brutalist maximalism.
//
// Three overrides here do most of the heavy lifting site-wide, so individual
// components mostly didn't need touching:
//   1. borderWidth.DEFAULT  — every `border` becomes a chunky 3px ink outline
//   2. borderRadius         — generous soft radii keep it friendly, not harsh
//   3. boxShadow.glow       — the old soft blur becomes a hard offset block
const INK = "#14110D";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1440px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // The candy palette. Clashing on purpose.
        pop: {
          coral: "#FF4D2E",
          "coral-dark": "#E63914",
          pink: "#FF2E93",
          lime: "#C7FF3D",
          cyan: "#22E0E8",
          violet: "#7A3CF0",
          marigold: "#FFC53D",
          teal: "#0FA396",
          ink: INK,
          paper: "#FFFDF6",
          cream: "#FFF3D6",
        },
        // Kept so the older `portal-*` references keep resolving, remapped
        // onto the new palette.
        portal: {
          terracotta: "#FF4D2E",
          "terracotta-dark": "#E63914",
          sand: "#FFC53D",
          cream: "#FFF3D6",
          paper: "#FFFDF6",
          ink: INK,
        },
      },
      fontFamily: {
        sans: ["var(--font-nunito)", "Nunito", "system-ui", "sans-serif"],
        display: ["var(--font-fredoka)", "Fredoka", "system-ui", "sans-serif"],
      },
      borderWidth: {
        // Neo-brutalism's defining trait: everything is outlined, hard.
        DEFAULT: "3px",
        thin: "1px",
        4: "4px",
        5: "5px",
        6: "6px",
      },
      borderRadius: {
        none: "0",
        sm: "0.5rem",
        DEFAULT: "0.75rem",
        md: "0.95rem",
        lg: "1.35rem",
        xl: "1.75rem",
        "2xl": "2.25rem",
        "3xl": "2.75rem",
        blob: "2rem 2.75rem 2.25rem 2.5rem",
      },
      boxShadow: {
        // `glow` / `glow-strong` are used in ~20 places; they now render as
        // hard offset blocks so existing markup picks up the new language.
        glow: `4px 4px 0 0 ${INK}`,
        "glow-strong": `8px 8px 0 0 ${INK}`,
        violet: `4px 4px 0 0 ${INK}`,
        brutal: `4px 4px 0 0 ${INK}`,
        "brutal-sm": `2px 2px 0 0 ${INK}`,
        "brutal-lg": `8px 8px 0 0 ${INK}`,
        "brutal-xl": `12px 12px 0 0 ${INK}`,
        "brutal-coral": `6px 6px 0 0 #FF4D2E`,
        "brutal-cyan": `6px 6px 0 0 #22E0E8`,
        "brutal-lime": `6px 6px 0 0 #C7FF3D`,
        "brutal-pink": `6px 6px 0 0 #FF2E93`,
        "brutal-violet": `6px 6px 0 0 #7A3CF0`,
        "brutal-inset": `inset 3px 3px 0 0 ${INK}`,
        none: "none",
      },
      backgroundImage: {
        "space-noise":
          "radial-gradient(circle at 15% 15%, rgba(255,77,46,0.16), transparent 30%), radial-gradient(circle at 85% 20%, rgba(34,224,232,0.18), transparent 32%), radial-gradient(circle at 50% 100%, rgba(255,46,147,0.14), transparent 36%)",
        checkers:
          `linear-gradient(45deg, ${INK}12 25%, transparent 25%, transparent 75%, ${INK}12 75%), linear-gradient(45deg, ${INK}12 25%, transparent 25%, transparent 75%, ${INK}12 75%)`,
        stripes: `repeating-linear-gradient(45deg, ${INK}14 0 8px, transparent 8px 16px)`,
        dots: `radial-gradient(${INK}20 1.6px, transparent 1.7px)`,
        "rainbow-strip":
          "linear-gradient(90deg, #FF4D2E 0 20%, #FFC53D 20% 40%, #C7FF3D 40% 60%, #22E0E8 60% 80%, #FF2E93 80% 100%)",
      },
      backgroundSize: {
        checkers: "24px 24px",
        dots: "18px 18px",
      },
      animation: {
        "pulse-glow": "pulse-glow 2.8s ease-in-out infinite",
        scan: "scan 3.2s linear infinite",
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 4s linear infinite",
        marquee: "marquee 28s linear infinite",
        "marquee-reverse": "marquee-reverse 28s linear infinite",
        wobble: "wobble 5s ease-in-out infinite",
        "spin-slow": "spin 14s linear infinite",
        "bounce-soft": "bounce-soft 2.6s ease-in-out infinite",
        "sticker-pop": "sticker-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "0.72", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.025)" },
        },
        scan: {
          "0%": { transform: "translateY(-110%)" },
          "100%": { transform: "translateY(110%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        wobble: {
          "0%, 100%": { transform: "rotate(-2.5deg)" },
          "50%": { transform: "rotate(2.5deg)" },
        },
        "bounce-soft": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "sticker-pop": {
          "0%": { transform: "scale(0.6) rotate(-12deg)", opacity: "0" },
          "100%": { transform: "scale(1) rotate(var(--sticker-rotate, -4deg))", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
