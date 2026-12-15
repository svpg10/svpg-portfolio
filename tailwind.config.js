/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0C0C0C',
        bone: '#EFE6D8',
        clay: '#E27657',
        ember: '#F0653F',
        amber: '#E0A93B',
        oxblood: '#6E2418',
      },
      fontFamily: {
        kanit: ['Kanit', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
