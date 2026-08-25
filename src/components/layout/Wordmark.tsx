import { cx } from '@/components/ui/primitives'

/**
 * Brand mark as inline SVG.
 *
 * Inline rather than an <img> so it inherits `currentColor` and works on both
 * surfaces without shipping two files. It also removes a render-blocking image
 * request from the header, which is on the critical path for LCP.
 *
 * The three rising strokes read as "steps"; the mark is the only decorative
 * element in the header.
 */
export function Wordmark({ className, title = 'STEPS LAB' }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 148 30"
      role="img"
      aria-label={title}
      className={cx('block', className)}
      fill="none"
    >
      <g>
        <path d="M2 22.5 11 7.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M10 22.5 19 7.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" opacity="0.72" />
        <path d="M18 22.5 27 7.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" opacity="0.44" />
      </g>
      <text
        x="38"
        y="21.2"
        fill="currentColor"
        fontFamily="var(--font-display), Manrope, system-ui, sans-serif"
        fontSize="16.5"
        fontWeight="700"
        letterSpacing="1.4"
      >
        STEPS LAB
      </text>
    </svg>
  )
}
