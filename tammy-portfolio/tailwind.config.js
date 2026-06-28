/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      maxWidth: { content: '1700px' },
      colors: {
        card: 'color-mix(in srgb, var(--mc-1, #b8cce0) 6%, #fefefe)',
        primary: '#1a1a1a',
        muted: '#555555',
        accent: '#7ba7c9',
        'accent-light': '#a8c8e0',
        'mac-bg': '#fcfcfc',
        greenish: '#a3b8a8',
        macaron: {
          orange: '#f0b27a',
          pink: '#e8b8b8',
          mint: '#a8cfbe',
          blue: '#b8cce0',
          yellow: '#f2dca5',
          purple: '#d4c4e8',
        },
      },
      fontFamily: {
        sans: ['"Inter"', '"Noto Sans SC"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'float-up': 'floatUp 0.6s ease-out forwards',
        'float': 'float 4s ease-in-out infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'float-slower': 'float 8s ease-in-out infinite',
        'wiggle': 'wiggle 3s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'spin-slow': 'spinSlow 8s linear infinite',
        'gradient-flow': 'gradientFlow 12s ease infinite',
      },
      keyframes: {
        floatUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(3deg)' },
          '75%': { transform: 'rotate(-3deg)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.2' },
          '50%': { opacity: '0.35' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        gradientFlow: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
    },
  },
  plugins: [],
}
