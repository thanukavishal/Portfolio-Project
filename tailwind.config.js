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
          navy: '#11145C',
          'navy-dark': '#0c0e40',
          'navy-deep': '#070928',
          indigo: '#181e6e',
          steel: '#233066',
          teal: '#16C7B5',
          'teal-light': '#24e0cc',
          'teal-soft': '#EAF8F7',
          canvas: '#F5F7FC',
          surface: '#FFFFFF',
          card: '#FFFFFF',
          slate: '#27324A',
          border: '#E6EAF3',
          'text-main': '#11145C',
          'text-body': '#27324A',
          'text-muted': '#64748B',
        }
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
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
