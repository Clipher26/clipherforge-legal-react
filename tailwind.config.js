/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#06133d',
        brandBlue: '#0055ff',
        brandOrange: '#ff5500',
        brandAmber: '#ffaa00',
      },
    },
  },
  plugins: [],
}
