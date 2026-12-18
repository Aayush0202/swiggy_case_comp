/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF6A1A',
          50: '#FFF4ED',
          100: '#FFE6D5',
          500: '#FF6A1A',
          600: '#E8550A',
        },
        dark: '#1F1F1F',
        success: '#1BA672',
        surface: '#F6F6F8',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
      },
      boxShadow: {
        card: '0 2px 12px rgba(31, 31, 31, 0.06)',
        float: '0 8px 24px rgba(31, 31, 31, 0.14)',
      },
    },
  },
  plugins: [],
}

