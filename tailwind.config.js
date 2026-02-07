/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'security-dark': '#0f172a',
        'security-blue': '#0ea5e9',
        'security-green': '#10b981',
        'security-red': '#ef4444',
        'security-yellow': '#f59e0b',
      },
    },
  },
  plugins: [],
};
