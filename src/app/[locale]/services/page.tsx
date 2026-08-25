import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CTASection } from '@/components/sections/CTASection'
import { PageHero, Section } from '@/components/ui/layout'
import { ArrowIcon, JsonLd } from '@/components/ui/primitives'
import { getServices } from '@/content'
import { getDictionary } from '@/lib/dictionaries'
import { isLocale, localize, pick, type Locale } from '@/lib/i18n'
import { routes } from '@/lib/routes'
import { breadcrumbSchema, buildMetadata, graph } from '@/lib/seo'
import { absoluteUrl, site } from '@/lib/site'

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = isLocale(params.locale) ? params.locale : 'uk'
  const t = getDictionary(locale)

  return buildMetadata({
    locale,
    path: routes.services,
    title: t.services.title,
    description: t.services.lead,
  })
}

export default function ServicesPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound()
  const locale: Locale = params.locale
  const t = getDictionary(locale)
  const services = getServices()

  return (
    <>
      <JsonLd
        data={graph([
          breadcrumbSchema(
            [
              { name: site.name, path: routes.home },
              { name: t.services.eyebrow, path: routes.services },
            ],
            locale
          ),
          ...services.map((service) => ({
            '@type': 'Service',
            '@id': absoluteUrl(localize(routes.service(service.slug), locale)) + '#service',
            name: pick(service.title, locale),
            description: pick(service.summary, locale),
            serviceType: pick(service.title, locale),
            provider: { '@id': `${absoluteUrl('/')}#organization` },
            areaServed: 'Worldwide',
            url: absoluteUrl(localize(routes.service(service.slug), locale)),
          })),
        ])}
      />

      <PageHero eyebrow={t.services.eyebrow} title={t.services.title} lead={t.services.lead} />

      <Section surface="light">
        <ul className="grid list-none gap-6 p-0 md:grid-cols-2 md:gap-7">
          {services.map((service, index) => (
            <li key={service.slug}>
              <article className="group relative flex h-full flex-col rounded-panel border border-stroke bg-surface-raised p-7 transition-colors hover:border-stroke-strong md:p-8">
                <span className="font-mono text-caption text-content-tertiary">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <h2 className="mt-4 text-display-sm text-content">
                  <Link
                    href={localize(routes.service(service.slug), locale)}
                    className="no-underline after:absolute after:inset-0 after:content-['']"
                  >
                    {pick(service.title, locale)}
                  </Link>
                </h2>

                <p className="mt-3 text-body text-content-secondary">
                  {pick(service.tagline, locale)}
                </p>

                <ul className="mt-6 list-none space-y-2 p-0">
                  {pick(service.deliverables, locale)
                    .slice(0, 3)
                    .map((item) => (
                      <li key={item} className="flex gap-2.5 text-body-sm text-content-secondary">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-text"
                        />
                        {item}
                      </li>
                    ))}
                </ul>

                <div className="mt-auto flex items-end justify-between gap-4 border-t border-stroke pt-6 [margin-top:2rem]">
                  <div>
                    <p className="font-mono text-caption text-content-tertiary">
                      {t.services.from}
                    </p>
                    <p className="mt-1 text-title text-content">{service.priceFrom}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-body-sm text-accent-text">
                    {t.actions.viewService}
                    <ArrowIcon className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Section>

      <CTASection locale={locale} />
    </>
  )
}
