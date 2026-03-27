/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f4f7f4',
          100: '#e1ede1',
          200: '#c3d9c3',
          300: '#a1bdac',
          400: '#7fa38a',
          500: '#62876d',
          600: '#4d6b56',
          700: '#405646',
          800: '#354639',
          900: '#2d3b31',
        },
      },
      fontFamily: {
        playfair: ['var(--font-playfair)', 'serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}