/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Saira", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["Kode Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        ink: "#1a1a1a",
        soft: "#202020",
        panel: "#2d2d2d",
        "panel-raised": "#343434",
        "panel-border": "#3d3d3d",
        cyan: "#8b5cf6",
        mint: "#3b82f6",
        amber: "#ec4899",
        coral: "#ec4899",
      },
      boxShadow: {
        glow: "0 18px 48px rgba(139, 92, 246, 0.24)",
      },
    },
  },
  plugins: [],
};
