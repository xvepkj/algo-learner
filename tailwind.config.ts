import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          50: "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81",
        },
        algo: {
          comparing: "#f59e0b",
          sorted: "#10b981",
          active: "#6366f1",
          default: "#94a3b8",
          pivot: "#ef4444",
          found: "#10b981",
          visited: "#8b5cf6",
          path: "#06b6d4",
          current: "#f59e0b",
        },
      },
    },
  },
  plugins: [],
};
export default config;
