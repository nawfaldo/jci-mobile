/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
        },
        earth: {
          50: '#faf8f1',
          100: '#f5f0dc',
          200: '#e9ddb8',
          300: '#dcc68d',
          400: '#cfac64',
          500: '#c49647',
          600: '#b67f3b',
          700: '#976333',
          800: '#7b502f',
          900: '#654329',
          950: '#372214',
        },
      },
      fontFamily: {
        sans: ['Inter'],
      },
    },
  },
  plugins: [],
};
