import type { Config } from 'tailwindcss'

/**
 * Every colour here resolves to a CSS custom property defined in globals.css.
 * The properties are re-declared per `[data-surface]` scope, so the SAME utility
 * (`text-secondary`, `border-subtle`, …) stays correct on dark and light sections.
 *
 * This is the fix for v1's "opacity-as-a-colour" problem: there is no legitimate
 * reason to write `opacity-60` on text anywhere in this codebase.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Channel-based so `bg-surface/85`, `text-content/70` etc. actually work.
        surface: {
          DEFAULT: 'rgb(var(--surface) / <alpha-value>)',
          sunken: 'rgb(var(--surface-sunken) / <alpha-value>)',
          raised: 'rgb(var(--surface-raised) / <alpha-value>)',
          overlay: 'rgb(var(--surface-overlay) / <alpha-value>)',
          inverse: 'rgb(var(--surface-inverse) / <alpha-value>)',
        },
        content: {
          DEFAULT: 'rgb(var(--content) / <alpha-value>)',
          secondary: 'rgb(var(--content-secondary) / <alpha-value>)',
          tertiary: 'rgb(var(--content-tertiary) / <alpha-value>)',
          inverse: 'rgb(var(--content-inverse) / <alpha-value>)',
          onAccent: 'rgb(var(--content-on-accent) / <alpha-value>)',
        },
        // Strokes are authored as translucent colours already; they are never
        // used with an alpha modifier.
        stroke: {
          DEFAULT: 'var(--stroke)',
          strong: 'var(--stroke-strong)',
          accent: 'var(--stroke-accent)',
        },
        accent: {
          DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
          text: 'rgb(var(--accent-text) / <alpha-value>)',
          hover: 'rgb(var(--accent-hover) / <alpha-value>)',
          soft: 'var(--accent-soft)',
        },
        signal: {
          live: 'rgb(var(--signal-live) / <alpha-value>)',
          warn: 'rgb(var(--signal-warn) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Manrope', 'system-ui', 'sans-serif'],
        sans: ['var(--font-text)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        // Fluid scale — no per-breakpoint font-size overrides anywhere else.
        'display-xl': ['clamp(2.75rem, 1.6rem + 5.1vw, 6rem)', { lineHeight: '0.98', letterSpacing: '-0.035em', fontWeight: '600' }],
        'display-lg': ['clamp(2.25rem, 1.5rem + 3.4vw, 4.25rem)', { lineHeight: '1.02', letterSpacing: '-0.03em', fontWeight: '600' }],
        'display-md': ['clamp(1.875rem, 1.4rem + 2.1vw, 3rem)', { lineHeight: '1.08', letterSpacing: '-0.025em', fontWeight: '600' }],
        'display-sm': ['clamp(1.5rem, 1.25rem + 1.1vw, 2.125rem)', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '600' }],
        'title': ['clamp(1.125rem, 1.05rem + 0.35vw, 1.375rem)', { lineHeight: '1.3', letterSpacing: '-0.012em', fontWeight: '600' }],
        'body-lg': ['clamp(1.0625rem, 1rem + 0.3vw, 1.1875rem)', { lineHeight: '1.65' }],
        'body': ['1rem', { lineHeight: '1.65' }],
        'body-sm': ['0.9375rem', { lineHeight: '1.6' }],
        'caption': ['0.8125rem', { lineHeight: '1.5' }],
        'overline': ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.14em', fontWeight: '500' }],
      },
      spacing: {
        gutter: 'var(--gutter)',
        section: 'var(--section-gap)',
      },
      maxWidth: {
        shell: 'var(--shell-max)',
        prose: '68ch',
      },
      borderRadius: {
        card: '1.25rem',
        panel: '1.75rem',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
        inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      keyframes: {
        'fade-rise': {
          from: { opacity: '0', transform: 'translate3d(0, 14px, 0)' },
          to: { opacity: '1', transform: 'none' },
        },
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'pulse-soft': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.45', transform: 'scale(0.82)' },
        },
        marquee: {
          from: { transform: 'translate3d(0, 0, 0)' },
          to: { transform: 'translate3d(-50%, 0, 0)' },
        },
      },
      animation: {
        'fade-rise': 'fade-rise 0.65s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.4s ease both',
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
        marquee: 'marquee var(--marquee-duration, 42s) linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
