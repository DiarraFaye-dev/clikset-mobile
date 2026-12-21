/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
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
    },
  },
  plugins: [],
};
