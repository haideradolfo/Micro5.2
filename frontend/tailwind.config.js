/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        terracotta: {
          50:  '#fdf4f0',
          100: '#fbe4d8',
          200: '#f6c9b1',
          400: '#d96332',
          500: '#c1440e',
          600: '#a33a0b',
          700: '#8a3009',
        },
        cream: {
          50:  '#fefcf7',
          100: '#fdf6ec',
          200: '#f9edd8',
          300: '#f3dbb8',
        },
        olive: {
          400: '#7a8f4a',
          500: '#5c6b3a',
          600: '#4a5530',
          700: '#3a4226',
        },
        mahogany: {
          800: '#3d2318',
          900: '#2c1810',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
