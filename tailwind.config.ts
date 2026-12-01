import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#FFFFFF",
        surface: "#F7F7F7",
        warm: "#F3F2EF",
        ink: "#111111",
        muted: "#777777",
        hairline: "#E5E5E5"
      },
      fontFamily: {
        sans: [
          "Inter",
          "Manrope",
          "Helvetica Neue",
          "Helvetica",
          "Arial",
          "sans-serif"
        ],
        serif: [
          "Cormorant Garamond",
          "Playfair Display",
          "Georgia",
          "Times New Roman",
          "serif"
        ]
      },
      letterSpacing: {
        brand: "0.24em",
        editorial: "0.14em"
      }
    }
  },
  plugins: []
};

export default config;
