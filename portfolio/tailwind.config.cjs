// Leerdoel 1 — plugins + design tokens + multi-theme CSS-vars
// Leerdoel 2 — custom keyframes & animatie-aliassen

const fluidGridPlugin    = require('./src/plugins/fluidGrid.cjs')
const designTokensPlugin = require('./src/plugins/designTokens.cjs')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',

  theme: {
    extend: {
      /* Leerdoel 1 */
      designTokens: {
        colors: {
          accent:     'var(--accent)',
          'accent2':  'var(--accent2)',
          text:       'var(--text)',
          muted:      'var(--text-muted)',
          bg:         'var(--bg)',
          card:       'var(--bg-card)',
          border:     'var(--border)',
        },
        shadows: {
          glow:  '0 4px 24px var(--glow)',
          'glow-lg': '0 12px 48px var(--glow)',
          'glow2': '0 4px 24px var(--glow2)',
        },
        fonts: {
          display: "'DM Serif Display', serif",
          mono:    "'IBM Plex Mono', monospace",
          body:    "'Instrument Sans', sans-serif",
        },
      },

      colors: {
        accent:  'var(--accent)',
        accent2: 'var(--accent2)',
        bg: {
          DEFAULT: 'var(--bg)',
          card:    'var(--bg-card)',
          subtle:  'var(--bg-subtle)',
        },
        ink: {
          DEFAULT: 'var(--text)',
          muted:   'var(--text-muted)',
        },
        frame: 'var(--border)',
      },

      fontFamily: {
        display: ["'DM Serif Display'", 'serif'],
        mono:    ["'IBM Plex Mono'", 'monospace'],
        body:    ["'Instrument Sans'", 'sans-serif'],
      },

      /* Leerdoel 2 */
      keyframes: {
        fadeInScale: {
          '0%':   { opacity: '0', transform: 'scale(0.88) translateY(18px)' },
          '100%': { opacity: '1', transform: 'scale(1)    translateY(0)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        wiggle: {
          '0%,100%': { transform: 'rotate(0deg)' },
          '20%':     { transform: 'rotate(-4deg)' },
          '40%':     { transform: 'rotate(4deg)' },
          '60%':     { transform: 'rotate(-2deg)' },
          '80%':     { transform: 'rotate(2deg)' },
        },
        slideInLeft: {
          '0%':   { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        revealLine: {
          '0%':   { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        floatY: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-8px)' },
        },
        pulseDot: {
          '0%,100%': { opacity: '1', transform: 'scale(1)' },
          '50%':     { opacity: '0.4', transform: 'scale(0.6)' },
        },
      },

      animation: {
        'fade-scale':  'fadeInScale 0.6s cubic-bezier(.22,.68,0,1.2) both',
        'slide-left':  'slideInLeft 0.5s cubic-bezier(.22,.68,0,1.2) both',
        'wiggle':      'wiggle 0.5s ease',
        'float':       'floatY 3s ease-in-out infinite',
        'pulse-dot':   'pulseDot 1.4s ease-in-out infinite',
        'shimmer':     'shimmer 2.4s linear infinite',
        'reveal-line': 'revealLine 0.6s cubic-bezier(.22,.68,0,1.2) both',
      },

      transitionTimingFunction: {
        'spring': 'cubic-bezier(.22,.68,0,1.2)',
      },

      boxShadow: {
        glow:    '0 4px 24px var(--glow)',
        'glow-lg': '0 12px 48px var(--glow)',
        card:    '0 2px 12px rgba(0,0,0,0.08)',
      },
    },
  },

  plugins: [
    fluidGridPlugin,    // Leerdoel 1
    designTokensPlugin, // Leerdoel 1
  ],
}
