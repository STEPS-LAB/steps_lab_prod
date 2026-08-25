import type { ReactNode } from 'react'
import { cx, Eyebrow } from '@/components/ui/primitives'

/**
 * Section wrapper.
 *
 * `surface` sets the token scope, so a light section is genuinely light — every
 * nested component's `text-content-secondary`, `border-stroke` and so on resolve
 * to the light values. v1 hardcoded per-section colours and ended up with a
 * `body.loaded` background rule that never fired because the component meant to
 * add the class was never mounted.
 */
export function Section({
  children,
  surface = 'dark',
  id,
  className,
  bleed = false,
  as: Tag = 'section',
  labelledBy,
}: {
  children: ReactNode
  surface?: 'dark' | 'light'
  id?: string
  className?: string
  /** Skips the shell container so the child can span the full viewport width. */
  bleed?: boolean
  as?: 'section' | 'div' | 'article'
  labelledBy?: string
}) {
  return (
    <Tag
      id={id}
      data-surface={surface}
      aria-labelledby={labelledBy}
      className={cx('relative bg-surface text-content', className)}
    >
      {bleed ? children : <div className="shell section">{children}</div>}
    </Tag>
  )
}

/**
 * Page hero for index and detail pages.
 *
 * Sized to its content instead of `min-h-screen`. v1 spent a full viewport on
 * every index page to show a badge, two lines of heading and one sentence — on
 * the portfolio page that meant no work was visible above the fold at all.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  aside,
  meta,
  surface = 'dark',
  atmospheric = true,
}: {
  eyebrow?: ReactNode
  title: ReactNode
  lead?: ReactNode
  /** Optional right-hand column: filters, a CTA, a portrait. */
  aside?: ReactNode
  /** Compact facts rendered under the lead. */
  meta?: { label: string; value: ReactNode }[]
  surface?: 'dark' | 'light'
  atmospheric?: boolean
}) {
  return (
    <section data-surface={surface} className="relative overflow-hidden bg-surface text-content">
      {atmospheric ? (
        <>
          <div className="aurora" aria-hidden="true" />
          <div className="grid-field" aria-hidden="true" />
          <div className="noise" aria-hidden="true" />
        </>
      ) : null}

      <div className="shell relative pb-12 pt-14 md:pb-16 md:pt-20 lg:pb-20 lg:pt-24">
        <div
          className={cx(
            'grid gap-10',
            Boolean(aside) && 'lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end'
          )}
        >
          <div className="max-w-3xl">
            {eyebrow ? <Eyebrow className="mb-5">{eyebrow}</Eyebrow> : null}
            <h1 className="text-display-lg text-content">{title}</h1>
            {lead ? (
              <p className="mt-5 max-w-2xl text-body-lg text-content-secondary">{lead}</p>
            ) : null}
          </div>
          {aside ? <div className="lg:pb-2">{aside}</div> : null}
        </div>

        {meta && meta.length > 0 ? (
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-stroke pt-7 sm:grid-cols-4">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-overline uppercase text-content-tertiary">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-body-sm text-content">{item.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </section>
  )
}
