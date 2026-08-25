import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

/* --------------------------------------------------------------------- cx */

export function cx(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(' ')
}

/* ------------------------------------------------------------------ Eyebrow */

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cx('font-mono text-overline uppercase text-accent-text', className)}>{children}</p>
  )
}

/* ------------------------------------------------------------ SectionHeader */

export function SectionHeader({
  eyebrow,
  title,
  lead,
  action,
  align = 'start',
  className,
}: {
  eyebrow?: ReactNode
  title: ReactNode
  lead?: ReactNode
  action?: ReactNode
  align?: 'start' | 'center'
  className?: string
}) {
  return (
    <div
      className={cx(
        'flex flex-col gap-5 md:flex-row md:items-end md:justify-between',
        align === 'center' && 'md:flex-col md:items-center md:text-center',
        className
      )}
    >
      <div className={cx('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow ? <Eyebrow className="mb-4">{eyebrow}</Eyebrow> : null}
        <h2 className="text-display-md text-content">{title}</h2>
        {lead ? <p className="mt-4 text-body-lg text-content-secondary">{lead}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}

/* ------------------------------------------------------------------- Button */

type ButtonTone = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'md' | 'lg'

const toneClasses: Record<ButtonTone, string> = {
  primary:
    'bg-accent text-content-onAccent hover:bg-accent-hover shadow-[0_1px_2px_rgba(0,0,0,0.2)]',
  secondary:
    'border border-stroke-strong text-content hover:border-accent hover:text-accent-text bg-transparent',
  ghost: 'text-content-secondary hover:text-content bg-transparent',
}

const sizeClasses: Record<ButtonSize, string> = {
  // 44px and 52px tall — both clear the 44px minimum touch target that v1's
  // 27px-tall navigation links failed.
  md: 'min-h-[2.75rem] px-5 text-body-sm',
  lg: 'min-h-[3.25rem] px-7 text-body',
}

const buttonBase =
  'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors duration-200 ease-out no-underline disabled:opacity-50 disabled:pointer-events-none'

export function buttonClass(tone: ButtonTone = 'primary', size: ButtonSize = 'md', className?: string) {
  return cx(buttonBase, toneClasses[tone], sizeClasses[size], className)
}

export function Button({
  tone = 'primary',
  size = 'md',
  className,
  ...props
}: ComponentProps<'button'> & { tone?: ButtonTone; size?: ButtonSize }) {
  return <button {...props} className={buttonClass(tone, size, className)} />
}

export function LinkButton({
  tone = 'primary',
  size = 'md',
  className,
  ...props
}: ComponentProps<typeof Link> & { tone?: ButtonTone; size?: ButtonSize }) {
  return <Link {...props} className={buttonClass(tone, size, className)} />
}

/* --------------------------------------------------------------------- Tag */

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-full border border-stroke px-3 py-1 font-mono text-caption text-content-secondary',
        className
      )}
    >
      {children}
    </span>
  )
}

/* ------------------------------------------------------------------- Arrow */

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={cx('h-4 w-4', className)}
      focusable="false"
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* ----------------------------------------------------------------- Hairline */

export function Hairline({ className }: { className?: string }) {
  return <div className={cx('hairline', className)} role="presentation" />
}

/* ------------------------------------------------------------------ JsonLd */

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Content is authored in this repository, never user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
