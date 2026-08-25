import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { DeviceStage } from '@/components/demos/DeviceStage'
import { CTASection } from '@/components/sections/CTASection'
import { Media } from '@/components/ui/Media'
import { Section } from '@/components/ui/layout'
import { ArrowIcon, Eyebrow, JsonLd, Tag } from '@/components/ui/primitives'
import { getDemo, getDemoNeighbours, getDemos } from '@/content'
import { getDictionary } from '@/lib/dictionaries'
import { LOCALES, isLocale, localize, pick, type Locale } from '@/lib/i18n'
import { routes } from '@/lib/routes'
import { breadcrumbSchema, buildMetadata, graph } from '@/lib/seo'
import { absoluteUrl, site } from '@/lib/site'
import { sectorLabel } from '@/lib/taxonomy'

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => getDemos().map((demo) => ({ locale, slug: demo.slug })))
}

export function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string }
}): Metadata {
  const locale = isLocale(params.locale) ? params.locale : 'uk'
  const demo = getDemo(params.slug)
  if (!demo) return {}

  return buildMetadata({
    locale,
    path: routes.demo(demo.slug),
    title: pick(demo.seo.title, locale),
    description: pick(demo.seo.description, locale),
    type: 'article',
  })
}

export default function DemoDetailPage({
  params,
}: {
  params: { locale: string; slug: string }
}) {
  if (!isLocale(params.locale)) notFound()
  const locale: Locale = params.locale
  const demo = getDemo(params.slug)
  if (!demo) notFound()

  const t = getDictionary(locale)
  const neighbours = getDemoNeighbours(demo.slug)

  return (
    <>
      <JsonLd
        data={graph([
          breadcrumbSchema(
            [
              { name: site.name, path: routes.home },
              { name: t.demos.eyebrow, path: routes.demos },
              { name: demo.brand, path: routes.demo(demo.slug) },
            ],
            locale
          ),
          {
            '@type': 'CreativeWork',
            '@id': absoluteUrl(localize(routes.demo(demo.slug), locale)) + '#demo',
            name: `${demo.brand} — ${pick(demo.tagline, locale)}`,
            description: pick(demo.seo.description, locale),
            genre: pick(sectorLabel[demo.sector], locale),
            inLanguage: locale,
            image: absoluteUrl(demo.cover.src),
            creator: { '@id': `${absoluteUrl('/')}#organization` },
            // Explicitly not a client engagement.
            creditText: t.demos.disclaimer,
          },
        ])}
      />

      {/* ------------------------------------------------------------- hero */}
      <section data-surface="dark" className="relative overflow-hidden bg-surface text-content">
        <div className="aurora" aria-hidden="true" />
        <div className="grid-field" aria-hidden="true" />
        <div className="noise" aria-hidden="true" />

        <div className="shell relative pb-12 pt-10 md:pb-16 md:pt-14">
          <nav aria-label={t.demos.eyebrow}>
            <Link
              href={localize(routes.demos, locale)}
              className="inline-flex min-h-[2.75rem] items-center gap-2 text-body-sm text-content-secondary no-underline transition-colors hover:text-content"
            >
              <ArrowIcon className="rotate-180" />
              {t.demos.eyebrow}
            </Link>
          </nav>

          <div className="mt-7 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <Eyebrow className="mb-4">{pick(sectorLabel[demo.sector], locale)}</Eyebrow>
              <h1 className="text-display-lg text-content">{demo.brand}</h1>
              <p className="mt-5 max-w-2xl text-body-lg text-content-secondary">
                {pick(demo.tagline, locale)}
              </p>
            </div>

            <p className="max-w-md text-body text-content-secondary lg:pb-1">
              {pick(demo.summary, locale)}
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ device stage */}
      <Section surface="light" className="bg-surface-sunken">
        <DeviceStage demo={demo} locale={locale} priority />
      </Section>

      {/* ------------------------------------------------------------ premise */}
      <Section surface="light">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
          <div className="min-w-0">
            <h2 className="text-display-sm text-content">{t.demos.whatChanged}</h2>
            <p className="mt-5 max-w-prose text-body-lg text-content-secondary">
              {pick(demo.premise, locale)}
            </p>

            <ul className="mt-10 grid list-none gap-px overflow-hidden rounded-panel border border-stroke bg-stroke p-0 sm:grid-cols-2">
              {demo.improvements.map((item, index) => (
                <li key={pick(item.title, locale)} className="bg-surface-raised p-6 md:p-7">
                  <span className="font-mono text-caption text-accent-text">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 text-title text-content">{pick(item.title, locale)}</h3>
                  <p className="mt-2.5 text-body-sm text-content-secondary">
                    {pick(item.text, locale)}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-8">
            <div className="rounded-panel border border-stroke bg-surface-raised p-6 md:p-7">
              <h3 className="font-mono text-overline uppercase text-content-tertiary">
                {t.demos.stack}
              </h3>
              <ul className="mt-4 flex list-none flex-wrap gap-2 p-0">
                {demo.stack.map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>

              {demo.liveUrl ? (
                <a
                  href={demo.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-[2.75rem] items-center gap-2 text-body-sm text-accent-text no-underline"
                >
                  {t.actions.liveSite}
                  <ArrowIcon className="-rotate-45" />
                </a>
              ) : null}
            </div>

            <p className="rounded-panel border border-stroke bg-surface-sunken p-6 text-body-sm text-content-tertiary">
              {t.demos.disclaimer}
            </p>
          </aside>
        </div>
      </Section>

      {/* -------------------------------------------------------- neighbours */}
      {neighbours ? (
        <Section surface="dark" className="bg-surface-sunken">
          <nav aria-label={t.demos.nextDemo} className="grid gap-6 md:grid-cols-2">
            {[
              { demo: neighbours.prev, label: t.demos.prevDemo, direction: 'prev' as const },
              { demo: neighbours.next, label: t.demos.nextDemo, direction: 'next' as const },
            ].map(({ demo: item, label, direction }) => (
              <Link
                key={direction}
                href={localize(routes.demo(item.slug), locale)}
                className="group flex items-center gap-5 rounded-panel border border-stroke bg-surface-raised p-4 no-underline transition-colors hover:border-stroke-strong"
              >
                <div className="relative hidden aspect-[16/10] w-32 shrink-0 overflow-hidden rounded-lg bg-surface-overlay sm:block">
                  <Media asset={item.cover} locale={locale} fill sizes="128px" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-caption text-content-tertiary">{label}</p>
                  <p className="mt-1 truncate text-title text-content">{item.brand}</p>
                </div>
                <ArrowIcon
                  className={
                    direction === 'prev'
                      ? 'rotate-180 text-content-tertiary transition-transform group-hover:-translate-x-1'
                      : 'text-content-tertiary transition-transform group-hover:translate-x-1'
                  }
                />
              </Link>
            ))}
          </nav>
        </Section>
      ) : null}

      <CTASection locale={locale} />
    </>
  )
}
