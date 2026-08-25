import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ContactForm } from '@/components/contact/ContactForm'
import { PageHero, Section } from '@/components/ui/layout'
import { JsonLd } from '@/components/ui/primitives'
import { getDictionary } from '@/lib/dictionaries'
import { isLocale, type Locale } from '@/lib/i18n'
import { routes } from '@/lib/routes'
import { breadcrumbSchema, buildMetadata, graph } from '@/lib/seo'
import { CONTACTS_ARE_PLACEHOLDERS, site } from '@/lib/site'

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = isLocale(params.locale) ? params.locale : 'uk'
  const t = getDictionary(locale)

  return buildMetadata({
    locale,
    path: routes.contact,
    title: t.contact.title,
    description: t.contact.lead,
  })
}

export default function ContactPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound()
  const locale: Locale = params.locale
  const t = getDictionary(locale)

  const details = [
    {
      label: t.contact.emailLabel,
      value: site.email,
      href: `mailto:${site.email}`,
    },
    {
      label: t.contact.phoneLabel,
      value: site.phone,
      href: `tel:${site.phoneHref}`,
    },
    {
      label: t.contact.locationLabel,
      value: `${site.location.city[locale]}, ${site.location.country[locale]}`,
    },
    {
      label: t.contact.hoursLabel,
      value: t.contact.hoursValue,
    },
    {
      label: t.contact.responseLabel,
      value: t.contact.responseValue,
    },
  ]

  return (
    <>
      <JsonLd
        data={graph([
          breadcrumbSchema(
            [
              { name: site.name, path: routes.home },
              { name: t.contact.eyebrow, path: routes.contact },
            ],
            locale
          ),
          {
            '@type': 'ContactPage',
            name: t.contact.title,
            description: t.contact.lead,
          },
        ])}
      />

      <PageHero eyebrow={t.contact.eyebrow} title={t.contact.title} lead={t.contact.lead} />

      <Section surface="light">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
          <div className="min-w-0">
            <ContactForm locale={locale} />
          </div>

          <aside className="space-y-6">
            <dl className="overflow-hidden rounded-panel border border-stroke bg-surface-raised">
              {details.map((item, index) => (
                <div
                  key={item.label}
                  className={index > 0 ? 'border-t border-stroke p-6' : 'p-6'}
                >
                  <dt className="font-mono text-overline uppercase text-content-tertiary">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5">
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-body text-content no-underline transition-colors hover:text-accent-text"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-body text-content">{item.value}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            {CONTACTS_ARE_PLACEHOLDERS ? (
              <p className="rounded-panel border border-stroke bg-surface-sunken p-5 font-mono text-caption text-content-tertiary">
                {t.contact.placeholderNote}
              </p>
            ) : null}
          </aside>
        </div>
      </Section>
    </>
  )
}
