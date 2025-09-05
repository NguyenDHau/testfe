/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1CA8CB",
        dark: "#113D48",
        "dark-light": "#0D0D0C",
        gray: "#6E7070",
        "gray-light": "#888C97",
        "gray-border": "#E1E4E5",
        "light-blue": "#E9F6F9",
        orange: "#FFA944",
        "orange-light": "#E35734",
      },
      fontFamily: {
        manrope: ["Manrope", "sans-serif"],
        inter: ["Inter", "sans-serif"],
        montez: ["Montez", "cursive"],
      },
      fontSize: {
        hero: ["80px", { lineHeight: "1.18", fontWeight: "700" }],
        h2: ["48px", { lineHeight: "1.327", fontWeight: "700" }],
        h3: ["24px", { lineHeight: "1.417", fontWeight: "600" }],
        h4: ["24px", { lineHeight: "1.417", fontWeight: "600" }],
        h5: ["24px", { lineHeight: "1.5", fontWeight: "500" }],
        decorative: ["40px", { lineHeight: "1", fontWeight: "400" }],
      },
      spacing: {
        18: "4.5rem",
        88: "22rem",
        128: "32rem",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "3rem",
      },
      boxShadow: {
        "tour-card": "0px 20px 20px 0px rgba(204, 204, 204, 0.25)",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
