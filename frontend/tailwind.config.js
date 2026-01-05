// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        chatFade: "chatFade 6s ease-in-out infinite",
        chatBubblePop: "chatBubblePop 4s ease-in-out infinite",
        spinGlow: 'spinGlow 4s linear infinite',
      },
      keyframes: {
        spinGlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        chatFade: {
          '0%, 100%': { opacity: 0 },
          '50%': { opacity: 1 },
        },
        chatBubblePop: {
          '0%': { transform: 'scale(0.8)', opacity: 0 },
          '30%': { transform: 'scale(1.1)', opacity: 1 },
          '50%': { transform: 'scale(1)', opacity: 1 },
          '100%': { transform: 'scale(1)', opacity: 0.4 }
        },
      },
      screens:{
        'smaller-than-330': {'max': '330px'}
      }
    },
  },
  plugins: [],
}
