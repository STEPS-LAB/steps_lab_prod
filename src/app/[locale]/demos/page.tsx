import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { DemoGrid } from '@/components/demos/DemoGrid'
import { CTASection } from '@/components/sections/CTASection'
import { PageHero, Section } from '@/components/ui/layout'
import { JsonLd } from '@/components/ui/primitives'
import { getDemos } from '@/content'
import { getDictionary } from '@/lib/dictionaries'
import { isLocale, localize, type Locale } from '@/lib/i18n'
import { routes } from '@/lib/routes'
import { breadcrumbSchema, buildMetadata, graph } from '@/lib/seo'
import { absoluteUrl, site } from '@/lib/site'

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = isLocale(params.locale) ? params.locale : 'uk'
  const t = getDictionary(locale)

  return buildMetadata({
    locale,
    path: routes.demos,
    title: t.demos.title,
    description: t.demos.lead,
  })
}

export default function DemosPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound()
  const locale: Locale = params.locale
  const t = getDictionary(locale)
  const demos = getDemos()

  return (
    <>
      <JsonLd
        data={graph([
          breadcrumbSchema(
            [
              { name: site.name, path: routes.home },
              { name: t.demos.eyebrow, path: routes.demos },
            ],
            locale
          ),
          {
            '@type': 'ItemList',
            name: t.demos.title,
            numberOfItems: demos.length,
            itemListElement: demos.map((demo, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: demo.brand,
              url: absoluteUrl(localize(routes.demo(demo.slug), locale)),
            })),
          },
        ])}
      />

      <PageHero eyebrow={t.demos.eyebrow} title={t.demos.title} lead={t.demos.lead} />

      <Section surface="light">
        <DemoGrid demos={demos} locale={locale} />

        <p className="mt-12 max-w-3xl border-t border-stroke pt-6 text-body-sm text-content-tertiary">
          {t.demos.disclaimer}
        </p>
      </Section>

      <CTASection locale={locale} />
    </>
  )
}
