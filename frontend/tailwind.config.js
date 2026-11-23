/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          light: '#FFFFFF',
          dark: '#090A0F',
        },
        surface: {
          light: '#F8FAFC',
          dark: '#11131A',
        },
        border: {
          light: '#E2E8F0',
          dark: '#1E2330',
        },
        brand: {
          blue: '#0284C7',
          'blue-hover': '#0369A1',
          'blue-dark': '#38BDF8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
