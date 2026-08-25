'use client'

import { useMemo, useState } from 'react'
import { CaseCard } from '@/components/cases/CaseCard'
import { cx } from '@/components/ui/primitives'
import type { CaseStudy } from '@/content/types'
import { getDictionary } from '@/lib/dictionaries'
import { pick, type L10n, type Locale } from '@/lib/i18n'

type Filter = CaseStudy['discipline'] | 'all'

/**
 * Filterable case grid.
 *
 * Filtering is client-side over already-rendered content: the full list is in the
 * HTML, so search engines and no-JS visitors see every case, and switching a
 * filter costs no request. v1 instead hid work behind a "load more" button that
 * required JavaScript to reveal anything past the first page.
 */
export function CaseGrid({
  studies,
  locale,
  filterLabels,
  showFilters = true,
}: {
  studies: CaseStudy[]
  locale: Locale
  filterLabels: Record<CaseStudy['discipline'], L10n>
  showFilters?: boolean
}) {
  const t = getDictionary(locale)
  const [filter, setFilter] = useState<Filter>('all')

  const disciplines = useMemo(
    () => [...new Set(studies.map((s) => s.discipline))],
    [studies]
  )

  const visible = filter === 'all' ? studies : studies.filter((s) => s.discipline === filter)

  const options: { value: Filter; label: string; count: number }[] = [
    { value: 'all', label: t.cases.filterAll, count: studies.length },
    ...disciplines.map((d) => ({
      value: d as Filter,
      label: pick(filterLabels[d], locale),
      count: studies.filter((s) => s.discipline === d).length,
    })),
  ]

  return (
    <div>
      {showFilters && disciplines.length > 1 ? (
        <div
          role="group"
          aria-label={t.cases.filterLabel}
          className="mb-8 flex flex-wrap gap-2 md:mb-10"
        >
          {options.map((option) => {
            const active = option.value === filter
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setFilter(option.value)}
                aria-pressed={active}
                className={cx(
                  'inline-flex min-h-[2.5rem] items-center gap-2 rounded-full border px-4 text-body-sm transition-colors',
                  active
                    ? 'border-transparent bg-accent text-content-onAccent'
                    : 'border-stroke text-content-secondary hover:border-stroke-strong hover:text-content'
                )}
              >
                {option.label}
                <span className={cx('font-mono text-caption', active ? 'opacity-80' : 'text-content-tertiary')}>
                  {option.count}
                </span>
              </button>
            )
          })}
        </div>
      ) : null}

      {/* aria-live so filtering announces the new result count to screen readers. */}
      <p className="sr-only" aria-live="polite">
        {visible.length} {visible.length === 1 ? t.cases.countOne : t.cases.countMany}
      </p>

      {visible.length === 0 ? (
        <p className="py-16 text-center text-body-lg text-content-secondary">{t.cases.empty}</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 md:gap-7">
          {visible.map((study, index) => (
            <CaseCard
              key={study.slug}
              study={study}
              locale={locale}
              size={index === 0 && visible.length > 2 ? 'lg' : 'md'}
              priority={index === 0}
            />
          ))}
        </div>
      )}
    </div>
  )
}
