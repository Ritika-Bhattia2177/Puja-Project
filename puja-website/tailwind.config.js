/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        saffron: {
          50: '#FFF5E6',
          100: '#FFECC0',
          200: '#FFE299',
          300: '#FFD966',
          400: '#FFC933',
          500: '#FF9D00',
          600: '#E67E00',
          700: '#CC6600',
          800: '#B35900',
          900: '#8B4513',
        },
        gold: {
          50: '#FFFEF5',
          100: '#FFFCE6',
          200: '#FFF9CC',
          300: '#FFF799',
          400: '#FFF066',
          500: '#FFE81F',
          600: '#E6C200',
          700: '#CC9500',
          800: '#996600',
          900: '#664400',
        },
        spiritual: {
          light: '#FFF5E6',
          main: '#FF9D00',
          dark: '#CC6600',
        }
      },
      fontFamily: {
        sans: ['Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Georgia', 'serif'],
        display: ['Inter', 'sans-serif'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      animation: {
        'blob': 'blob 7s infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
      boxShadow: {
        'glow': '0 0 20px rgba(255, 157, 0, 0.4)',
        'glow-lg': '0 0 30px rgba(255, 157, 0, 0.6)',
      },
      backdropFilter: {
        'none': 'none',
        'blur': 'blur(10px)',
      },
    },
  },
  plugins: [],
}
