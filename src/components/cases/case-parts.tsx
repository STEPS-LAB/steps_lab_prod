import Link from 'next/link'
import type { CaseStudy, ContentSection, Metric } from '@/content/types'
import { Media } from '@/components/ui/Media'
import { ArrowIcon, Tag, cx } from '@/components/ui/primitives'
import { getDictionary } from '@/lib/dictionaries'
import { pick, localize, type Locale } from '@/lib/i18n'
import { routes } from '@/lib/routes'

/**
 * Metric block.
 *
 * Each figure is rendered with what it was measured against and over what period.
 * v1 printed bare numbers — "340%", "+250%", "100+" — with no baseline, no window
 * and no source, which reads as decoration rather than evidence.
 */
export function CaseMetrics({ metrics, locale, note }: { metrics: Metric[]; locale: Locale; note?: string }) {
  if (metrics.length === 0) return null

  return (
    <div>
      <dl className="grid gap-px overflow-hidden rounded-panel border border-stroke bg-stroke sm:grid-cols-2 lg:grid-cols-3">
        {metrics.map((metric) => (
          <div key={metric.value + pick(metric.label, locale)} className="bg-surface-raised p-6 md:p-7">
            <dt className="text-body-sm text-content-secondary">{pick(metric.label, locale)}</dt>
            <dd className="mt-3">
              <div className="font-display text-display-md leading-none text-content">
                {metric.value}
              </div>
              {metric.baseline ? (
                <p className="mt-3 text-body-sm text-content-secondary">{pick(metric.baseline, locale)}</p>
              ) : null}
              {metric.period ? (
                <p className="mt-1 font-mono text-caption text-content-tertiary">
                  {pick(metric.period, locale)}
                </p>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
      {note ? <p className="mt-4 font-mono text-caption text-content-tertiary">{note}</p> : null}
    </div>
  )
}

/** Prose section with optional supporting points. */
export function CaseSection({ section, locale }: { section: ContentSection; locale: Locale }) {
  const paragraphs = pick(section.body, locale)

  return (
    <section id={section.id} aria-labelledby={`${section.id}-heading`} className="scroll-mt-32">
      <h2 id={`${section.id}-heading`} className="text-display-sm text-content">
        {pick(section.heading, locale)}
      </h2>

      <div className="mt-5 max-w-prose space-y-4">
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="text-body-lg text-content-secondary">
            {paragraph}
          </p>
        ))}
      </div>

      {section.points && section.points.length > 0 ? (
        <ul className="mt-8 grid list-none gap-px overflow-hidden rounded-card border border-stroke bg-stroke p-0 sm:grid-cols-3">
          {section.points.map((point) => (
            <li key={pick(point.title, locale)} className="bg-surface-raised p-5 md:p-6">
              <h3 className="text-body font-semibold text-content">{pick(point.title, locale)}</h3>
              <p className="mt-2 text-body-sm text-content-secondary">{pick(point.text, locale)}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}

/** Facts panel. Sticky on wide screens, inline on narrow ones. */
export function CaseFacts({ study, locale }: { study: CaseStudy; locale: Locale }) {
  const t = getDictionary(locale)

  const rows: { label: string; value: React.ReactNode }[] = [
    { label: t.cases.client, value: pick(study.client, locale) },
    { label: t.cases.industry, value: pick(study.industry, locale) },
    { label: t.cases.year, value: study.year },
    { label: t.cases.duration, value: pick(study.duration, locale) },
  ]

  return (
    <div className="rounded-panel border border-stroke bg-surface-raised p-6 md:p-7">
      <dl className="grid grid-cols-2 gap-x-5 gap-y-5">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="font-mono text-overline uppercase text-content-tertiary">{row.label}</dt>
            <dd className="mt-1.5 text-body-sm text-content">{row.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 border-t border-stroke pt-6">
        <h3 className="font-mono text-overline uppercase text-content-tertiary">{t.cases.services}</h3>
        <ul className="mt-3 list-none space-y-1.5 p-0">
          {pick(study.services, locale).map((item) => (
            <li key={item} className="flex gap-2.5 text-body-sm text-content-secondary">
              <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-text" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 border-t border-stroke pt-6">
        <h3 className="font-mono text-overline uppercase text-content-tertiary">{t.cases.stack}</h3>
        <ul className="mt-3 flex list-none flex-wrap gap-2 p-0">
          {study.stack.map((item) => (
            <li key={item}>
              <Tag>{item}</Tag>
            </li>
          ))}
        </ul>
      </div>

      {/* A visitable project is the strongest proof there is — link it. */}
      {study.liveUrl ? (
        <div className="mt-6 border-t border-stroke pt-6">
          <a
            href={study.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[2.75rem] items-center gap-2 text-body-sm font-medium text-accent-text no-underline transition-colors hover:text-content"
          >
            {t.actions.liveSite}
            <span className="font-mono text-caption text-content-tertiary">
              {new URL(study.liveUrl).host}
            </span>
            <ArrowIcon className="-rotate-45" />
            <span className="sr-only">
              {locale === 'uk' ? '(відкриється у новій вкладці)' : '(opens in a new tab)'}
            </span>
          </a>
        </div>
      ) : null}
    </div>
  )
}

/**
 * Quotes with their provenance shown, not implied.
 *
 * `note` sits above the quotes rather than below them, so a reader knows whose
 * words these are *before* reading praise — a portfolio that lets a client's own
 * customer reviews read as praise for the agency is quietly lying.
 */
export function CaseTestimonials({
  testimonials,
  locale,
}: {
  testimonials: NonNullable<CaseStudy['testimonials']>
  locale: Locale
}) {
  const t = getDictionary(locale)

  return (
    <div>
      <p className="max-w-prose text-body-sm text-content-tertiary">
        {pick(testimonials.note, locale)}
      </p>

      <ul className="mt-7 grid list-none gap-6 p-0 lg:grid-cols-3">
        {testimonials.items.map((item) => {
          const rating = item.rating
          return (
          <li key={item.author}>
            <figure className="flex h-full flex-col rounded-panel border border-stroke bg-surface-raised p-6 md:p-7">
              {rating ? (
                <div
                  className="mb-4 flex items-center gap-1"
                  role="img"
                  aria-label={`${t.cases.rating}: ${rating}/5`}
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <StarIcon key={i} filled={i < rating} />
                  ))}
                </div>
              ) : null}

              <blockquote className="text-body text-content-secondary">
                <p>“{pick(item.quote, locale)}”</p>
              </blockquote>

              <figcaption className="mt-auto pt-6">
                <div className="text-body-sm font-medium text-content">{item.author}</div>
                <div className="mt-0.5 font-mono text-caption text-content-tertiary">
                  {pick(item.source, locale)}
                </div>
              </figcaption>
            </figure>
          </li>
          )
        })}
      </ul>
    </div>
  )
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={cx('h-4 w-4', filled ? 'text-signal-warn' : 'text-content-tertiary')}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M10 2.5l2.3 4.9 5.2.7-3.8 3.7.9 5.2L10 14.6l-4.6 2.4.9-5.2L2.5 8.1l5.2-.7L10 2.5z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Previous / next, so a case page is never a dead end. */
export function CaseNeighbours({
  prev,
  next,
  locale,
}: {
  prev: CaseStudy
  next: CaseStudy
  locale: Locale
}) {
  const t = getDictionary(locale)

  const cards = [
    { study: prev, label: t.cases.prevCase, direction: 'prev' as const },
    { study: next, label: t.cases.nextCase, direction: 'next' as const },
  ]

  return (
    <nav aria-label={t.cases.nextCase} className="grid gap-6 md:grid-cols-2">
      {cards.map(({ study, label, direction }) => (
        <Link
          key={direction}
          href={localize(routes.case(study.slug), locale)}
          className="group flex items-center gap-5 rounded-panel border border-stroke bg-surface-raised p-4 no-underline transition-colors hover:border-stroke-strong"
        >
          <div className="relative hidden aspect-[16/10] w-32 shrink-0 overflow-hidden rounded-lg bg-surface-overlay sm:block">
            <Media asset={study.cover} locale={locale} fill sizes="128px" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-caption text-content-tertiary">{label}</p>
            <p className="mt-1 truncate text-title text-content">{pick(study.title, locale)}</p>
          </div>
          <ArrowIcon
            className={
              direction === 'prev'
                ? 'rotate-180 text-content-tertiary transition-transform group-hover:-translate-x-1'
                : 'text-content-tertiary transition-transform group-hover:translate-x-1'
            }
          />
        </Link>
      ))}
    </nav>
  )
}
