/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111827',
        sand: '#f5efe6',
        moss: '#14532d',
        coral: '#b91c1c',
        ember: '#9a3412',
        skywash: '#dbeafe',
        night: '#0f172a'
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 20px 60px rgba(15, 23, 42, 0.08)'
      },
      backgroundImage: {
        grain:
          'radial-gradient(circle at top left, rgba(255,255,255,0.9), transparent 32%), radial-gradient(circle at 80% 20%, rgba(219,234,254,0.7), transparent 25%), radial-gradient(circle at 50% 100%, rgba(245,239,230,0.8), transparent 30%)'
      }
    }
  },
  plugins: []
};
