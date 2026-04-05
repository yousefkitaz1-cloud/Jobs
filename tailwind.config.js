/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        dark: {
          100: '#1e1e2e',
          200: '#16161f',
          300: '#0f0f13',
          400: '#2a2a3e',
        }
      }
    },
  },
  plugins: [],
}