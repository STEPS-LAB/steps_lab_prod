import type { MetadataRoute } from 'next'
import { getCases, getDemos, getServices } from '@/content'
import { LOCALES, LOCALE_TAG, X_DEFAULT_LOCALE, localize } from '@/lib/i18n'
import { routes } from '@/lib/routes'
import { absoluteUrl } from '@/lib/site'

/**
 * Sitemap.
 *
 * Derived from the content modules rather than a hand-written list, so a new case
 * or demo appears automatically. v1 hardcoded its routes and, as a result, the
 * entire `/concepts` section — the index plus every concept page, twelve URLs
 * across two locales — was missing from the sitemap entirely.
 *
 * Each entry also carries hreflang alternates, which Google reads from the
 * sitemap as well as from the page.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
    { path: routes.home, priority: 1, changeFrequency: 'monthly' },
    { path: routes.cases, priority: 0.9, changeFrequency: 'monthly' },
    { path: routes.demos, priority: 0.9, changeFrequency: 'monthly' },
    { path: routes.services, priority: 0.8, changeFrequency: 'yearly' },
    { path: routes.approach, priority: 0.6, changeFrequency: 'yearly' },
    { path: routes.about, priority: 0.6, changeFrequency: 'yearly' },
    { path: routes.contact, priority: 0.7, changeFrequency: 'yearly' },
  ]

  const contentPaths = [
    ...getCases().map((study) => ({ path: routes.case(study.slug), priority: 0.8, changeFrequency: 'yearly' as const })),
    ...getDemos().map((demo) => ({ path: routes.demo(demo.slug), priority: 0.7, changeFrequency: 'yearly' as const })),
    ...getServices().map((service) => ({ path: routes.service(service.slug), priority: 0.7, changeFrequency: 'yearly' as const })),
  ]

  const all = [...staticPaths, ...contentPaths]

  return all.flatMap(({ path, priority, changeFrequency }) =>
    LOCALES.map((locale) => ({
      url: absoluteUrl(localize(path, locale)),
      // Deliberately omitted: v1 stamped `lastModified: new Date()` on every URL
      // on every request, which tells a crawler "everything changed just now"
      // every time and makes the signal worthless. Set a real date here when the
      // content modules start carrying one.
      changeFrequency,
      priority,
      alternates: {
        languages: {
          ...Object.fromEntries(LOCALES.map((l) => [LOCALE_TAG[l], absoluteUrl(localize(path, l))])),
          'x-default': absoluteUrl(localize(path, X_DEFAULT_LOCALE)),
        },
      },
    }))
  )
}
