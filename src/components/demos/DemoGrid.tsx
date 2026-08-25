'use client'

import { useMemo, useState } from 'react'
import { DemoCard } from '@/components/demos/DemoCard'
import { cx } from '@/components/ui/primitives'
import type { Demo } from '@/content/types'
import { getDictionary } from '@/lib/dictionaries'
import { pick, type Locale } from '@/lib/i18n'
import { sectorLabel } from '@/lib/taxonomy'

type Filter = Demo['sector'] | 'all'

export function DemoGrid({
  demos,
  locale,
  showFilters = true,
}: {
  demos: Demo[]
  locale: Locale
  showFilters?: boolean
}) {
  const t = getDictionary(locale)
  const [filter, setFilter] = useState<Filter>('all')

  const sectors = useMemo(() => [...new Set(demos.map((d) => d.sector))], [demos])
  const visible = filter === 'all' ? demos : demos.filter((d) => d.sector === filter)

  const options: { value: Filter; label: string; count: number }[] = [
    { value: 'all', label: t.demos.filterAll, count: demos.length },
    ...sectors.map((s) => ({
      value: s as Filter,
      label: pick(sectorLabel[s], locale),
      count: demos.filter((d) => d.sector === s).length,
    })),
  ]

  return (
    <div>
      {showFilters && sectors.length > 1 ? (
        <div
          role="group"
          aria-label={t.demos.filterLabel}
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
                <span
                  className={cx(
                    'font-mono text-caption',
                    active ? 'opacity-80' : 'text-content-tertiary'
                  )}
                >
                  {option.count}
                </span>
              </button>
            )
          })}
        </div>
      ) : null}

      {visible.length === 0 ? (
        <p className="py-16 text-center text-body-lg text-content-secondary">{t.demos.empty}</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {visible.map((demo, index) => (
            <DemoCard key={demo.slug} demo={demo} locale={locale} priority={index < 2} />
          ))}
        </div>
      )}
    </div>
  )
}
