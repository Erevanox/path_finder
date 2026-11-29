import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#26362a",
        panel: "#ffffff",
        line: "#dce4d9",
        mint: "#a3b18a",
        accent: "#c7794e",
        "accent-soft": "#fbf0e9",
      },
      fontFamily: {
        sans: ["Nunito Sans", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
