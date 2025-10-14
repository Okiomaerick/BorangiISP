/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        'blink': 'blink 0.8s steps(2, start) infinite',
        'bounce-top': 'bounce-top 0.9s both',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        'bounce-top': {
          '0%': { transform: 'translateY(-45px)', 'animation-timing-function': 'ease-in', opacity: '1' },
          '24%': { opacity: '1' },
          '40%': { transform: 'translateY(-24px)', 'animation-timing-function': 'ease-in' },
          '65%': { transform: 'translateY(-12px)', 'animation-timing-function': 'ease-in' },
          '82%': { transform: 'translateY(-6px)', 'animation-timing-function': 'ease-in' },
          '93%': { transform: 'translateY(-4px)', 'animation-timing-function': 'ease-in' },
          '25%, 55%, 75%, 87%': { transform: 'translateY(0px)', 'animation-timing-function': 'ease-out' },
          '100%': { transform: 'translateY(0px)', 'animation-timing-function': 'ease-out', opacity: '1' },
        },
      },
      colors: {
        // Primary colors
        'primary': {
          light: '#3b82f6',
          DEFAULT: '#2563eb',
          dark: '#1d4ed8',
        },
        // Dark theme colors
        'dark': {
          'primary': '#0f172a',
          'secondary': '#1e293b',
          'surface': '#1e1e2d',
          'text': {
            primary: '#f8fafc',
            secondary: '#94a3b8',
            muted: '#64748b',
          },
        },
        // Sapphire color palette
        'sapphire': {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        // Gold/Amber color palette
        'gold': {
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
}
