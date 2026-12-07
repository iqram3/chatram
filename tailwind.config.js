/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#ecfdf5',
          500: '#10a37f',
          600: '#0d8a6a',
        },
        dark: {
          bg: '#0d0d0d',
          panel: '#171717',
          hover: '#212121',
          border: '#2f2f2f',
          input: '#2f2f2f',
          text: '#ececec',
          muted: '#8e8e8e',
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      }
    },
  },
  plugins: [],
}