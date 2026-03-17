import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        shell: "#101318",
        screen: "#081b2b",
        neon: "#4cc9ff",
        good: "#6eff9d",
        danger: "#ff5c7a"
      }
    }
  },
  plugins: []
};

export default config;
