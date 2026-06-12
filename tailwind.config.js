/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "Segoe UI", "sans-serif"],
        display: ["Space Grotesk", "Segoe UI", "sans-serif"]
      },
      backgroundImage: {
        app: "radial-gradient(circle at top right, #dbeafe 0%, #f8fafc 45%, #eef2ff 100%)"
      }
    },
  },
  plugins: [],
}

