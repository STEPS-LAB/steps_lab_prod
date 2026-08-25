import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CaseGallery } from '@/components/cases/CaseGallery'
import {
  CaseFacts,
  CaseMetrics,
  CaseNeighbours,
  CaseSection,
  CaseTestimonials,
} from '@/components/cases/case-parts'
import { CTASection } from '@/components/sections/CTASection'
import { Media, PlaceholderBadge } from '@/components/ui/Media'
import { SectionNav } from '@/components/ui/SectionNav'
import { Section } from '@/components/ui/layout'
import { ArrowIcon, Eyebrow, JsonLd } from '@/components/ui/primitives'
import { getCase, getCaseNeighbours, getCases } from '@/content'
import { getDictionary } from '@/lib/dictionaries'
import { LOCALES, isLocale, localize, pick, type Locale } from '@/lib/i18n'
import { routes } from '@/lib/routes'
import { breadcrumbSchema, buildMetadata, graph } from '@/lib/seo'
import { absoluteUrl, site } from '@/lib/site'
import { disciplineLabel } from '@/lib/taxonomy'

/** Every case in every locale is prerendered — no runtime data fetching at all. */
export function generateStaticParams() {
  return LOCALES.flatMap((locale) => getCases().map((study) => ({ locale, slug: study.slug })))
}

export function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string }
}): Metadata {
  const locale = isLocale(params.locale) ? params.locale : 'uk'
  const study = getCase(params.slug)
  if (!study) return {}

  return buildMetadata({
    locale,
    path: routes.case(study.slug),
    title: pick(study.seo.title, locale),
    description: pick(study.seo.description, locale),
    type: 'article',
  })
}

export default function CaseDetailPage({
  params,
}: {
  params: { locale: string; slug: string }
}) {
  if (!isLocale(params.locale)) notFound()
  const locale: Locale = params.locale
  const study = getCase(params.slug)
  if (!study) notFound()

  const t = getDictionary(locale)
  const neighbours = getCaseNeighbours(study.slug)

  const sections = [
    study.challenge,
    study.solution,
    ...study.sections,
  ]

  const navItems = [
    ...sections.map((section) => ({ id: section.id, label: pick(section.heading, locale) })),
    ...(study.shots.length > 0 ? [{ id: 'screens', label: t.cases.screens }] : []),
    { id: 'results', label: t.cases.results },
    ...(study.testimonials ? [{ id: 'testimonials', label: t.cases.testimonials }] : []),
  ]

  // Real host in the fake address bar when the project is publicly visitable;
  // an obviously-fake one otherwise, so a screenshot never implies a live URL
  // that does not exist.
  const domain = study.liveUrl
    ? new URL(study.liveUrl).host
    : `${study.slug}.example`

  return (
    <>
      <JsonLd
        data={graph([
          breadcrumbSchema(
            [
              { name: site.name, path: routes.home },
              { name: t.cases.eyebrow, path: routes.cases },
              { name: pick(study.title, locale), path: routes.case(study.slug) },
            ],
            locale
          ),
          {
            '@type': 'CreativeWork',
            '@id': absoluteUrl(localize(routes.case(study.slug), locale)) + '#case',
            name: pick(study.title, locale),
            headline: pick(study.seo.title, locale),
            description: pick(study.seo.description, locale),
            about: pick(study.industry, locale),
            dateCreated: study.year,
            inLanguage: locale,
            image: absoluteUrl(study.hero.src),
            creator: { '@id': `${absoluteUrl('/')}#organization` },
            keywords: study.stack.join(', '),
          },
        ])}
      />

      {/* ------------------------------------------------------------- hero */}
      <section data-surface="dark" className="relative overflow-hidden bg-surface text-content">
        <div className="aurora" aria-hidden="true" />
        <div className="noise" aria-hidden="true" />

        <div className="shell relative pb-10 pt-10 md:pb-14 md:pt-14">
          <nav aria-label={t.cases.eyebrow}>
            <Link
              href={localize(routes.cases, locale)}
              className="inline-flex min-h-[2.75rem] items-center gap-2 text-body-sm text-content-secondary no-underline transition-colors hover:text-content"
            >
              <ArrowIcon className="rotate-180" />
              {t.cases.eyebrow}
            </Link>
          </nav>

          <div className="mt-7 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <Eyebrow className="mb-4">{pick(disciplineLabel[study.discipline], locale)}</Eyebrow>
              <h1 className="text-display-lg text-content">{pick(study.title, locale)}</h1>
              <p className="mt-5 max-w-2xl text-body-lg text-content-secondary">
                {pick(study.tagline, locale)}
              </p>
            </div>

            <p className="max-w-md text-body text-content-secondary lg:pb-1">
              {pick(study.summary, locale)}
            </p>
          </div>
        </div>

        {/* Full-bleed hero image at its true 16:9 ratio — not cropped into a band. */}
        <div className="shell-wide relative pb-14 md:pb-20">
          <div className="relative overflow-hidden rounded-panel border border-stroke bg-surface-overlay shadow-[var(--shadow-lift)]">
            <div className="relative aspect-[16/9]">
              <Media
                asset={study.hero}
                locale={locale}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1600px"
              />
            </div>
            {study.hero.placeholder ? (
              <div className="absolute right-4 top-4">
                <PlaceholderBadge
                  label={t.common.placeholderBadge}
                  title={t.common.placeholderTooltip}
                />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- body */}
      <Section surface="light" bleed className="bg-surface">
        <div className="shell section">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
            {/* Content column comes first in the DOM so it is what a reader meets. */}
            <div className="min-w-0 space-y-16 md:space-y-20 lg:order-1">
              {sections.map((section) => (
                <CaseSection key={section.id} section={section} locale={locale} />
              ))}

              {study.shots.length > 0 ? (
                <section id="screens" aria-labelledby="screens-heading" className="scroll-mt-32">
                  <h2 id="screens-heading" className="text-display-sm text-content">
                    {t.cases.screens}
                  </h2>
                  <div className="mt-7">
                    <CaseGallery shots={study.shots} locale={locale} browserLabel={domain} />
                  </div>
                </section>
              ) : null}

              <section id="results" aria-labelledby="results-heading" className="scroll-mt-32">
                <h2 id="results-heading" className="text-display-sm text-content">
                  {t.cases.results}
                </h2>
                <div className="mt-7">
                  <CaseMetrics
                    metrics={study.metrics}
                    locale={locale}
                    note={t.cases.metricsNote}
                  />
                </div>
              </section>

              {study.testimonials ? (
                <section
                  id="testimonials"
                  aria-labelledby="testimonials-heading"
                  className="scroll-mt-32"
                >
                  <h2 id="testimonials-heading" className="text-display-sm text-content">
                    {t.cases.testimonials}
                  </h2>
                  <div className="mt-7">
                    <CaseTestimonials testimonials={study.testimonials} locale={locale} />
                  </div>
                </section>
              ) : null}
            </div>

            {/* Sidebar: facts, then a scroll-spy table of contents. */}
            <aside className="space-y-8 lg:order-2">
              <CaseFacts study={study} locale={locale} />
              <SectionNav items={navItems} label={t.cases.onThisPage} className="hidden lg:block" />
            </aside>
          </div>
        </div>
      </Section>

      {neighbours ? (
        <Section surface="dark" className="bg-surface-sunken">
          <CaseNeighbours prev={neighbours.prev} next={neighbours.next} locale={locale} />
        </Section>
      ) : null}

      <CTASection locale={locale} />
    </>
  )
}
