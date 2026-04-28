import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f4fbf7",
          100: "#dcf3e5",
          500: "#248a52",
          600: "#1b6f41",
          700: "#145533"
        }
      }
    }
  },
  plugins: []
} satisfies Config;
