/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Be Vietnam Pro"', '"Segoe UI"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Noto Serif"', '"Segoe UI"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        floatUp: {
          '0%': { opacity: '1', transform: 'translate(-50%, 0) scale(0.95)' },
          '30%': { opacity: '1', transform: 'translate(-50%, -18px) scale(1.1)' },
          '100%': { opacity: '0', transform: 'translate(-50%, -44px) scale(0.95)' },
        },
        hitShake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-6px)' },
          '40%': { transform: 'translateX(6px)' },
          '60%': { transform: 'translateX(-4px)' },
          '80%': { transform: 'translateX(4px)' },
        },
        attackPulse: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.07)' },
        },
      },
      animation: {
        'float-up': 'floatUp 0.9s ease-out forwards',
        'hit-shake': 'hitShake 0.35s ease-in-out',
        'attack-pulse': 'attackPulse 0.35s ease-in-out',
      },
    },
  },
  plugins: [],
};
