/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'comic-yellow': '#FFD700',
        'comic-red': '#FF4136',
        'comic-blue': '#0074D9',
        'comic-black': '#111111',
        'comic-paper': '#F4F4F0',
        'comic-gray': '#AAAAAA',
      },
      fontFamily: {
        'comic-heading': ['"Bangers"', 'cursive'],
        'comic-body': ['"Comic Neue"', 'cursive', 'sans-serif'],
      },
      boxShadow: {
        'comic-hard': '6px 6px 0px 0px #111111',
        'comic-hard-sm': '3px 3px 0px 0px #111111',
        'comic-hard-lg': '10px 10px 0px 0px #111111',
      },
      borderWidth: {
        '3': '3px',
        '5': '5px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shake': 'shake 0.5s cubic-bezier(.36,.07,.19,.97) both',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shake: {
          '10%, 90%': { transform: 'translate3d(-1px, 0, 0)' },
          '20%, 80%': { transform: 'translate3d(2px, 0, 0)' },
          '30%, 50%, 70%': { transform: 'translate3d(-4px, 0, 0)' },
          '40%, 60%': { transform: 'translate3d(4px, 0, 0)' },
        }
      }
    },
  },
  plugins: [],
}

