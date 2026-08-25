import Link from 'next/link'
import { Wordmark } from '@/components/layout/Wordmark'
import { Hairline } from '@/components/ui/primitives'
import { getDictionary } from '@/lib/dictionaries'
import { localize, type Locale } from '@/lib/i18n'
import { footerNav, routes } from '@/lib/routes'
import { CONTACTS_ARE_PLACEHOLDERS, site } from '@/lib/site'

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const columns = footerNav(locale)
  const year = new Date().getFullYear()

  return (
    <footer data-surface="dark" className="relative bg-surface-sunken text-content">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Link href={localize(routes.home, locale)} className="inline-block no-underline">
              <Wordmark className="h-7 w-auto text-content" />
            </Link>
            <p className="mt-5 max-w-sm text-body-sm text-content-secondary">
              {locale === 'uk'
                ? 'Робимо сайти та внутрішні системи для бізнесу. Так, щоб вони приносили клієнтів і економили час вашої команди.'
                : 'We build websites and internal systems for businesses — so they bring in customers and give your team its time back.'}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {site.social.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[2.75rem] items-center rounded-lg border border-stroke px-3.5 text-caption text-content-secondary no-underline transition-colors hover:border-stroke-strong hover:text-content"
                >
                  {item.label}
                  <span className="sr-only"> ({locale === 'uk' ? 'відкриється у новій вкладці' : 'opens in a new tab'})</span>
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="font-mono text-overline uppercase text-content-tertiary">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-1">
                  {column.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={localize(item.href, locale)}
                        className="inline-flex min-h-[2.75rem] items-center text-body-sm text-content-secondary no-underline transition-colors hover:text-content"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <Hairline className="my-10" />

        <div className="grid gap-8 md:grid-cols-[1.4fr_2fr]">
          <div className="space-y-1">
            <a
              href={`mailto:${site.email}`}
              className="block text-title text-content no-underline transition-colors hover:text-accent-text"
            >
              {site.email}
            </a>
            <a
              href={`tel:${site.phoneHref}`}
              className="block text-body-sm text-content-secondary no-underline transition-colors hover:text-content"
            >
              {site.phone}
            </a>
            <p className="text-body-sm text-content-tertiary">
              {site.location.city[locale]}, {site.location.country[locale]}
            </p>
            {CONTACTS_ARE_PLACEHOLDERS ? (
              <p className="pt-2 font-mono text-caption text-content-tertiary">
                {t.contact.placeholderNote}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col justify-end gap-2 md:items-end md:text-right">
            <p className="text-caption text-content-tertiary">
              © {year} {site.legalName}
            </p>
            <p className="text-caption text-content-tertiary">
              {locale === 'uk'
                ? 'Зроблено в Україні · Без сторонніх трекерів і банерів про куки'
                : 'Made in Ukraine · No third-party trackers, no cookie banner'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
