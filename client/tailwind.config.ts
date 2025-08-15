import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(210, 16%, 30%)", // dark grey
        input: "hsl(210, 15%, 20%)", // deep grey-blue
        ring: "hsl(180, 70%, 30%)", // darker teal
        background: "hsl(210, 20%, 12%)", // very dark background
        foreground: "hsl(210, 30%, 90%)", // off-white

        primary: {
          DEFAULT: "hsl(192, 85%, 40%)", // deep ocean blue
          foreground: "hsl(0, 0%, 100%)",
        },
        secondary: {
          DEFAULT: "hsl(28, 90%, 40%)", // dark warm orange
          foreground: "hsl(0, 0%, 100%)",
        },
        destructive: {
          DEFAULT: "hsl(0, 72%, 40%)", // darker red
          foreground: "hsl(0, 0%, 100%)",
        },
        muted: {
          DEFAULT: "hsl(210, 16%, 18%)", // dark grey-blue
          foreground: "hsl(210, 10%, 60%)",
        },
        accent: {
          DEFAULT: "hsl(150, 60%, 35%)", // deep green
          foreground: "hsl(0, 0%, 100%)",
        },
        popover: {
          DEFAULT: "hsl(210, 20%, 14%)",
          foreground: "hsl(210, 30%, 90%)",
        },
        card: {
          DEFAULT: "hsl(210, 18%, 16%)",
          foreground: "hsl(210, 30%, 90%)",
        },

        "chat-bubble": {
          user: "hsl(192, 85%, 40%)", // darker blue
          "user-foreground": "hsl(0, 0%, 100%)",
          bot: "hsl(210, 16%, 18%)", // dark grey bubble
          "bot-foreground": "hsl(210, 20%, 85%)",
        },

        sidebar: {
          DEFAULT: "hsl(210, 18%, 16%)", // dark background
          foreground: "hsl(210, 30%, 85%)",
          primary: "hsl(192, 85%, 40%)",
          "primary-foreground": "hsl(0, 0%, 100%)",
          accent: "hsl(28, 90%, 40%)",
          "accent-foreground": "hsl(0, 0%, 100%)",
          border: "hsl(210, 16%, 30%)",
          ring: "hsl(180, 70%, 30%)",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
