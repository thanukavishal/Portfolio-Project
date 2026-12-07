/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        palette: {
          navy: '#F1F5F9',
          'navy-dark': '#080B14',
          'navy-deep': '#060810',
          indigo: '#101625',
          steel: '#1B2636',
          teal: '#24D6C4',
          'teal-light': '#4AE8D8',
          'teal-soft': 'rgba(36, 214, 196, 0.12)',
          canvas: '#080B14',
          surface: '#101625',
          card: '#101625',
          slate: '#9BA8B8',
          border: '#1B2636',
          'text-main': '#F1F5F9',
          'text-body': '#9BA8B8',
          'text-muted': '#64748B',
        }
      },
      fontFamily: {
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        'fade-in': 'fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      }
    },
  },
  plugins: [],
}
