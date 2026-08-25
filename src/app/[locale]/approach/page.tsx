import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { CTASection } from '@/components/sections/CTASection'
import { PageHero, Section } from '@/components/ui/layout'
import { JsonLd, SectionHeader } from '@/components/ui/primitives'
import { aiBoundary, approachSteps, speedReasons } from '@/content'
import { getDictionary } from '@/lib/dictionaries'
import { isLocale, pick, type Locale } from '@/lib/i18n'
import { routes } from '@/lib/routes'
import { breadcrumbSchema, buildMetadata, graph } from '@/lib/seo'
import { site } from '@/lib/site'

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = isLocale(params.locale) ? params.locale : 'uk'
  const t = getDictionary(locale)

  return buildMetadata({
    locale,
    path: routes.approach,
    title: t.approach.title,
    description: t.approach.lead,
  })
}

export default function ApproachPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound()
  const locale: Locale = params.locale
  const t = getDictionary(locale)

  return (
    <>
      <JsonLd
        data={graph([
          breadcrumbSchema(
            [
              { name: site.name, path: routes.home },
              { name: t.approach.eyebrow, path: routes.approach },
            ],
            locale
          ),
          {
            '@type': 'HowTo',
            name: t.approach.title,
            description: t.approach.lead,
            step: approachSteps.map((step, index) => ({
              '@type': 'HowToStep',
              position: index + 1,
              name: pick(step.title, locale),
              text: pick(step.text, locale),
            })),
          },
        ])}
      />

      <PageHero eyebrow={t.approach.eyebrow} title={t.approach.title} lead={t.approach.lead} />

      <Section surface="light">
        <ol className="list-none p-0">
          {approachSteps.map((step, index) => (
            <li
              key={step.id}
              className="grid gap-5 border-t border-stroke py-9 last:border-b md:grid-cols-[4rem_1fr_16rem] md:gap-10"
            >
              <span className="font-mono text-caption text-accent-text">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div className="min-w-0">
                <h2 className="text-display-sm text-content">{pick(step.title, locale)}</h2>
                <p className="mt-3 max-w-prose text-body-lg text-content-secondary">
                  {pick(step.text, locale)}
                </p>
              </div>

              <dl className="space-y-4 md:text-right">
                <div>
                  <dt className="font-mono text-overline uppercase text-content-tertiary">
                    {locale === 'uk' ? 'Що отримуєте' : 'You receive'}
                  </dt>
                  <dd className="mt-1.5 text-body-sm text-content">{pick(step.artifact, locale)}</dd>
                </div>
                <div>
                  <dt className="font-mono text-overline uppercase text-content-tertiary">
                    {locale === 'uk' ? 'Термін' : 'Duration'}
                  </dt>
                  <dd className="mt-1.5 text-body-sm text-content">{pick(step.duration, locale)}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </Section>

      {/* ------------------------------------------------------ why it is fast
          Placed after the stage list, which is exactly where a reader who has
          just seen "1–5 weeks" starts wondering how that is possible. */}
      <Section surface="dark" className="bg-surface-sunken" labelledBy="speed-heading">
        <SectionHeader
          eyebrow={t.approach.eyebrow}
          title={<span id="speed-heading">{t.approach.speedTitle}</span>}
          lead={t.approach.speedLead}
        />

        <ol className="mt-10 grid list-none gap-px overflow-hidden rounded-panel border border-stroke bg-stroke p-0 lg:grid-cols-3">
          {speedReasons.map((reason, index) => (
            <li key={reason.title.en} className="bg-surface p-6 md:p-7">
              <span className="font-mono text-caption text-accent-text">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 text-title text-content">{pick(reason.title, locale)}</h3>
              <p className="mt-2.5 text-body-sm text-content-secondary">
                {pick(reason.text, locale)}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10 rounded-panel border border-stroke bg-surface p-6 md:mt-12 md:p-9">
          <h3 className="text-display-sm text-content">{t.approach.aiTitle}</h3>

          <div className="mt-7 grid gap-px overflow-hidden rounded-card border border-stroke bg-stroke sm:grid-cols-2">
            <div className="bg-surface-raised p-6">
              <h4 className="font-mono text-overline uppercase text-content-tertiary">
                {t.approach.aiDoes}
              </h4>
              <ul className="mt-4 list-none space-y-2.5 p-0">
                {pick(aiBoundary.does, locale).map((item) => (
                  <li key={item} className="flex gap-3 text-body-sm text-content-secondary">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal-live" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-surface-raised p-6">
              <h4 className="font-mono text-overline uppercase text-content-tertiary">
                {t.approach.aiNever}
              </h4>
              <ul className="mt-4 list-none space-y-2.5 p-0">
                {pick(aiBoundary.never, locale).map((item) => (
                  <li key={item} className="flex gap-3 text-body-sm text-content-secondary">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-3 w-3 shrink-0 rounded-full border border-content-tertiary"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-7 max-w-prose text-body text-content-secondary">
            {pick(aiBoundary.control, locale)}
          </p>
          <p className="mt-4 max-w-prose border-l-2 border-accent-text pl-5 text-body-lg text-content">
            {pick(aiBoundary.accountability, locale)}
          </p>
        </div>
      </Section>

      <CTASection locale={locale} />
    </>
  )
}
