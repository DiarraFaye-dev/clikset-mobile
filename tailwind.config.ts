import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#25285a",
        secondary: "#0f1f3d",
        action: "#2563eb",
        "action-light": "#60a5fa",
        "bg-light": "#f3f7ff",
        "text-muted": "#5b6b82",
        "border-light": "#e1e8f5",
        placeholder: "#94a3b8",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        nunito: ["var(--font-nunito)"],
      },
    },
  },
  plugins: [],
};

export default config;
