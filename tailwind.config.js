/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        notion: {
          bg: '#FFFFFF',
          sidebar: '#F7F7F5',
          card: '#FFFFFF',
          border: '#E8E8E6',
          hover: '#EFEFEF',
          text: '#2F2E2C',
          muted: '#787774',
          dark: {
            bg: '#191919',
            sidebar: '#202020',
            card: '#262626',
            border: '#333333',
            hover: '#2E2E2E',
            text: '#EDEDED',
            muted: '#9B9A97'
          }
        }
      },
      boxShadow: {
        'subtle': '0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)',
        'premium': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'modal': '0 20px 40px -15px rgba(0, 0, 0, 0.15)',
      }
    },
  },
  plugins: [],
};
