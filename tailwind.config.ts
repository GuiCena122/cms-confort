import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0A1628",
          light: "#132240",
          dark: "#060F1C",
        },
        gold: {
          DEFAULT: "#C8963E",
          light: "#D4A854",
          dark: "#A8782A",
        },
        surface: {
          DEFAULT: "#F9F8F6",
          white: "#FFFFFF",
          gray: "#F2F1EF",
        },
        muted: {
          DEFAULT: "#6B7280",
          light: "#9CA3AF",
          dark: "#4B5563",
        },
        airbnb: "#FF5A5F",
        whatsapp: "#25D366",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "14px",
        btn: "12px",
        input: "10px",
      },
      minHeight: {
        touch: "44px",
      },
      spacing: {
        "18": "4.5rem",
        "88": "22rem",
      },
    },
  },
  plugins: [],
};

export default config;
