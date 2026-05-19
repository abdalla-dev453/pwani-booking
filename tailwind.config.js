/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        ocean: '#0EA5E9',
        sand: '#FDE68A',
        coral: '#FB7185',
        sunset: '#F97316',
        deep: '#082F49',
      },

      boxShadow: {
        card: '0 10px 25px rgba(0,0,0,0.08)',
      },

      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },

  plugins: [],
}