/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          teal: '#2b8998',
          'teal-dark': '#1e616c',
          'teal-light': '#e6f4f6',
          gold: '#c5a059',
          'gold-dark': '#9e7d3b',
          'gold-light': '#f7f1e3',
          sand: '#FAF9f5',
          dark: '#1c242b',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        serif: ['var(--font-playfair)', 'serif'],
        script: ['var(--font-great-vibes)', 'cursive'],
      },
    },
  },
  plugins: [],
}
