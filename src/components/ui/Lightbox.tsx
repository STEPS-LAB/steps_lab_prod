'use client'

import { useCallback, useEffect, useRef } from 'react'
import Image from 'next/image'
import { cx } from '@/components/ui/primitives'
import type { ImageAsset } from '@/content/types'
import { pick, type Locale } from '@/lib/i18n'

export type LightboxItem = ImageAsset & { caption?: { uk: string; en: string } }

/**
 * Image lightbox.
 *
 * v1 shipped a GalleryModal component that was never imported, while the case
 * page still painted `cursor: pointer` and a hover lift on the image blocks — so
 * every viewer who tried to enlarge a screenshot clicked into nothing.
 *
 * This one is actually wired up and behaves like a dialog should: Escape closes,
 * arrows navigate, Tab is trapped, focus returns to the thumbnail that opened it,
 * and the background is inert to scroll.
 */
export function Lightbox({
  items,
  index,
  locale,
  labels,
  onClose,
  onNavigate,
}: {
  items: LightboxItem[]
  index: number
  locale: Locale
  labels: { close: string; next: string; previous: string; of: string }
  onClose: () => void
  onNavigate: (next: number) => void
}) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const restoreRef = useRef<HTMLElement | null>(null)

  const current = items[index]
  const many = items.length > 1

  const go = useCallback(
    (delta: number) => {
      onNavigate((index + delta + items.length) % items.length)
    },
    [index, items.length, onNavigate]
  )

  useEffect(() => {
    restoreRef.current = document.activeElement as HTMLElement | null
    closeRef.current?.focus()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (many && event.key === 'ArrowRight') {
        event.preventDefault()
        go(1)
        return
      }
      if (many && event.key === 'ArrowLeft') {
        event.preventDefault()
        go(-1)
        return
      }
      if (event.key !== 'Tab') return

      const node = dialogRef.current
      if (!node) return
      const focusable = node.querySelectorAll<HTMLElement>('button:not([disabled])')
      if (focusable.length === 0) return
      const first = focusable[0]!
      const last = focusable[focusable.length - 1]!
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      restoreRef.current?.focus?.()
    }
  }, [go, many, onClose])

  if (!current) return null

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={pick(current.alt, locale)}
      data-surface="dark"
      className="fixed inset-0 z-[90] flex flex-col bg-surface-sunken/95 backdrop-blur-md animate-fade-in"
      onClick={(event) => {
        // Backdrop only — clicks on the figure itself must not close.
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
        <p className="font-mono text-caption text-content-tertiary">
          {many ? `${index + 1} ${labels.of} ${items.length}` : ''}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="inline-flex h-11 items-center gap-2 rounded-lg border border-stroke px-4 text-body-sm text-content transition-colors hover:border-stroke-strong"
        >
          {labels.close}
          <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true" focusable="false">
            <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div
        className="flex min-h-0 flex-1 items-center justify-center px-4 pb-4 md:px-6"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      >
        {many ? (
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={labels.previous}
            className="mr-2 hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-stroke text-content transition-colors hover:border-stroke-strong md:inline-flex"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true" focusable="false">
              <path d="M12 4l-6 6 6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </button>
        ) : null}

        <figure className="flex min-h-0 max-w-6xl flex-1 flex-col items-center gap-4">
          <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
            <Image
              key={current.src}
              src={current.src}
              alt={pick(current.alt, locale)}
              width={current.width}
              height={current.height}
              unoptimized={current.src.endsWith('.svg')}
              sizes="(max-width: 1024px) 100vw, 1200px"
              className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain shadow-[var(--shadow-lift)]"
            />
          </div>
          {current.caption ? (
            <figcaption className="max-w-2xl text-center text-body-sm text-content-secondary">
              {pick(current.caption, locale)}
            </figcaption>
          ) : null}
        </figure>

        {many ? (
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={labels.next}
            className="ml-2 hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-stroke text-content transition-colors hover:border-stroke-strong md:inline-flex"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true" focusable="false">
              <path d="M8 4l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </button>
        ) : null}
      </div>

      {many ? (
        <div className="flex items-center justify-center gap-3 pb-5 md:hidden">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={labels.previous}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stroke text-content"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true" focusable="false">
              <path d="M12 4l-6 6 6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={labels.next}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stroke text-content"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true" focusable="false">
              <path d="M8 4l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </button>
        </div>
      ) : null}
    </div>
  )
}

/** Shared chrome used to present a screenshot as a screen rather than a picture. */
export function ScreenFrame({
  variant = 'browser',
  label,
  children,
  className,
}: {
  variant?: 'browser' | 'app' | 'none'
  label?: string
  children: React.ReactNode
  className?: string
}) {
  if (variant === 'none') {
    return <div className={cx('overflow-hidden rounded-card', className)}>{children}</div>
  }

  return (
    <div
      className={cx(
        'overflow-hidden rounded-card border border-stroke bg-surface-overlay shadow-[var(--shadow-card)]',
        className
      )}
    >
      <div className="flex items-center gap-2 border-b border-stroke px-3.5 py-2.5" aria-hidden="true">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-content-tertiary/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-content-tertiary/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-content-tertiary/40" />
        </span>
        {variant === 'browser' && label ? (
          <span className="ml-2 truncate rounded-md bg-surface px-2.5 py-1 font-mono text-[0.6875rem] text-content-tertiary">
            {label}
          </span>
        ) : null}
      </div>
      {children}
    </div>
  )
}
