import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CaseCard } from '@/components/cases/CaseCard'
import { DemoCard } from '@/components/demos/DemoCard'
import { CTASection } from '@/components/sections/CTASection'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/layout'
import {
  ArrowIcon,
  Eyebrow,
  Hairline,
  LinkButton,
  SectionHeader,
  Tag,
} from '@/components/ui/primitives'
import { approachSteps, getFeaturedCases, getFeaturedDemos, getServices, stack } from '@/content'
import { getDictionary } from '@/lib/dictionaries'
import { isLocale, localize, pick, type Locale } from '@/lib/i18n'
import { routes } from '@/lib/routes'
import { buildMetadata } from '@/lib/seo'

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = isLocale(params.locale) ? params.locale : 'uk'
  const t = getDictionary(locale)

  return buildMetadata({
    locale,
    path: routes.home,
    // Written for the person searching, not for a developer: what they get, not
    // what it is built with.
    title:
      locale === 'uk'
        ? 'STEPS LAB — сайти для бізнесу, які приносять клієнтів'
        : 'STEPS LAB — websites for business that bring in customers',
    description: t.home.heroLead,
  })
}

export default function HomePage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound()
  const locale: Locale = params.locale
  const t = getDictionary(locale)

  const featuredCases = getFeaturedCases(3)
  const featuredDemos = getFeaturedDemos(3)
  const services = getServices()

  return (
    <>
      {/* ------------------------------------------------------------- hero */}
      <section
        data-surface="dark"
        className="relative overflow-hidden bg-surface text-content"
        aria-labelledby="hero-heading"
      >
        <div className="aurora" aria-hidden="true" />
        <div className="grid-field" aria-hidden="true" />
        <div className="noise" aria-hidden="true" />

        <div className="shell relative pb-16 pt-16 md:pb-24 md:pt-24 lg:pb-28 lg:pt-28">
          <Reveal>
            <Eyebrow className="mb-6">{t.home.eyebrow}</Eyebrow>
          </Reveal>

          <Reveal delay={60}>
            <h1 id="hero-heading" className="max-w-5xl text-display-xl text-content">
              {t.home.heroTitle.map((line, index) => (
                <span key={line} className="block">
                  {index === t.home.heroTitle.length - 1 ? (
                    <span className="text-content-secondary">{line}</span>
                  ) : (
                    line
                  )}
                </span>
              ))}
            </h1>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-7 max-w-2xl text-body-lg text-content-secondary">{t.home.heroLead}</p>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <LinkButton href={localize(routes.contact, locale)} size="lg">
                {t.actions.startProject}
              </LinkButton>
              <LinkButton href={localize(routes.cases, locale)} tone="secondary" size="lg">
                {t.actions.viewAllCases}
              </LinkButton>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-8 inline-flex items-center gap-2.5 font-mono text-caption text-content-tertiary">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 animate-pulse-soft rounded-full bg-signal-live"
              />
              {t.home.heroNote}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------ work */}
      <Section id="work" surface="dark" className="bg-surface-sunken" labelledBy="work-heading">
        <Reveal>
          <SectionHeader
            eyebrow={t.nav.work}
            title={<span id="work-heading">{t.home.workTitle}</span>}
            lead={t.home.workLead}
            action={
              <Link
                href={localize(routes.cases, locale)}
                className="inline-flex items-center gap-2 text-body-sm text-accent-text no-underline"
              >
                {t.actions.viewAllCases}
                <ArrowIcon />
              </Link>
            }
          />
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-7">
          {featuredCases.map((study, index) => (
            <Reveal
              key={study.slug}
              delay={index * 80}
              className={index === 0 ? 'md:col-span-2' : undefined}
            >
              <CaseCard
                study={study}
                locale={locale}
                size={index === 0 ? 'lg' : 'md'}
                priority={index === 0}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ----------------------------------------------------------- demos */}
      <Section id="demos" surface="light" labelledBy="demos-heading">
        <Reveal>
          <SectionHeader
            eyebrow={t.demos.eyebrow}
            title={<span id="demos-heading">{t.home.demosTitle}</span>}
            lead={t.home.demosLead}
            action={
              <Link
                href={localize(routes.demos, locale)}
                className="inline-flex items-center gap-2 text-body-sm text-accent-text no-underline"
              >
                {t.actions.viewAllDemos}
                <ArrowIcon />
              </Link>
            }
          />
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredDemos.map((demo, index) => (
            <Reveal key={demo.slug} delay={index * 80}>
              <DemoCard demo={demo} locale={locale} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* -------------------------------------------------------- services */}
      <Section id="services" surface="dark" labelledBy="services-heading">
        <Reveal>
          <SectionHeader
            eyebrow={t.services.eyebrow}
            title={<span id="services-heading">{t.home.servicesTitle}</span>}
            lead={t.home.servicesLead}
          />
        </Reveal>

        <ul className="mt-10 list-none p-0">
          {services.map((service, index) => (
            <Reveal as="li" key={service.slug} delay={index * 60}>
              <Link
                href={localize(routes.service(service.slug), locale)}
                className="group flex flex-col gap-4 border-t border-stroke py-7 no-underline transition-colors last:border-b md:flex-row md:items-baseline md:gap-10"
              >
                <span className="font-mono text-caption text-content-tertiary md:w-10 md:shrink-0">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className="md:w-[26%] md:shrink-0">
                  <span className="block text-display-sm text-content transition-colors group-hover:text-accent-text">
                    {pick(service.title, locale)}
                  </span>
                </span>

                <span className="flex-1 text-body text-content-secondary">
                  {pick(service.summary, locale)}
                </span>

                <span className="flex items-center gap-3 md:shrink-0">
                  <span className="font-mono text-caption text-content-tertiary">
                    {t.services.from} {service.priceFrom}
                  </span>
                  <ArrowIcon className="text-content-tertiary transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* -------------------------------------------------------- approach */}
      <Section id="approach" surface="dark" className="bg-surface-sunken" labelledBy="approach-heading">
        <Reveal>
          <SectionHeader
            eyebrow={t.approach.eyebrow}
            title={<span id="approach-heading">{t.home.approachTitle}</span>}
            lead={t.home.approachLead}
            action={
              <Link
                href={localize(routes.approach, locale)}
                className="inline-flex items-center gap-2 text-body-sm text-accent-text no-underline"
              >
                {t.actions.viewService}
                <ArrowIcon />
              </Link>
            }
          />
        </Reveal>

        <ol className="mt-10 grid list-none gap-px overflow-hidden rounded-panel border border-stroke bg-stroke p-0 sm:grid-cols-2 lg:grid-cols-3">
          {approachSteps.map((step, index) => (
            <li key={step.id} className="bg-surface p-6 md:p-7">
              <span className="font-mono text-caption text-accent-text">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 text-title text-content">{pick(step.title, locale)}</h3>
              <p className="mt-2.5 text-body-sm text-content-secondary">{pick(step.text, locale)}</p>
              <p className="mt-4 font-mono text-caption text-content-tertiary">
                {pick(step.duration, locale)}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ----------------------------------------------------------- stack */}
      <Section id="stack" surface="dark" labelledBy="stack-heading">
        <Reveal>
          <SectionHeader
            eyebrow={t.home.stackTitle}
            title={<span id="stack-heading">{t.home.stackTitle}</span>}
            lead={t.home.stackLead}
          />
        </Reveal>

        <Hairline className="mt-10" />

        <ul className="mt-8 grid list-none gap-x-8 gap-y-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((item) => (
            <li key={item.name} className="flex items-baseline justify-between gap-4 border-b border-stroke pb-4">
              <span className="text-body font-medium text-content">{item.name}</span>
              <span className="text-right text-caption text-content-tertiary">
                {pick(item.role, locale)}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-2">
          <Tag>{locale === 'uk' ? 'Швидко на мобільному' : 'Fast on mobile'}</Tag>
          <Tag>{locale === 'uk' ? 'Зручно людям із поганим зором' : 'Usable with low vision'}</Tag>
          <Tag>{locale === 'uk' ? 'Без сторонніх трекерів' : 'No third-party trackers'}</Tag>
          <Tag>{locale === 'uk' ? 'Код лишається вашим' : 'The code stays yours'}</Tag>
        </div>
      </Section>

      <CTASection locale={locale} />
    </>
  )
}
