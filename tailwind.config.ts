import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        carbon: "#050505",
        obsidian: "#0b0b0d",
        graphite: "#16171a",
        platinum: "#e8e2d7",
        silver: "#b9b9bd",
        gold: "#c79b55",
        ember: "#a12821"
      },
      boxShadow: {
        premium: "0 28px 90px rgba(0, 0, 0, 0.55)",
        glow: "0 0 32px rgba(199, 155, 85, 0.2)"
      },
      backgroundImage: {
        "radial-gold":
          "radial-gradient(circle at 50% 0%, rgba(199,155,85,0.22), transparent 42%)",
        "metal-line":
          "linear-gradient(90deg, transparent, rgba(232,226,215,0.72), transparent)"
      }
    }
  },
  plugins: []
};

export default config;
