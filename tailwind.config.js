/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        blush: {
          50: "#fff5f7",
          100: "#ffe8ee",
          200: "#ffd4e0",
          300: "#ffbcce",
          400: "#f7a4bd",
          500: "#e784a3",
        },
        rose: {
          deep: "#b85c7e",
        },
        plum: "#6e3a52",
        cream: {
          DEFAULT: "#fbf6ee",
          deep: "#f5ecdc",
        },
        gold: {
          DEFAULT: "#c9a86b",
          soft: "#d9bf8c",
        },
        ink: {
          DEFAULT: "#2a1a23",
          soft: "#4d3741",
        },
      },
      fontFamily: {
        script: ['"Pinyon Script"', '"Parisienne"', "cursive"],
        display: ['"Italiana"', '"Cormorant Garamond"', "serif"],
        body: ['"Cormorant Garamond"', "Georgia", "serif"],
      },
      animation: {
        "rotate-slow": "rotate-slow 60s linear infinite",
        "scroll-line": "scroll-line 2.4s ease-in-out infinite",
      },
      keyframes: {
        "rotate-slow": { to: { transform: "rotate(360deg)" } },
        "scroll-line": {
          "0%": { transform: "translateY(-100%)" },
          "60%, 100%": { transform: "translateY(100%)" },
        },
      },
    },
  },
  plugins: [],
};
