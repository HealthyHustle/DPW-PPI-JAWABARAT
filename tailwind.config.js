/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFFCF7',
        creamSoft: '#FFF4DF',
        amberSoft: '#FFE7A3',
        orangeSec: '#FFB52E',
        orangePri: '#FF8A00',
        ink: '#242424',
        muted: '#777777',
        goldBorder: '#F2DCA5',
        footerDark: '#1E2028',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 20px 50px -15px rgba(36, 36, 36, 0.08), 0 8px 20px -8px rgba(255, 138, 0, 0.1)',
        card: '0 14px 36px -10px rgba(36, 36, 36, 0.07)',
        pill: '0 10px 26px -6px rgba(255, 138, 0, 0.36)',
      },
    },
  },
  plugins: [],
};
