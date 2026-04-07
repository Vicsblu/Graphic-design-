/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: '#E8C547',
        dark:   '#0A0A0A',
        light:  '#F5F2EC',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        mono:    ['"DM Mono"', '"Courier New"', 'monospace'],
        sans:    ['"Outfit"', '"Helvetica Neue"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
