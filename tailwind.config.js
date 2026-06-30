/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        crisis: {
          red: '#FF3B30',
          redDim: '#7A1F1A',
          orange: '#FF8A00',
          amber: '#FFC53D',
          blue: '#3B9EFF',
          green: '#34D399',
          dark: '#06080C',
          card: '#0E1218',
          card2: '#131822',
          border: '#1C232E',
          borderLight: '#262E3C',
          mute: '#5A6478',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}