// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'appdost-primary': '#4f46e5', // A strong blue/indigo color for branding
        'appdost-secondary': '#374151', // Dark grey for text
        'appdost-bg': '#f9fafb', // Light grey background
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}