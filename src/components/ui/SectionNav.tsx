'use client'

import { useEffect, useState } from 'react'
import { cx } from '@/components/ui/primitives'

/**
 * Sticky in-page navigation with scroll-spy.
 *
 * Gives long case and demo pages an orientation aid and a way back up. v1's case
 * page had a sticky sidebar that was 612px tall inside a 3354px column, leaving
 * ~2700px of empty right-hand gutter and no sense of where you were.
 *
 * The observer tracks a band near the top of the viewport, so the highlighted
 * item matches what the reader is actually looking at rather than what is merely
 * intersecting.
 */
export function SectionNav({
  items,
  label,
  className,
}: {
  items: { id: string; label: string }[]
  label: string
  className?: string
}) {
  const [active, setActive] = useState<string | null>(items[0]?.id ?? null)

  useEffect(() => {
    if (items.length === 0) return

    const nodes = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => node !== null)

    if (nodes.length === 0) return

    /*
     * Deliberately not IntersectionObserver: with tall sections several are
     * "intersecting" at once and picking one of them is arbitrary — it happily
     * highlights a section whose heading scrolled off long ago. Instead, take the
     * last section whose top has crossed a reading line just below the header.
     */
    let frame = 0

    const update = () => {
      frame = 0
      const line = 140
      let current = nodes[0]!.id

      for (const node of nodes) {
        if (node.getBoundingClientRect().top - line <= 0) current = node.id
      }

      // At the very bottom the last section may never reach the line.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      if (atBottom) current = nodes[nodes.length - 1]!.id

      setActive(current)
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [items])

  if (items.length < 2) return null

  return (
    <nav aria-label={label} className={cx('lg:sticky lg:top-28', className)}>
      <p className="font-mono text-overline uppercase text-content-tertiary">{label}</p>
      <ul className="mt-4 list-none space-y-0.5 p-0">
        {items.map((item) => {
          const isActive = item.id === active
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={cx(
                  'flex min-h-[2.25rem] items-center gap-3 rounded-lg px-3 text-body-sm no-underline transition-colors',
                  isActive
                    ? 'bg-surface-overlay text-content'
                    : 'text-content-secondary hover:text-content'
                )}
              >
                <span
                  aria-hidden="true"
                  className={cx(
                    'h-px w-4 shrink-0 transition-all',
                    isActive ? 'w-6 bg-accent-text' : 'bg-content-tertiary'
                  )}
                />
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
