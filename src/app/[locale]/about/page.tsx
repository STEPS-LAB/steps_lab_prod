import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { CTASection } from '@/components/sections/CTASection'
import { PageHero, Section } from '@/components/ui/layout'
import { Hairline, JsonLd, Tag } from '@/components/ui/primitives'
import { getCases, getDemos, stack } from '@/content'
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
    path: routes.about,
    title: t.about.title,
    description: t.about.lead,
  })
}

const principles = [
  {
    title: { uk: 'Кажемо, коли робити не варто', en: 'We say when it is not worth building' },
    text: {
      uk: 'Якщо вашу задачу закриває готовий сервіс за 20 доларів на місяць — ми так і скажемо, навіть коли це означає, що ми не отримаємо цей проєкт.',
      en: 'If a ready-made service at $20 a month solves your problem, we will say so — even when that means we do not get the project.',
    },
  },
  {
    title: { uk: 'Скорочуємо обсяг до старту', en: 'We cut the scope before starting' },
    text: {
      uk: 'Найдешевша функція — та, яку не зробили. Перед початком ми проходимо список разом із вами і прибираємо все, без чого можна запуститись зараз, а додати потім.',
      en: 'The cheapest feature is the one nobody built. Before we start we go through the list with you and remove everything you can launch without now and add later.',
    },
  },
  {
    title: { uk: 'Сайтом можуть користуватись усі', en: 'Everyone can use the site' },
    text: {
      uk: 'Достатній контраст тексту, робота з клавіатури, зрозумілі підписи. Це не благодійність — це ще й ті клієнти, яких конкуренти втрачають.',
      en: 'Enough text contrast, keyboard access, clear labels. This is not charity — it is also the customers your competitors lose.',
    },
  },
  {
    title: { uk: 'Ви ні від кого не залежите', en: 'You are not locked in' },
    text: {
      uk: 'Сайт, усі доступи й інструкція передаються вам повністю. Якщо колись захочете працювати з іншими — нічого не доведеться робити наново.',
      en: 'The site, every credential and a written guide are handed over in full. If you ever move to another team, nothing has to be rebuilt.',
    },
  },
] as const

export default function AboutPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound()
  const locale: Locale = params.locale
  const t = getDictionary(locale)

  const facts = [
    {
      label: locale === 'uk' ? 'Заснована' : 'Founded',
      value: site.founded,
    },
    {
      label: locale === 'uk' ? 'Кейсів' : 'Case studies',
      value: String(getCases().length),
    },
    {
      label: locale === 'uk' ? 'Концептів' : 'Concepts',
      value: String(getDemos().length),
    },
    {
      label: locale === 'uk' ? 'Де ми' : 'Based in',
      value: `${site.location.city[locale]}, ${site.location.country[locale]}`,
    },
  ]

  return (
    <>
      <JsonLd
        data={graph([
          breadcrumbSchema(
            [
              { name: site.name, path: routes.home },
              { name: t.about.eyebrow, path: routes.about },
            ],
            locale
          ),
        ])}
      />

      <PageHero
        eyebrow={t.about.eyebrow}
        title={t.about.title}
        lead={t.about.lead}
        meta={facts}
      />

      <Section surface="light">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
          <div className="min-w-0 space-y-6">
            <p className="max-w-prose text-body-lg text-content-secondary">
              {locale === 'uk'
                ? 'STEPS LAB — невелика студія в Житомирі. Ми беремо мало проєктів одночасно, бо вважаємо: над сайтом мають працювати ті самі люди, які його придумали — від першої розмови до запуску і місяців після. Вам не доведеться пояснювати задачу заново новому менеджеру.'
                : 'STEPS LAB is a small studio in Zhytomyr. We take on few projects at a time, because we believe the people who planned a site should be the ones building it — from the first conversation through launch and the months after. You will not have to explain the task again to a new account manager.'}
            </p>
            <p className="max-w-prose text-body-lg text-content-secondary">
              {locale === 'uk'
                ? 'Ми користуємось AI щодня — він допомагає робити рутину швидше. Але рішення про те, що саме будувати і чого робити не варто, приймає людина з досвідом. Тому ми не продаємо «AI-розробку» як окрему послугу: для вас важливий результат, а не те, якими інструментами ми його отримали.'
                : 'We use AI every day — it makes the routine parts faster. But the decisions about what to build, and what not to build at all, are made by an experienced person. That is why we do not sell "AI development" as a separate service: what matters to you is the result, not the tools behind it.'}
            </p>

            <Hairline className="!my-10" />

            <ul className="grid list-none gap-px overflow-hidden rounded-panel border border-stroke bg-stroke p-0 sm:grid-cols-2">
              {principles.map((principle) => (
                <li key={principle.title.en} className="bg-surface-raised p-6 md:p-7">
                  <h2 className="text-title text-content">{pick(principle.title, locale)}</h2>
                  <p className="mt-2.5 text-body-sm text-content-secondary">
                    {pick(principle.text, locale)}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-8">
            <div className="rounded-panel border border-stroke bg-surface-raised p-6 md:p-7">
              <h2 className="font-mono text-overline uppercase text-content-tertiary">
                {locale === 'uk' ? 'Інструменти' : 'Tooling'}
              </h2>
              <ul className="mt-4 flex list-none flex-wrap gap-2 p-0">
                {stack.map((item) => (
                  <li key={item.name}>
                    <Tag>{item.name}</Tag>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-panel border border-stroke bg-surface-raised p-6 md:p-7">
              <h2 className="font-mono text-overline uppercase text-content-tertiary">
                {locale === 'uk' ? 'Де нас знайти' : 'Find us'}
              </h2>
              <ul className="mt-4 list-none space-y-2 p-0">
                {site.social.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[2.75rem] items-center text-body-sm text-content-secondary no-underline transition-colors hover:text-content"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>

      <CTASection locale={locale} />
    </>
  )
}
