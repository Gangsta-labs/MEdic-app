/** @type {import('tailwindcss').Config} */
export default {
  // Scan HTML/JSX for class names to generate utilities
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

