'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LOCALES,
  LOCALE_COOKIE,
  LOCALE_LABEL,
  LOCALE_TAG,
  localize,
  stripLocale,
  type Locale,
} from '@/lib/i18n'
import { cx } from '@/components/ui/primitives'

/** Remembers the choice so a later visit to `/` lands in the right language. */
function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`
}

/**
 * Switches language while staying on the same page.
 *
 * Rendered as real links (not a JS-driven select) so each alternate is crawlable
 * and works without JavaScript, and `hrefLang` matches what the page's own
 * hreflang tags claim.
 */
export function LanguageSwitcher({
  locale,
  label,
  className,
}: {
  locale: Locale
  label: string
  className?: string
}) {
  const pathname = usePathname() ?? '/'
  const basePath = stripLocale(pathname)

  return (
    <div
      className={cx('flex items-center rounded-lg border border-stroke p-0.5', className)}
      role="group"
      aria-label={label}
    >
      {LOCALES.map((code) => {
        const active = code === locale
        return (
          <Link
            key={code}
            href={localize(basePath, code)}
            hrefLang={LOCALE_TAG[code]}
            lang={LOCALE_TAG[code]}
            aria-current={active ? 'true' : undefined}
            onClick={() => rememberLocale(code)}
            prefetch={false}
            className={cx(
              'inline-flex min-h-[2.75rem] min-w-[2.75rem] items-center justify-center rounded-[0.4rem] px-2 font-mono text-caption no-underline transition-colors lg:min-h-[2rem] lg:min-w-[2.5rem]',
              active
                ? 'bg-surface-overlay text-content'
                : 'text-content-tertiary hover:text-content'
            )}
          >
            <span aria-hidden="true">{LOCALE_LABEL[code].short}</span>
            <span className="sr-only">{LOCALE_LABEL[code].full}</span>
          </Link>
        )
      })}
    </div>
  )
}
