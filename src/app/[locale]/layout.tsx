import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono, Manrope } from 'next/font/google'
import { notFound } from 'next/navigation'
import '@/app/globals.css'

import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { JsonLd } from '@/components/ui/primitives'
import { getDictionary } from '@/lib/dictionaries'
import { LOCALES, LOCALE_TAG, isLocale, type Locale } from '@/lib/i18n'
import { primaryNav } from '@/lib/routes'
import { graph, organizationSchema, websiteSchema } from '@/lib/seo'
import { SITE_ORIGIN, site } from '@/lib/site'

/**
 * This is the ROOT layout: there is no `app/layout.tsx`.
 *
 * That is deliberate — it is the only way `<html lang>` can reflect the actual
 * locale. v1 hardcoded `lang="en"` in a root layout above the `[locale]` segment,
 * so every Ukrainian page declared itself English, contradicting its own hreflang
 * and making screen readers pronounce Ukrainian with English phonetics.
 */

const display = Manrope({
  subsets: ['latin', 'cyrillic'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  // `swap`, not `optional`: with `optional` a slow connection silently falls back
  // to a system font forever, which is what v1 shipped.
  display: 'swap',
})

const text = Inter({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600'],
  variable: '--font-text',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

/** Both locales are known at build time, so every page can be static. */
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0b0d12' },
    { media: '(prefers-color-scheme: light)', color: '#0b0d12' },
  ],
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  // Never block pinch-zoom.
  maximumScale: 5,
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const locale = isLocale(params.locale) ? params.locale : 'uk'
  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: {
      default: `${site.name} — ${locale === 'uk' ? 'веб-студія' : 'web studio'}`,
      template: `%s | ${site.name}`,
    },
    applicationName: site.name,
    authors: [{ name: site.name, url: SITE_ORIGIN }],
    creator: site.name,
    publisher: site.name,
    formatDetection: { telephone: false, address: false, email: false },
  }
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { locale: string }
}) {
  if (!isLocale(params.locale)) notFound()
  const locale: Locale = params.locale
  const dict = getDictionary(locale)

  return (
    <html
      lang={LOCALE_TAG[locale]}
      data-surface="dark"
      className={`${display.variable} ${text.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh bg-surface text-content">
        <JsonLd data={graph([organizationSchema(locale), websiteSchema(locale)])} />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-3 focus:text-content-onAccent"
        >
          {dict.nav.skipToContent}
        </a>

        <SiteHeader locale={locale} dict={dict} nav={primaryNav(locale)} />

        <main id="main" className="pt-[var(--header-h)]">
          {children}
        </main>

        <SiteFooter locale={locale} />
      </body>
    </html>
  )
}
