/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        valhalla: {
          dark: '#0f172a',
          card: '#1e293b',
          gold: '#eab308',
          accent: '#ef4444',
        }
      }
    },
  },
  plugins: [],
}