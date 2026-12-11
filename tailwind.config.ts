import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: { 950: "#070D1D", 900: "#0B132B", 800: "#121E3F", 700: "#1C2B54" },
        charcoal: "#14110F",
        gold: { 300: "#F2DC91", 400: "#E5C55C", 500: "#D4AF37", 600: "#B59024" },
        saffron: { 400: "#EE954E", 500: "#E07A2B", 600: "#C26118" },
        ivory: { 50: "#FDFBF7", 100: "#FAF6F0", 200: "#F2EAE0" }
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
export default config;
