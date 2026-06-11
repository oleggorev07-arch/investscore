import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17211c",
        muted: "#66746d",
        line: "#dce5df",
        paper: "#f7faf8",
        accent: "#176b54",
        warning: "#b7791f",
        danger: "#b42318"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(23, 33, 28, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
