import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#2e7d32",
        leaf: "#e8f5e9",
        leaf2: "#c8e6c9",
        ink: "#1b3a24",
      },
    },
  },
  plugins: [],
};

export default config;