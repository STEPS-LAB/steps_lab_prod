import { getDictionary } from '@/lib/dictionaries'
import type { Locale } from '@/lib/i18n'

/**
 * Locale-less route table. Everything that renders a link reads from here, so the
 * header, footer, sitemap and breadcrumbs cannot disagree — v1 shipped an
 * `/approach` page that the header navigation had no link to.
 */
export const routes = {
  home: '/',
  cases: '/cases',
  case: (slug: string) => `/cases/${slug}`,
  demos: '/demos',
  demo: (slug: string) => `/demos/${slug}`,
  services: '/services',
  service: (slug: string) => `/services/${slug}`,
  approach: '/approach',
  about: '/about',
  contact: '/contact',
} as const

export type NavItem = { href: string; label: string }

/** Primary navigation. Deliberately five items — v1 had eight plus a CTA. */
export function primaryNav(locale: Locale): NavItem[] {
  const t = getDictionary(locale)
  return [
    { href: routes.cases, label: t.nav.cases },
    { href: routes.demos, label: t.nav.demos },
    { href: routes.services, label: t.nav.services },
    { href: routes.approach, label: t.nav.approach },
    { href: routes.about, label: t.nav.about },
  ]
}

export function footerNav(locale: Locale): { title: string; items: NavItem[] }[] {
  const t = getDictionary(locale)
  return [
    {
      title: t.nav.work,
      items: [
        { href: routes.cases, label: t.nav.cases },
        { href: routes.demos, label: t.nav.demos },
      ],
    },
    {
      title: t.nav.services,
      items: [
        { href: routes.services, label: t.nav.services },
        { href: routes.approach, label: t.nav.approach },
      ],
    },
    {
      title: t.nav.about,
      items: [
        { href: routes.about, label: t.nav.about },
        { href: routes.contact, label: t.nav.contact },
      ],
    },
  ]
}
