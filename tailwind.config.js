// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    // This line tells Tailwind to look in all files under src/
    // that have .js, .jsx, .ts, or .tsx extensions
    "./src/**/*.{js,jsx,ts,tsx}", 
  ],
  theme: {
    extend: {},
  },
  plugins: [],

}  
