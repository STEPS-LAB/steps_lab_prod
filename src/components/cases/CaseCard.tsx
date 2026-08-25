import Link from 'next/link'
import type { CaseStudy } from '@/content/types'
import { Media, PlaceholderBadge } from '@/components/ui/Media'
import { ArrowIcon, cx } from '@/components/ui/primitives'
import { getDictionary } from '@/lib/dictionaries'
import { pick, localize, type Locale } from '@/lib/i18n'
import { routes } from '@/lib/routes'
import { disciplineLabel } from '@/lib/taxonomy'

/**
 * Case card.
 *
 * The image is required by the type, so the "black rectangle where the work
 * should be" that v1 rendered for every case is not expressible here. The cover
 * asset is authored at 16:10 and displayed at 16:10, so nothing is cropped.
 */
export function CaseCard({
  study,
  locale,
  size = 'md',
  priority = false,
}: {
  study: CaseStudy
  locale: Locale
  /** `lg` spans the full grid width and gets a wider image slot. */
  size?: 'md' | 'lg'
  priority?: boolean
}) {
  const t = getDictionary(locale)
  const headline = pick(study.metrics[0]?.label ?? { uk: '', en: '' }, locale)
  const headlineValue = study.metrics[0]?.value

  return (
    <article
      className={cx(
        'group relative flex flex-col overflow-hidden rounded-panel border border-stroke bg-surface-raised transition-colors duration-300 hover:border-stroke-strong',
        size === 'lg' && 'lg:col-span-2'
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-overlay">
        <Media
          asset={study.cover}
          locale={locale}
          fill
          priority={priority}
          sizes={
            size === 'lg'
              ? '(max-width: 1024px) 100vw, 1100px'
              : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 560px'
          }
          className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        {study.cover.placeholder ? (
          <div className="absolute right-3 top-3 z-10">
            <PlaceholderBadge label={t.common.placeholderBadge} title={t.common.placeholderTooltip} />
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6 md:p-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="font-mono text-caption text-accent-text">
            {pick(disciplineLabel[study.discipline], locale)}
          </span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-content-tertiary" />
          <span className="font-mono text-caption text-content-tertiary">{study.year}</span>
        </div>

        <div>
          <h3 className="text-display-sm text-content">
            <Link
              href={localize(routes.case(study.slug), locale)}
              className="no-underline after:absolute after:inset-0 after:content-['']"
            >
              {pick(study.title, locale)}
            </Link>
          </h3>
          <p className="mt-2 text-body text-content-secondary">{pick(study.tagline, locale)}</p>
        </div>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-stroke pt-5">
          {headlineValue ? (
            <div>
              <div className="font-display text-display-sm leading-none text-content">
                {headlineValue}
              </div>
              <div className="mt-1.5 text-caption text-content-tertiary">{headline}</div>
            </div>
          ) : (
            <span />
          )}
          <span className="inline-flex items-center gap-2 text-body-sm text-accent-text">
            {t.actions.viewCase}
            <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  )
}
