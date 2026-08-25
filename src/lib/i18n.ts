/**
 * Locale primitives.
 *
 * v1 kept the same copy in four places (messages/*.json, CMS defaults, hardcoded
 * component objects, and a separate concepts module) and they drifted. Here there
 * is exactly one rule: UI chrome lives in `dictionaries.ts`, editorial content
 * lives in `src/content/*`, and both use the same `L10n` shape.
 */

export const LOCALES = ['uk', 'en'] as const

export type Locale = (typeof LOCALES)[number]

/** The locale used for `/` when nothing better can be negotiated. */
export const DEFAULT_LOCALE: Locale = 'uk'

/** Points hreflang x-default at the international version. */
export const X_DEFAULT_LOCALE: Locale = 'en'

export const LOCALE_COOKIE = 'sl_locale'

/** BCP-47 tags for <html lang> and Open Graph. */
export const LOCALE_TAG: Record<Locale, string> = {
  uk: 'uk-UA',
  en: 'en',
}

export const LOCALE_LABEL: Record<Locale, { short: string; full: string }> = {
  uk: { short: 'UA', full: 'Українська' },
  en: { short: 'EN', full: 'English' },
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
}

/** A value that exists in every locale. */
export type L10n<T = string> = Record<Locale, T>

/** Reads a localized value, falling back to the other locale rather than to ''. */
export function pick<T>(value: L10n<T>, locale: Locale): T {
  const own = value[locale]
  if (own !== undefined && own !== null && own !== ('' as unknown as T)) return own
  const fallback = locale === 'uk' ? 'en' : 'uk'
  return value[fallback]
}

/**
 * Standard `Accept-Language` negotiation — no provider-specific geo headers, so
 * this behaves the same on Vercel, a VPS, Docker or localhost.
 */
export function negotiateLocale(acceptLanguage: string | null | undefined): Locale {
  if (!acceptLanguage) return DEFAULT_LOCALE

  const ranked = acceptLanguage
    .split(',')
    .map((part) => {
      const [tag = '', ...params] = part.trim().split(';')
      const q = params.find((p) => p.trim().startsWith('q='))
      const quality = q ? Number.parseFloat(q.split('=')[1] ?? '1') : 1
      return { tag: tag.trim().toLowerCase(), quality: Number.isFinite(quality) ? quality : 0 }
    })
    .filter((entry) => entry.tag.length > 0)
    .sort((a, b) => b.quality - a.quality)

  for (const { tag } of ranked) {
    const base = tag.split('-')[0]
    if (base === 'uk') return 'uk'
    if (base === 'en') return 'en'
    // Russian-language browsers are far more likely to want the Ukrainian site
    // than the English one.
    if (base === 'ru') return 'uk'
  }

  return DEFAULT_LOCALE
}

/** `/uk/cases` → `/cases`. Used for language switching and active-nav matching. */
export function stripLocale(pathname: string): string {
  const match = pathname.match(/^\/(uk|en)(?=\/|$)/)
  if (!match) return pathname || '/'
  return pathname.slice(match[0].length) || '/'
}

/** `/cases` + 'uk' → `/uk/cases`. Idempotent. */
export function localize(pathname: string, locale: Locale): string {
  const clean = stripLocale(pathname.startsWith('/') ? pathname : `/${pathname}`)
  return clean === '/' ? `/${locale}` : `/${locale}${clean}`
}
