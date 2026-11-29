/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gov: {
          50: '#eef7f4',
          100: '#d5ece4',
          200: '#add9ca',
          300: '#7ac0aa',
          400: '#45a187',
          500: '#1f846b',
          600: '#0a7558',
          700: '#006a4e', // Official Bangladesh Green
          800: '#00533d',
          900: '#023b2c',
          950: '#04241b',
        },
        ink: {
          950: '#0b1310',
          900: '#14201b',
          700: '#33423c',
          500: '#5e6e67',
          400: '#86948e',
        },
        bdred: {
          500: '#da291c',
          600: '#c81e1e',
        },
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'Noto Sans Bengali', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'Noto Sans Bengali', 'system-ui', 'sans-serif'],
        bengali: ['Noto Sans Bengali', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
