/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'brand': {
          'primary': '#059669', // Strong Green
          'secondary': '#f0fdf4', // Light Green Background
          'dark': '#14532d', // Dark Green
        },
        'neutral': {
          '50': '#fafafa',
          '100': '#f5f5f5', // Main Page Background
          '200': '#e5e5e5', // Borders
          '300': '#d4d4d4',
          '700': '#404040', // Body Text
          '900': '#171717', // Headings
        },
        'danger': {
          '500': '#ef4444',
        }
      },
      borderRadius: {
        'none': '0',
        'sm': '0.125rem',
        'md': '0.375rem', // Our "boxy" default (6px)
        'lg': '0.5rem',
      },
    },
  },
  plugins: [],
}
