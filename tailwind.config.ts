import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './hooks/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
    './store/**/*.{js,ts,jsx,tsx,mdx}',
    './*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        surface: {
          0: '#030304',
          1: '#0a0b0d',
          2: '#111214',
          3: '#181a1e',
          4: '#1f2228',
          5: '#272b32',
          6: '#2f343c',
        },
        border: {
          subtle: 'rgba(255,255,255,0.04)',
          DEFAULT: 'rgba(255,255,255,0.07)',
          strong: 'rgba(255,255,255,0.12)',
          focus: 'rgba(59,130,246,0.45)',
        },
        ink: {
          0: '#fafafa',
          1: '#e4e4e7',
          2: '#c4c4cc',
          3: '#94949c',
          4: '#65656d',
          5: '#3f3f46',
        },
        brand: {
          DEFAULT: '#3b82f6',
          dim: 'rgba(59,130,246,0.08)',
          line: 'rgba(59,130,246,0.35)',
          glow: 'rgba(59,130,246,0.12)',
        },
      },
      backgroundImage: {
        'grid-mc':
          'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
        'metal-edge':
          'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 40%)',
      },
      backgroundSize: {
        grid: '48px 48px',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease forwards',
        'slide-up': 'slideUp 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        think: 'think 1.4s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2.2s ease-in-out infinite',
        blink: 'blink 1s step-end infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        think: {
          '0%, 80%, 100%': { transform: 'translateY(0)', opacity: '0.35' },
          '40%': { transform: 'translateY(-3px)', opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.45' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
      boxShadow: {
        panel:
          'inset 0 1px 0 rgba(255,255,255,0.04), 0 1px 0 rgba(0,0,0,0.5)',
        'accent-t': '0 -1px 0 0 rgba(59,130,246,0.25)',
      },
    },
  },
  plugins: [],
}

export default config
