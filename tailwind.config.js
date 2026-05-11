/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 28px 80px rgba(92, 55, 64, 0.13)',
        button: '0 16px 34px rgba(92, 55, 64, 0.12)',
      },
      colors: {
        petal: '#fbf4f1',
        blush: '#ead2d8',
        rosewood: '#9c5367',
        ink: '#2f2729',
        sage: '#8ea99b',
        champagne: '#ffe1eb',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
