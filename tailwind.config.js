/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          900: '#1e3a8a',
        },
        dark: {
          100: '#1a1a2e',
          200: '#16213e',
          300: '#0f3460',
        },
        accent: {
          pink: '#e91e63',
          purple: '#9c27b0',
          gold: '#ffd700',
        }
      },
      fontFamily: {
        'game': ['Orbitron', 'monospace'],
        'story': ['Crimson Text', 'serif'],
      }
    },
  },
  plugins: [],
}
