'use client'

import { useState } from 'react'
import { Lightbox, ScreenFrame, type LightboxItem } from '@/components/ui/Lightbox'
import { Media, PlaceholderBadge } from '@/components/ui/Media'
import { cx } from '@/components/ui/primitives'
import type { CaseShot } from '@/content/types'
import { getDictionary } from '@/lib/dictionaries'
import { pick, type Locale } from '@/lib/i18n'

/**
 * Case screenshot gallery.
 *
 * Two hard rules, both direct corrections of v1:
 *  • an image is shown at its own aspect ratio and never cropped into a fixed
 *    pixel height (v1 forced full-page screenshots into 300px — 200px on mobile —
 *    bands with `background-size: cover`, which left a readable strip of header
 *    and nothing else);
 *  • anything that looks clickable is clickable — these open a real lightbox.
 */
export function CaseGallery({
  shots,
  locale,
  browserLabel,
}: {
  shots: CaseShot[]
  locale: Locale
  /** Fake address-bar text, e.g. the project domain. */
  browserLabel: string
}) {
  const t = getDictionary(locale)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  if (shots.length === 0) return null

  const items: LightboxItem[] = shots.map((shot) => ({
    src: shot.src,
    alt: shot.alt,
    width: shot.width,
    height: shot.height,
    placeholder: shot.placeholder,
    caption: shot.caption,
  }))

  return (
    <>
      <ul className="grid list-none gap-6 p-0 md:grid-cols-2 md:gap-7">
        {shots.map((shot, index) => (
          <li
            key={shot.src}
            className={cx('m-0', shot.span === 'full' && 'md:col-span-2')}
          >
            <figure className="m-0">
              <div className="group relative">
                <ScreenFrame variant={shot.frame} label={browserLabel}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(index)}
                    aria-label={`${t.actions.openFullscreen}: ${pick(shot.alt, locale)}`}
                    className="block w-full cursor-zoom-in overflow-hidden bg-surface-overlay"
                  >
                    {/* Aspect ratio comes from the asset itself, so nothing is cropped. */}
                    <span
                      className="relative block w-full"
                      style={{ aspectRatio: `${shot.width} / ${shot.height}` }}
                    >
                      <Media
                        asset={shot}
                        locale={locale}
                        fill
                        fit="cover"
                        sizes={
                          shot.span === 'full'
                            ? '(max-width: 768px) 100vw, 1100px'
                            : '(max-width: 768px) 100vw, 560px'
                        }
                        className="transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      />
                    </span>
                  </button>
                </ScreenFrame>

                {shot.placeholder ? (
                  <div className="pointer-events-none absolute right-3 top-12 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                    <PlaceholderBadge
                      label={t.common.placeholderBadge}
                      title={t.common.placeholderTooltip}
                    />
                  </div>
                ) : null}
              </div>

              {shot.caption ? (
                <figcaption className="mt-3.5 text-body-sm text-content-secondary">
                  {pick(shot.caption, locale)}
                </figcaption>
              ) : null}
            </figure>
          </li>
        ))}
      </ul>

      {openIndex !== null ? (
        <Lightbox
          items={items}
          index={openIndex}
          locale={locale}
          labels={{
            close: t.actions.close,
            next: t.actions.next,
            previous: t.actions.previous,
            of: t.common.of,
          }}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      ) : null}
    </>
  )
}
