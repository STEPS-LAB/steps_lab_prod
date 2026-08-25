import { LinkButton } from '@/components/ui/primitives'
import { getDictionary } from '@/lib/dictionaries'
import { localize, type Locale } from '@/lib/i18n'
import { routes } from '@/lib/routes'
import { site } from '@/lib/site'

export function CTASection({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)

  return (
    <section data-surface="dark" className="relative overflow-hidden bg-surface-sunken text-content">
      <div className="aurora" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />

      <div className="shell relative py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <h2 className="text-display-lg text-content">{t.home.ctaTitle}</h2>
            <p className="mt-5 max-w-xl text-body-lg text-content-secondary">{t.home.ctaLead}</p>
          </div>

          <div className="flex flex-col gap-4 lg:items-end">
            <div className="flex flex-wrap gap-3">
              <LinkButton href={localize(routes.contact, locale)} size="lg">
                {t.actions.startProject}
              </LinkButton>
              <LinkButton href={localize(routes.cases, locale)} tone="secondary" size="lg">
                {t.actions.viewAllCases}
              </LinkButton>
            </div>
            <a
              href={`mailto:${site.email}`}
              className="font-mono text-body-sm text-content-tertiary no-underline transition-colors hover:text-content"
            >
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
