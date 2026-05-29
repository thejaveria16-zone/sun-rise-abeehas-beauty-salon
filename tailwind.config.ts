import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        sunrise: {
          primary: "#D4A373",
          secondary: "#FAEDCD",
          accent: "#E9C46A",
          ink: "#3A2E2A",
          paper: "#FFF8F3",
          rose: "#C47A8A",
          sage: "#7F8F78"
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      boxShadow: {
        luxury: "0 24px 70px rgba(58, 46, 42, 0.13)",
        glow: "0 18px 60px rgba(212, 163, 115, 0.35)"
      },
      backgroundImage: {
        "rose-gold": "linear-gradient(135deg, #D4A373 0%, #E9C46A 45%, #C47A8A 100%)",
        "soft-radial": "radial-gradient(circle at top left, rgba(233, 196, 106, .26), transparent 34%), radial-gradient(circle at 85% 20%, rgba(196, 122, 138, .18), transparent 28%)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" }
        }
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 4s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
