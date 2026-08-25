import type { L10n } from '@/lib/i18n'

/**
 * Single source of truth for brand, contacts and absolute URLs.
 *
 * The canonical origin comes from the environment, so the same build runs on a
 * VPS, in Docker, behind nginx or on any PaaS without a code change. v1 hardcoded
 * a preview domain into canonicals, sitemap, robots and JSON-LD — that class of
 * bug is not reachable from here.
 */

function readOrigin(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    // Common conventions across hosts; all optional, none required.
    process.env.SITE_URL,
    process.env.URL, // Netlify
    process.env.RENDER_EXTERNAL_URL, // Render
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined,
  ]

  const raw = candidates.find((value) => typeof value === 'string' && value.trim().length > 0)
  if (!raw) return 'http://localhost:3000'

  const normalized = raw.trim().replace(/\/+$/, '')
  return /^https?:\/\//.test(normalized) ? normalized : `https://${normalized}`
}

export const SITE_ORIGIN = readOrigin()

export const IS_PRODUCTION_ORIGIN = !SITE_ORIGIN.includes('localhost')

export function absoluteUrl(path: string): string {
  return `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`
}

export const site = {
  name: 'STEPS LAB',
  legalName: 'STEPS LAB',
  founded: '2019',
  email: 'hello@stepslab.studio',
  phone: '+380 63 000 00 00',
  /** E.164 for `tel:` links. */
  phoneHref: '+380630000000',
  location: {
    city: { uk: 'Житомир', en: 'Zhytomyr' } satisfies L10n,
    country: { uk: 'Україна', en: 'Ukraine' } satisfies L10n,
    countryCode: 'UA',
    timezone: 'Europe/Kyiv',
  },
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/stepslab' },
    { label: 'GitHub', href: 'https://github.com/stepslab' },
    { label: 'Behance', href: 'https://www.behance.net/stepslab' },
  ],
  /** Used by the JSON-LD Organization node. */
  get sameAs(): string[] {
    return this.social.map((s) => s.href)
  },
} as const

/**
 * Placeholder contact details are obvious on purpose — a phone number of
 * +380000000000 shipped to v1's production footer. Flip this to `false` once the
 * real values above are filled in and the UI stops labelling them as samples.
 */
export const CONTACTS_ARE_PLACEHOLDERS = true
