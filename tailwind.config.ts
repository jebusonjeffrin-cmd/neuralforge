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
        'nf-bg':      '#080A08',
        'nf-bg2':     '#0E100E',
        'nf-green':   '#00FF6A',
        'nf-display': '#F0F4F0',
        'nf-body':    '#7A8C7A',
        'nf-muted':   '#4A5A4A',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans:  ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        mono:  ['var(--font-jetbrains)', 'Menlo', 'monospace'],
      },
      maxWidth: {
        'container': '1280px',
        'prose-sm':  '52ch',
        'prose':     '62ch',
      },
      boxShadow: {
        'glow-green': '0 0 20px rgba(0,255,106,0.3), 0 0 60px rgba(0,255,106,0.12)',
        'glow-sm':    '0 0 12px rgba(0,255,106,0.2)',
      },
      keyframes: {
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'reveal-up': {
          '0%':   { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'blink': {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        'march': {
          '0%':   { strokeDashoffset: '0' },
          '100%': { strokeDashoffset: '-16' },
        },
      },
      animation: {
        'fade-in':   'fade-in 420ms cubic-bezier(0.22,1,0.36,1) both',
        'reveal-up': 'reveal-up 600ms cubic-bezier(0.16,1,0.3,1) both',
        'blink':     'blink 1s step-end infinite',
        'float':     'float 6s ease-in-out infinite',
        'march':     'march 0.5s linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
