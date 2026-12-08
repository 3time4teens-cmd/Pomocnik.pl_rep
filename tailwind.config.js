/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: {
          50: '#FDFBF6',
          100: '#FAF6EC',
          200: '#F3ECDB',
        },
        ink: {
          50: '#F4F6F9',
          200: '#C9D2DF',
          400: '#6B7A90',
          600: '#3D4C63',
          800: '#22314A',
          900: '#16233A',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(22, 35, 58, 0.06), 0 4px 14px rgba(22, 35, 58, 0.06)',
        'card-hover':
          '0 2px 4px rgba(22, 35, 58, 0.08), 0 10px 26px rgba(22, 35, 58, 0.12)',
      },
    },
  },
  plugins: [],
};
