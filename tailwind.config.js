/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#f4edde',
        'paper-2': '#ece1c9',
        panel: '#fbf7ec',
        ink: { DEFAULT: '#2a1e14', 2: '#5f4c3c' },
        green: { DEFAULT: '#6b2b33', dark: '#4c1d24' },
        red: '#b4553c',
        gold: '#e8d3b0',
        line: { DEFAULT: '#e0d2c2', strong: '#c4b09a' },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Karla', '"Helvetica Neue"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        'meals-appear': {
          from: { opacity: '0', transform: 'translateY(2rem)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-down': {
          from: { opacity: '0', transform: 'translateY(-2rem)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        bump: {
          '0%': { transform: 'scale(1)' },
          '10%': { transform: 'scale(0.9)' },
          '30%': { transform: 'scale(1.1)' },
          '50%': { transform: 'scale(1.15)' },
          '100%': { transform: 'scale(1)' },
        },
        kenburns: {
          '0%': { transform: 'scale(1) translateY(0)' },
          '100%': { transform: 'scale(1.12) translateY(-1.5%)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'meals-appear': 'meals-appear 0.9s ease-out forwards',
        'slide-down': 'slide-down 300ms ease-out forwards',
        bump: 'bump 300ms ease-out',
        kenburns: 'kenburns 22s ease-in-out infinite alternate',
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
};
