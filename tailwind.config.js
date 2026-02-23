/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#FAF8F3", // Light Cream
        text: "#1C1F2E", // Deep Navy
        gold: "#C6A75E", // Accent Gold
        secondary: "#F4EFE6", // Soft Beige
      },
      fontFamily: {
        serif: ['"Playfair Display"', "serif"],
        sans: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
};
