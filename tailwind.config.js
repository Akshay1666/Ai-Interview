/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef6ff',
          100: '#d9ebff',
          500: '#2878ff',
          600: '#155ee7',
          700: '#124abc',
        },
        accent: {
          400: '#9f7aea',
          500: '#7c3aed',
        },
        surface: {
          900: '#0b1020',
          800: '#11172a',
          700: '#1d2540',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 24px 80px rgba(40, 120, 255, 0.28)',
      },
    },
  },
  plugins: [],
};
