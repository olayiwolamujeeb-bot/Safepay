/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Manrope', 'sans-serif'],
      },
      colors: {
        safepay: {
          50: '#f3f8ff',
          100: '#dcecff',
          500: '#2f6fe5',
          700: '#1f4aa8',
          900: '#0f2e6b',
        },
      },
    },
  },
  plugins: [],
}