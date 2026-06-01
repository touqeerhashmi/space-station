/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          900: '#0B0D17',
          800: '#15192B',
          700: '#1E2440',
        },
        neon: {
          blue: '#00F0FF',
          purple: '#B026FF',
        }
      },
      backgroundImage: {
        'space-gradient': 'radial-gradient(circle at top, #1E2440 0%, #0B0D17 100%)',
      }
    },
  },
  plugins: [],
}
