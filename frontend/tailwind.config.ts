import type { Config } from "tailwindcss";

// Colors merged from tailwind.config.snippet.js -- unlocks /NN opacity
// variants on Axiom OS's semantic palette (bg-bear/5, border-accent/50...).
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#0A0C10",
        panel: "#12151B",
        "panel-raised": "#181C24",
        "panel-inset": "#0D1015",
        hair: "#262B35",
        "hair-strong": "#333A47",
        primary: "#E8EAED",
        muted: "#8A93A3",
        dim: "#545B68",
        accent: "#E8A33D",
        bull: "#4FD1A5",
        bear: "#F06464",
        neutral: "#8A93A3",
        "axis-founder": "#E8A33D",
        "axis-market": "#5EC8F2",
        "axis-idea": "#B084F0",
        "risk-critical": "#F06464",
        "risk-elevated": "#E8A33D",
        "risk-nominal": "#4A5261",
      },
    },
  },
  plugins: [],
};
export default config;
