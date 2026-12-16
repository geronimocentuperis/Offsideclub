/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0B1117',
          surface: '#121A22',
          mint: '#7AD3B1',
          teal: '#4DC0C4',
          cyan: '#36B0D9',
        },
      },
    },
  },
  plugins: [],
};
