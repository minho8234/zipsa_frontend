import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50:  '#FEFCF7',
          100: '#FDF8EC',
          200: '#FAF0D4',
          300: '#F5E4B8',
          400: '#EDD494',
        },
        charcoal: {
          800: '#1C1A17',
          700: '#2D2B27',
          600: '#3E3B35',
          500: '#514E47',
          400: '#6B6760',
        },
        amber: {
          accent: '#D4830A',
          light:  '#F0A030',
          warm:   '#E8C170',
        },
        mist: {
          DEFAULT: '#EDE8DF',
          dark:    '#D9D1C4',
        },
      },
      fontFamily: {
        serif:  ['Noto Serif KR', 'Georgia', 'serif'],
        sans:   ['Pretendard', 'Apple SD Gothic Neo', 'sans-serif'],
        display:['Playfair Display', 'Noto Serif KR', 'serif'],
        mono:   ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-up':    'fadeUp 0.6s ease-out forwards',
        'fade-in':    'fadeIn 0.4s ease-out forwards',
        'slide-in':   'slideIn 0.35s ease-out forwards',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        'float':      'float 3s ease-in-out infinite',
        'typewriter': 'typewriter 0.05s steps(1) forwards',
      },
      keyframes: {
        fadeUp:     { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        fadeIn:     { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideIn:    { '0%': { opacity: '0', transform: 'translateX(-16px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
        pulseSoft:  { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.6' } },
        float:      { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } },
      },
      boxShadow: {
        'card':    '0 2px 12px rgba(28,26,23,0.08), 0 1px 3px rgba(28,26,23,0.06)',
        'card-lg': '0 8px 32px rgba(28,26,23,0.12), 0 2px 8px rgba(28,26,23,0.08)',
        'inner-sm':'inset 0 1px 3px rgba(28,26,23,0.1)',
        'amber':   '0 4px 20px rgba(212,131,10,0.25)',
      },
      borderRadius: {
        'xl2': '1.25rem',
        'xl3': '1.75rem',
      },
    },
  },
  plugins: [],
}
export default config
