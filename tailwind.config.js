/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      screens: {
        desktop: '1400px',
      },
      colors: {
        royal: {
          red: '#EC102C',
          'red-hover': '#C80D25',
          'red-active': '#A80A1E',
          'red-edge': '#99081A',
          charcoal: '#374049',
          'charcoal-dark': '#23292F',
          black: '#111111',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        body: ['Manrope', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Barlow Condensed"', 'Inter', 'system-ui', 'sans-serif'],
        hero: ['"Barlow Condensed"', '"League Spartan"', 'system-ui', 'sans-serif'],
        nav: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
