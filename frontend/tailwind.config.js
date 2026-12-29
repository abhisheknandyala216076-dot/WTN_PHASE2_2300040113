/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF8F4',
        sand: '#F2EDE4',
        linen: '#E7E2D8',
        pine: {
          DEFAULT: '#1C2B26',
          light: '#2A3F38',
          dark: '#121C19',
        },
        terracotta: {
          DEFAULT: '#B86B43',
          hover: '#9F5834',
          soft: '#F5E8E0',
        },
        brass: '#C99A4E',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
