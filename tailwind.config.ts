import type { Config } from "tailwindcss";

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
        portal: {
          terracotta: "#C96442",
          "terracotta-dark": "#B5532F",
          sand: "#A99A6B",
          cream: "#F7F4EC",
          paper: "#FFFDF8",
          ink: "#28241D",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "Fraunces", "serif"],
      },
      boxShadow: {
        glow: "0 10px 34px rgba(70, 55, 30, 0.10)",
        "glow-strong": "0 20px 60px rgba(70, 55, 30, 0.16)",
        violet: "0 10px 34px rgba(70, 55, 30, 0.10)",
      },
      backgroundImage: {
        "space-noise":
          "radial-gradient(circle at 15% 15%, rgba(201,100,66,0.10), transparent 28%), radial-gradient(circle at 85% 20%, rgba(169,154,107,0.12), transparent 30%), radial-gradient(circle at 50% 100%, rgba(201,100,66,0.06), transparent 36%)",
      },
      animation: {
        "pulse-glow": "pulse-glow 2.8s ease-in-out infinite",
        scan: "scan 3.2s linear infinite",
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 4s linear infinite",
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
      },
    },
  },
  plugins: [],
};

export default config;
