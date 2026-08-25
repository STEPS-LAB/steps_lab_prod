'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { cx } from '@/components/ui/primitives'
import type { PageCapture } from '@/content/types'
import { pick, type Locale } from '@/lib/i18n'

/**
 * A full-page capture that scrolls inside a fixed-aspect window.
 *
 * This is the core of the demo redesign. v1 dropped a full-page screenshot into a
 * 16:10 frame with `object-fit: cover; object-position: center top`, so the frame
 * showed the top strip and discarded the rest of the page — and for the phone it
 * forced a landscape image into a portrait frame, leaving a sliver.
 *
 * Here the image keeps its natural height and the *frame* scrolls, using native
 * overflow rather than transforms. That means it works with a trackpad, a
 * touchscreen, a mouse wheel, and — because the region is focusable and labelled —
 * with arrow keys, Page Up/Down, Home and End.
 */
export function ScrollCapture({
  capture,
  locale,
  aspect,
  label,
  hint,
  progressLabel,
  priority = false,
  sizes,
  className,
  rounded = 'rounded-none',
}: {
  capture: PageCapture
  locale: Locale
  /** Visible window ratio, e.g. `16 / 10` for a laptop, `9 / 19.5` for a phone. */
  aspect: string
  label: string
  hint?: string
  progressLabel: string
  priority?: boolean
  sizes: string
  className?: string
  rounded?: string
}) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const [hintVisible, setHintVisible] = useState(Boolean(hint))

  const onScroll = useCallback(() => {
    const node = scrollRef.current
    if (!node) return
    const max = node.scrollHeight - node.clientHeight
    setProgress(max > 0 ? Math.min(1, Math.max(0, node.scrollTop / max)) : 0)
    if (node.scrollTop > 8) setHintVisible(false)
  }, [])

  // Keep the reported progress honest if the frame is resized.
  useEffect(() => {
    const node = scrollRef.current
    if (!node || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(onScroll)
    observer.observe(node)
    return () => observer.disconnect()
  }, [onScroll])

  const percent = Math.round(progress * 100)

  return (
    <div className={cx('relative', className)}>
      <div
        ref={scrollRef}
        onScroll={onScroll}
        tabIndex={0}
        role="region"
        aria-label={label}
        className={cx(
          'scrollbar-none relative w-full overflow-y-auto overscroll-contain bg-surface-overlay',
          rounded
        )}
        style={{ aspectRatio: aspect }}
      >
        <Image
          src={capture.src}
          alt={pick(capture.alt, locale)}
          width={capture.width}
          height={capture.height}
          sizes={sizes}
          priority={priority}
          unoptimized={capture.src.endsWith('.svg')}
          className="block h-auto w-full"
        />
      </div>

      {/* Progress rail — also the affordance that says "there is more below". */}
      <div
        className="pointer-events-none absolute right-1.5 top-2 bottom-2 w-1 rounded-full bg-content/10"
        aria-hidden="true"
      >
        <div
          className="w-full rounded-full bg-content/45 transition-[height,transform] duration-150"
          style={{
            height: '28%',
            transform: `translateY(${progress * (100 / 0.28 - 100)}%)`,
          }}
        />
      </div>

      <p className="sr-only" aria-live="polite">
        {progressLabel}: {percent}%
      </p>

      {hint && hintVisible ? (
        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-3 mx-auto w-max rounded-full border border-stroke bg-surface-overlay/90 px-3 py-1.5 font-mono text-[0.6875rem] text-content-secondary backdrop-blur transition-opacity duration-500"
        >
          {hint}
        </p>
      ) : null}
    </div>
  )
}
