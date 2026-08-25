import Link from 'next/link'
import { LinkButton } from '@/components/ui/primitives'
import { getDictionary } from '@/lib/dictionaries'
import { DEFAULT_LOCALE, localize } from '@/lib/i18n'
import { primaryNav, routes } from '@/lib/routes'

/**
 * Localized 404.
 *
 * `not-found.tsx` cannot read route params, so it renders in the default locale.
 * It still offers real navigation rather than a dead end.
 */
export default function LocaleNotFound() {
  const locale = DEFAULT_LOCALE
  const t = getDictionary(locale)

  return (
    <section data-surface="dark" className="relative overflow-hidden bg-surface text-content">
      <div className="aurora" aria-hidden="true" />
      <div className="shell relative flex min-h-[60vh] flex-col justify-center py-20">
        <p className="font-mono text-overline uppercase text-accent-text">404</p>
        <h1 className="mt-5 max-w-2xl text-display-lg text-content">{t.common.notFoundTitle}</h1>
        <p className="mt-5 max-w-xl text-body-lg text-content-secondary">{t.common.notFoundLead}</p>

        <div className="mt-9 flex flex-wrap gap-3">
          <LinkButton href={localize(routes.home, locale)} size="lg">
            {t.common.goHome}
          </LinkButton>
          <LinkButton href={localize(routes.cases, locale)} tone="secondary" size="lg">
            {t.actions.viewAllCases}
          </LinkButton>
        </div>

        <nav aria-label={t.nav.menu} className="mt-12 border-t border-stroke pt-7">
          <ul className="flex list-none flex-wrap gap-x-7 gap-y-3 p-0">
            {primaryNav(locale).map((item) => (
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
      </div>
    </section>
  )
}
