/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./client/index.html",
    "./client/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'spooky-black': '#0a0a0a',
        'spooky-purple': '#6b21a8',
        'spooky-purple-light': '#9333ea',
        'neon-green': '#39ff14',
        'neon-orange': '#ff6600',
        'ghost-gray': '#1a1a1a',
      },
      fontFamily: {
        'retro': ['"Courier New"', 'monospace'],
      },
      borderWidth: {
        '3': '3px',
      },
    },
  },
  plugins: [],
}
