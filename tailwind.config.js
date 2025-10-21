/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'space-dark': '#0a0a1f',
        'space-purple': '#2d1b69',
        'halloween-orange': '#ff6600',
        'halloween-yellow': '#ffaa00',
      },
    },
  },
  plugins: [],
}
