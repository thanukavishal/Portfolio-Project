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
          navy: '#FFFFFF',
          'navy-dark': '#080B1A',
          'navy-deep': '#050713',
          indigo: '#13193A',
          steel: '#1F2752',
          teal: '#16C7B5',
          'teal-light': '#24e0cc',
          'teal-soft': 'rgba(22, 199, 181, 0.12)',
          canvas: '#080B1A',
          surface: '#0F142D',
          card: '#0F142D',
          slate: '#94A3B8',
          border: '#1F2752',
          'text-main': '#FFFFFF',
          'text-body': '#94A3B8',
          'text-muted': '#64748B',
        }
      },
      fontFamily: {
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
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
