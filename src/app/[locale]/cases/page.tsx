import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { CaseGrid } from '@/components/cases/CaseGrid'
import { CTASection } from '@/components/sections/CTASection'
import { PageHero, Section } from '@/components/ui/layout'
import { JsonLd } from '@/components/ui/primitives'
import { getCases } from '@/content'
import { getDictionary } from '@/lib/dictionaries'
import { isLocale, localize, pick, type Locale } from '@/lib/i18n'
import { routes } from '@/lib/routes'
import { breadcrumbSchema, buildMetadata, graph } from '@/lib/seo'
import { absoluteUrl, site } from '@/lib/site'
import { disciplineLabel } from '@/lib/taxonomy'

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = isLocale(params.locale) ? params.locale : 'uk'
  const t = getDictionary(locale)

  return buildMetadata({
    locale,
    path: routes.cases,
    title: t.cases.title,
    description: t.cases.lead,
  })
}

export default function CasesPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound()
  const locale: Locale = params.locale
  const t = getDictionary(locale)
  const studies = getCases()

  return (
    <>
      <JsonLd
        data={graph([
          breadcrumbSchema(
            [
              { name: site.name, path: routes.home },
              { name: t.cases.eyebrow, path: routes.cases },
            ],
            locale
          ),
          {
            '@type': 'ItemList',
            name: t.cases.title,
            numberOfItems: studies.length,
            itemListElement: studies.map((study, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: pick(study.title, locale),
              url: absoluteUrl(localize(routes.case(study.slug), locale)),
            })),
          },
        ])}
      />

      <PageHero
        eyebrow={t.cases.eyebrow}
        title={t.cases.title}
        lead={t.cases.lead}
        meta={[
          { label: t.cases.filterAll, value: String(studies.length) },
          {
            label: t.cases.filterLabel,
            value: [...new Set(studies.map((s) => s.discipline))]
              .map((d) => pick(disciplineLabel[d], locale))
              .join(' · '),
          },
        ]}
      />

      <Section surface="dark" className="bg-surface-sunken">
        <CaseGrid studies={studies} locale={locale} filterLabels={disciplineLabel} />
      </Section>

      <CTASection locale={locale} />
    </>
  )
}
