/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        board: {
          light: '#f0d9b5',
          dark: '#b58863',
          woodLight: '#d2b48c',
          woodDark: '#8b5a2b',
          neonLight: '#2a2a35',
          neonDark: '#1a1a24'
        }
      }
    },
  },
  plugins: [],
}
