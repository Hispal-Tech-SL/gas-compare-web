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
          50: '#e6fdf5',
          100: '#c2f9e4',
          200: '#9ef5d3',
          300: '#7af1c2',
          400: '#56edb1',
          500: '#3DDC84',  // Color principal del icono
          600: '#32b86d',
          700: '#279456',
          800: '#1c703f',
          900: '#114c28',
        },
        accent: {
          50: '#fff5e6',
          100: '#ffe7c2',
          200: '#ffd99e',
          300: '#ffcb7a',
          400: '#ffbd56',
          500: '#FFB038',  // Naranja complementario
          600: '#e69a2d',
          700: '#cc8522',
          800: '#b36f17',
          900: '#99590c',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'bounce-slow': 'bounce 3s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
