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
          navy: '#0a0b57',
          'navy-dark': '#060738',
          'navy-deep': '#040526',
          indigo: '#1e2b73',
          steel: '#2b568b',
          teal: '#33afa5',
          'teal-light': '#45c4ba',
          'teal-soft': '#e6f7f6',
          canvas: '#f8f9fa',
          surface: '#ffffff',
          card: '#ffffff',
          border: '#e5e7eb',
          'text-main': '#0a0b57',
          'text-body': '#4b5563',
          'text-muted': '#6b7280',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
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
