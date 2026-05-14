import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        dolp: {
          black: "#060606",
          graphite: "#111315",
          panel: "#17191d",
          gold: "#d6ad55",
          amber: "#f2c66d",
          risk: "#d86b5b"
        }
      }
    }
  },
  plugins: []
};
export default config;
