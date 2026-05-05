/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "Cambria", "Times New Roman", "serif"],
      },
      colors: {
        // Editorial bakery palette: warm ivory background, deep charcoal text, single warm rust accent.
        bone: {
          50: "#fbf6ec",
          100: "#f3e8d4",
          200: "#e6d3a8",
        },
        ink: {
          DEFAULT: "#1f1b16",
          soft: "#3a342c",
        },
        ember: {
          DEFAULT: "#b04a2a",
          dark: "#8a3820",
        },
      },
      letterSpacing: {
        widestest: "0.25em",
      },
    },
  },
  plugins: [],
};
