/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gov: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#006a4e', // Official Bangladesh Green
          800: '#00563f',
          900: '#033f2f',
          950: '#02261c',
        },
        bdred: {
          500: '#f42a41', // Official Bangladesh Red accent
          600: '#dc2626',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans Bengali', 'system-ui', 'sans-serif'],
        bengali: ['Noto Sans Bengali', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 6px 20px -4px rgba(15, 23, 42, 0.05)',
        'card-hover': '0 4px 10px rgba(15, 23, 42, 0.06), 0 16px 32px -8px rgba(0, 106, 78, 0.12)',
        float: '0 12px 36px -8px rgba(2, 38, 28, 0.18), 0 2px 6px rgba(15, 23, 42, 0.06)',
      },
    },
  },
  plugins: [],
};
