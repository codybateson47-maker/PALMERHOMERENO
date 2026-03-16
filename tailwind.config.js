/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#096555',
          50: '#e6f5f2',
          100: '#b3e0d8',
          200: '#80cbbd',
          300: '#4db6a3',
          400: '#1aa188',
          500: '#096555',
          600: '#075a4c',
          700: '#064f43',
          800: '#04443a',
          900: '#033931',
        },
        accent: {
          DEFAULT: '#31dcba',
          50: '#e6fcf8',
          100: '#b3f7eb',
          200: '#80f2de',
          300: '#4dedd1',
          400: '#31dcba',
          500: '#2ac4a6',
          600: '#23ac92',
          700: '#1c947e',
          800: '#157c6a',
          900: '#0e6456',
        },
        highlight: {
          DEFAULT: '#ffcb00',
          50: '#fffbe6',
          100: '#fff4b3',
          200: '#ffed80',
          300: '#ffe64d',
          400: '#ffdf1a',
          500: '#ffcb00',
          600: '#e6b700',
          700: '#cca300',
          800: '#b38f00',
          900: '#997b00',
        },
      },
    },
  },
  plugins: [],
};
