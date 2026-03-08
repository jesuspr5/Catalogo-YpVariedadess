/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'menta': '#bcf4d4',
        'menta-dark': '#a3e4c0', // Un tono más oscuro para los hover
      },
    },
  },
  plugins: [],
}