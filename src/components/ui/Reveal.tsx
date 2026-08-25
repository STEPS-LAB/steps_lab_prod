'use client'

import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react'
import { cx } from '@/components/ui/primitives'

/**
 * Scroll-in reveal.
 *
 * v1 did this by querying the document for a hardcoded list of thirteen class
 * names and writing inline styles onto every match — so it silently stopped
 * working whenever a class was renamed, and it wrote `opacity: 0` onto elements
 * before deciding whether to animate them, hiding content if the observer never
 * fired.
 *
 * Here the element owns its own state, starts visible for anyone without JS or
 * with reduced motion, and the observer only toggles one class.
 */
export function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  className,
}: {
  children: ReactNode
  as?: ElementType
  /** Stagger in ms. Capped so a long list never feels stalled. */
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true)
      return
    }

    // Already on screen at mount (above the fold): show immediately, no flash.
    const rect = node.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.9) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -8% 0px' }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={cx('reveal', visible && 'is-visible', className)}
      style={{ '--reveal-delay': `${Math.min(delay, 320)}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  )
}
