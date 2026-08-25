import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CTASection } from '@/components/sections/CTASection'
import { Section } from '@/components/ui/layout'
import { ArrowIcon, Eyebrow, JsonLd } from '@/components/ui/primitives'
import { getService, getServices } from '@/content'
import { getDictionary } from '@/lib/dictionaries'
import { LOCALES, isLocale, localize, pick, type Locale } from '@/lib/i18n'
import { routes } from '@/lib/routes'
import { breadcrumbSchema, buildMetadata, graph } from '@/lib/seo'
import { absoluteUrl, site } from '@/lib/site'

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => getServices().map((service) => ({ locale, slug: service.slug })))
}

export function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string }
}): Metadata {
  const locale = isLocale(params.locale) ? params.locale : 'uk'
  const service = getService(params.slug)
  if (!service) return {}

  return buildMetadata({
    locale,
    path: routes.service(service.slug),
    title: pick(service.seo.title, locale),
    description: pick(service.seo.description, locale),
  })
}

export default function ServiceDetailPage({
  params,
}: {
  params: { locale: string; slug: string }
}) {
  if (!isLocale(params.locale)) notFound()
  const locale: Locale = params.locale
  const service = getService(params.slug)
  if (!service) notFound()

  const t = getDictionary(locale)
  const others = getServices().filter((s) => s.slug !== service.slug)

  return (
    <>
      <JsonLd
        data={graph([
          breadcrumbSchema(
            [
              { name: site.name, path: routes.home },
              { name: t.services.eyebrow, path: routes.services },
              { name: pick(service.title, locale), path: routes.service(service.slug) },
            ],
            locale
          ),
          {
            '@type': 'Service',
            '@id': absoluteUrl(localize(routes.service(service.slug), locale)) + '#service',
            name: pick(service.title, locale),
            description: pick(service.summary, locale),
            provider: { '@id': `${absoluteUrl('/')}#organization` },
            areaServed: 'Worldwide',
            offers: {
              '@type': 'Offer',
              priceCurrency: 'USD',
              price: service.priceFrom.replace(/[^\d]/g, ''),
              priceSpecification: {
                '@type': 'PriceSpecification',
                minPrice: service.priceFrom.replace(/[^\d]/g, ''),
                priceCurrency: 'USD',
              },
            },
          },
        ])}
      />

      <section data-surface="dark" className="relative overflow-hidden bg-surface text-content">
        <div className="aurora" aria-hidden="true" />
        <div className="noise" aria-hidden="true" />

        <div className="shell relative pb-14 pt-10 md:pb-20 md:pt-14">
          <nav aria-label={t.services.eyebrow}>
            <Link
              href={localize(routes.services, locale)}
              className="inline-flex min-h-[2.75rem] items-center gap-2 text-body-sm text-content-secondary no-underline transition-colors hover:text-content"
            >
              <ArrowIcon className="rotate-180" />
              {t.services.eyebrow}
            </Link>
          </nav>

          <div className="mt-7 max-w-3xl">
            <Eyebrow className="mb-4">{t.services.eyebrow}</Eyebrow>
            <h1 className="text-display-lg text-content">{pick(service.title, locale)}</h1>
            <p className="mt-5 text-body-lg text-content-secondary">
              {pick(service.tagline, locale)}
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-stroke pt-7 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-overline uppercase text-content-tertiary">
                {t.services.from}
              </dt>
              <dd className="mt-1.5 text-title text-content">{service.priceFrom}</dd>
            </div>
            <div>
              <dt className="font-mono text-overline uppercase text-content-tertiary">
                {t.services.timeline}
              </dt>
              <dd className="mt-1.5 text-title text-content">{pick(service.timeline, locale)}</dd>
            </div>
          </dl>
        </div>
      </section>

      <Section surface="light">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
          <div className="min-w-0 space-y-14">
            <section aria-labelledby="summary-heading">
              <h2 id="summary-heading" className="sr-only">
                {pick(service.title, locale)}
              </h2>
              <p className="max-w-prose text-body-lg text-content-secondary">
                {pick(service.summary, locale)}
              </p>
            </section>

            <section aria-labelledby="process-heading">
              <h2 id="process-heading" className="text-display-sm text-content">
                {t.services.process}
              </h2>
              <ol className="mt-7 list-none space-y-px overflow-hidden rounded-panel border border-stroke bg-stroke p-0">
                {service.process.map((step, index) => (
                  <li
                    key={pick(step.title, locale)}
                    className="flex flex-col gap-3 bg-surface-raised p-6 sm:flex-row sm:gap-7 md:p-7"
                  >
                    <span className="font-mono text-caption text-accent-text sm:w-10 sm:shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="text-title text-content">{pick(step.title, locale)}</h3>
                      <p className="mt-2 text-body-sm text-content-secondary">
                        {pick(step.text, locale)}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="deliverables-heading">
              <h2 id="deliverables-heading" className="text-display-sm text-content">
                {t.services.deliverables}
              </h2>
              <ul className="mt-7 list-none space-y-3 p-0">
                {pick(service.deliverables, locale).map((item) => (
                  <li key={item} className="flex gap-3 border-b border-stroke pb-3 text-body text-content-secondary">
                    <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent-text" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-8">
            <div className="rounded-panel border border-stroke bg-surface-raised p-6 md:p-7">
              <h2 className="font-mono text-overline uppercase text-content-tertiary">
                {t.services.goodFor}
              </h2>
              <ul className="mt-4 list-none space-y-3 p-0">
                {pick(service.goodFor, locale).map((item) => (
                  <li key={item} className="text-body-sm text-content-secondary">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <nav aria-label={t.services.title} className="rounded-panel border border-stroke bg-surface-raised p-6 md:p-7">
              <h2 className="font-mono text-overline uppercase text-content-tertiary">
                {t.services.title}
              </h2>
              <ul className="mt-4 list-none space-y-1 p-0">
                {others.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={localize(routes.service(item.slug), locale)}
                      className="flex min-h-[2.5rem] items-center justify-between gap-3 text-body-sm text-content-secondary no-underline transition-colors hover:text-content"
                    >
                      {pick(item.title, locale)}
                      <ArrowIcon className="shrink-0 text-content-tertiary" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </Section>

      <CTASection locale={locale} />
    </>
  )
}
