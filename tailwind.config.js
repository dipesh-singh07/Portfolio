/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        cream: '#F6F3EC',
        obsidian: '#0D1114',
        olive: '#242E25',
        slateBlue: '#1E2E3B',
        iceSky: '#E4ECEF',
        bronze: '#C8A27A',
        bronzeDark: '#9C7B52',
        chartreuse: '#D7E26A',
        ink: '#181C19',
      },
    },
  },
  plugins: [],
};
