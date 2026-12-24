/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        arang: '#17120f',
        santan: { DEFAULT: '#f6f1e8', 2: '#ece4d5' },
        cili: { DEFAULT: '#9c2f1c', dark: '#7c2314' },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"DM Sans"', '"Helvetica Neue"', 'sans-serif'],
      },
      keyframes: {
        'zoom-in': {
          from: { transform: 'scale(1)' },
          to: { transform: 'scale(1.15)' },
        },
        progress: {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(1rem)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'zoom-in': 'zoom-in 7s ease-in-out infinite alternate',
        progress: 'progress 5s linear both',
        'fade-up': 'fade-up 0.8s ease-out both',
      },
    },
  },
  plugins: [],
};
