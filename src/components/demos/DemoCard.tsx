import Link from 'next/link'
import Image from 'next/image'
import type { Demo } from '@/content/types'
import { ArrowIcon } from '@/components/ui/primitives'
import { getDictionary } from '@/lib/dictionaries'
import { pick, localize, type Locale } from '@/lib/i18n'
import { routes } from '@/lib/routes'
import { sectorLabel } from '@/lib/taxonomy'

/**
 * Demo card.
 *
 * v1 rendered the concept gallery as a text list — a heading, one line of copy
 * and a grey arrow, reusing the *services* stylesheet — while ten preview images
 * sat unused in /public. A gallery of visual work that shows no visuals is the
 * single worst thing that page could do.
 *
 * The preview here is the real full-page capture. On hover it pans down the page
 * rather than zooming, which tells the viewer the truth: there is a whole page
 * behind this window. The pan distance is computed per card from the asset's own
 * dimensions and handed to CSS as `--travel` (see `.demo-card` in globals.css).
 */
export function DemoCard({
  demo,
  locale,
  priority = false,
}: {
  demo: Demo
  locale: Locale
  priority?: boolean
}) {
  const t = getDictionary(locale)

  const windowRatio = 10 / 16
  const captureRatio = demo.desktop.height / demo.desktop.width
  const travel = Math.max(0, (1 - windowRatio / captureRatio) * 100)

  return (
    <article
      className="demo-card group relative flex flex-col overflow-hidden rounded-panel border border-stroke bg-surface-raised transition-colors duration-300 hover:border-stroke-strong"
      style={{ ['--travel' as string]: `-${travel.toFixed(2)}%` }}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-overlay">
        <Image
          src={demo.desktop.src}
          alt={pick(demo.desktop.alt, locale)}
          width={demo.desktop.width}
          height={demo.desktop.height}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 460px"
          priority={priority}
          unoptimized={demo.desktop.src.endsWith('.svg')}
          className="demo-card-pan block h-auto w-full"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface-raised/85 to-transparent"
        />
        <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-stroke bg-surface-overlay/85 px-2.5 py-1 font-mono text-[0.6875rem] text-content-secondary backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-signal-live" />
          {pick(sectorLabel[demo.sector], locale)}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="text-title text-content">
          <Link
            href={localize(routes.demo(demo.slug), locale)}
            className="no-underline after:absolute after:inset-0 after:content-['']"
          >
            {demo.brand}
          </Link>
        </h3>
        <p className="text-body-sm text-content-secondary">{pick(demo.tagline, locale)}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-2 text-body-sm text-accent-text">
          {t.actions.viewDemo}
          <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  )
}
