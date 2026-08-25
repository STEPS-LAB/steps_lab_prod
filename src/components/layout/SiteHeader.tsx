'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher'
import { Wordmark } from '@/components/layout/Wordmark'
import { buttonClass, cx } from '@/components/ui/primitives'
import type { Dictionary } from '@/lib/dictionaries'
import { localize, stripLocale, type Locale } from '@/lib/i18n'
import type { NavItem } from '@/lib/routes'
import { routes } from '@/lib/routes'

/**
 * Site header.
 *
 * Accessibility decisions that v1 got wrong and this fixes:
 *  • the mobile panel is unmounted when closed, so its links are never in the tab
 *    order on desktop (v1 kept eight focusable links parked off-screen);
 *  • Escape closes it, focus moves into it on open and returns to the trigger on
 *    close, and Tab is trapped inside while it is open;
 *  • nav links carry their own label and nothing else — v1 appended
 *    "AI-supported development and Next.js performance" to every aria-label,
 *    which is what a screen reader then read aloud instead of the link name;
 *  • the scroll listener is passive and rAF-throttled.
 */
export function SiteHeader({
  locale,
  dict,
  nav,
}: {
  locale: Locale
  dict: Dictionary
  nav: NavItem[]
}) {
  const pathname = usePathname() ?? '/'
  const currentPath = stripLocale(pathname)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24)
        frame = 0
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  // Route change closes the panel.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const close = useCallback(() => {
    setOpen(false)
    triggerRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const panel = panelRef.current
    panel?.querySelector<HTMLElement>('a, button')?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
        return
      }
      if (event.key !== 'Tab' || !panel) return

      const focusable = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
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
    }
  }, [open, close])

  const isActive = (href: string) =>
    href === routes.home ? currentPath === '/' : currentPath.startsWith(href)

  return (
    <header
      data-surface="dark"
      className={cx(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300',
        scrolled || open
          // 95, not an arbitrary value: Tailwind only generates bare `/n` alpha
          // utilities for numbers in its opacity scale (steps of 5).
          ? 'border-b border-stroke bg-surface/95 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      {/* Scrim for the transparent state. Without it, any content scrolling under
          a see-through header becomes unreadable for the moment it passes behind
          the navigation — including during the brief window before hydration. */}
      {!scrolled && !open ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[calc(var(--header-h)+1.5rem)] bg-gradient-to-b from-surface via-surface/70 to-transparent"
        />
      ) : null}

      <div className="shell relative flex h-[var(--header-h)] items-center gap-4">
        <Link href={localize(routes.home, locale)} className="shrink-0 rounded-lg no-underline">
          <Wordmark className="h-7 w-auto text-content" />
        </Link>

        <nav aria-label={dict.nav.menu} className="ml-auto hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={localize(item.href, locale)}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={cx(
                'relative inline-flex min-h-[2.75rem] items-center rounded-lg px-3.5 text-body-sm no-underline transition-colors',
                isActive(item.href)
                  ? 'text-content'
                  : 'text-content-secondary hover:text-content'
              )}
            >
              {item.label}
              {isActive(item.href) ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3.5 bottom-1.5 h-px bg-accent-text"
                />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-4">
          <LanguageSwitcher locale={locale} label={dict.nav.language} />

          <Link
            href={localize(routes.contact, locale)}
            className={cx(buttonClass('primary', 'md'), 'hidden sm:inline-flex')}
          >
            {dict.actions.startProject}
          </Link>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-stroke text-content transition-colors hover:border-stroke-strong lg:hidden"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true" focusable="false">
              {open ? (
                <path
                  d="M5 5l10 10M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3 6h14M3 10h14M3 14h14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Unmounted when closed — nothing to tab into. */}
      {open ? (
        <div
          id={panelId}
          ref={panelRef}
          data-surface="dark"
          className="animate-fade-in border-t border-stroke bg-surface lg:hidden"
        >
          <nav aria-label={dict.nav.menu} className="shell flex flex-col py-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={localize(item.href, locale)}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={cx(
                  'flex min-h-[3.25rem] items-center border-b border-stroke text-title no-underline transition-colors last:border-b-0',
                  isActive(item.href) ? 'text-accent-text' : 'text-content hover:text-accent-text'
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={localize(routes.contact, locale)}
              className={cx(buttonClass('primary', 'lg'), 'mt-5 w-full')}
            >
              {dict.actions.startProject}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
