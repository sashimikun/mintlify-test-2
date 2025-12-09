/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'journal-bg': '#2c2c2c', // Dark background for the app
        'paper-bg': '#fdfbf7',   // Off-white paper color
        'line-color': '#e5e5e5', // Light grey for lines
        'accent-gold': '#d4af37', // Gold for binding or accents
      },
      fontFamily: {
        'handwriting': ['"Courier New"', 'Courier', 'monospace'], // Placeholder for handwriting look
        'serif': ['"Times New Roman"', 'Times', 'serif'],
      },
      boxShadow: {
        'book': '0 10px 20px rgba(0,0,0,0.19), 0 6px 6px rgba(0,0,0,0.23)',
        'page-left': 'inset -10px 0 20px -10px rgba(0,0,0,0.1)',
        'page-right': 'inset 10px 0 20px -10px rgba(0,0,0,0.1)',
      }
    },
  },
  plugins: [],
}
