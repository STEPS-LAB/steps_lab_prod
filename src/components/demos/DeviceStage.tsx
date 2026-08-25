'use client'

import { useState } from 'react'
import { ScrollCapture } from '@/components/demos/ScrollCapture'
import { PlaceholderBadge } from '@/components/ui/Media'
import { cx } from '@/components/ui/primitives'
import type { Demo } from '@/content/types'
import { getDictionary } from '@/lib/dictionaries'
import type { Locale } from '@/lib/i18n'

type View = 'both' | 'desktop' | 'mobile'

/**
 * Composed device scene for a concept demo.
 *
 * v1 stacked a laptop and a phone vertically with `flex-direction: column`, so a
 * 254px phone sat alone in the middle of a 1900px viewport with roughly 500px of
 * empty space either side. Here the two devices form one scene, and a control
 * lets the viewer isolate either one — which is also what makes the layout work
 * on a narrow screen without a separate mobile design.
 */
export function DeviceStage({
  demo,
  locale,
  priority = false,
}: {
  demo: Demo
  locale: Locale
  priority?: boolean
}) {
  const t = getDictionary(locale)
  const [view, setView] = useState<View>('both')

  const options: { value: View; label: string }[] = [
    { value: 'both', label: t.demos.both },
    { value: 'desktop', label: t.demos.desktop },
    { value: 'mobile', label: t.demos.mobile },
  ]

  const showDesktop = view !== 'mobile'
  const showMobile = view !== 'desktop'

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-xl text-body-sm text-content-secondary">{t.demos.previewLead}</p>

        <div
          role="group"
          aria-label={t.demos.preview}
          className="flex shrink-0 items-center rounded-lg border border-stroke p-0.5"
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setView(option.value)}
              aria-pressed={view === option.value}
              className={cx(
                'inline-flex min-h-[2.25rem] items-center rounded-[0.4rem] px-3.5 text-caption transition-colors',
                view === option.value
                  ? 'bg-surface-overlay text-content'
                  : 'text-content-tertiary hover:text-content'
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className={cx(
          'relative',
          view === 'both' && 'lg:pr-[13%]',
          view === 'mobile' && 'flex justify-center'
        )}
      >
        {showDesktop ? (
          <LaptopFrame>
            <ScrollCapture
              capture={demo.desktop}
              locale={locale}
              aspect="16 / 10"
              label={`${demo.brand} — ${t.demos.desktop}`}
              hint={t.actions.scrollHint}
              progressLabel={t.demos.scrollProgress}
              priority={priority}
              sizes={view === 'desktop' ? '(max-width: 1024px) 100vw, 1200px' : '(max-width: 1024px) 100vw, 900px'}
            />
          </LaptopFrame>
        ) : null}

        {showMobile ? (
          <div
            className={cx(
              view === 'both'
                ? 'mx-auto mt-8 w-[min(58%,15rem)] lg:absolute lg:-bottom-8 lg:right-0 lg:mt-0 lg:w-[16%] lg:min-w-[10.5rem]'
                : 'w-[min(80%,20rem)]'
            )}
          >
            <PhoneFrame>
              <ScrollCapture
                capture={demo.mobile}
                locale={locale}
                aspect="9 / 19.5"
                label={`${demo.brand} — ${t.demos.mobile}`}
                progressLabel={t.demos.scrollProgress}
                sizes="(max-width: 1024px) 60vw, 320px"
                rounded="rounded-[1.9rem]"
              />
            </PhoneFrame>
          </div>
        ) : null}
      </div>

      {demo.desktop.placeholder ? (
        <div className="mt-8 flex justify-end lg:mt-10">
          <PlaceholderBadge label={t.common.placeholderBadge} title={t.common.placeholderTooltip} />
        </div>
      ) : null}
    </div>
  )
}

/** Laptop chrome. Pure CSS — no image request, scales to any width. */
function LaptopFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <div className="rounded-t-xl bg-gradient-to-b from-[#2c2f38] to-[#14161d] p-[0.55rem] pb-0 shadow-[var(--shadow-device)]">
        <div className="overflow-hidden rounded-t-[0.45rem] bg-black">{children}</div>
      </div>
      <div
        aria-hidden="true"
        className="h-3 rounded-b-lg bg-gradient-to-b from-[#20232b] via-[#15171e] to-[#2a2d36]"
      />
      <div
        aria-hidden="true"
        className="mx-auto h-1.5 w-[38%] rounded-b-[1.5rem] bg-gradient-to-b from-[#33363f] to-[#14161d]"
      />
    </div>
  )
}

/** Phone chrome with a notch. */
function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative rounded-[2.2rem] bg-gradient-to-br from-[#cfcdc8] via-[#7d7b77] to-[#a9a7a2] p-[0.2rem] shadow-[var(--shadow-device)]">
      <div className="relative overflow-hidden rounded-[2rem] bg-black p-[0.14rem]">
        {children}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-2 z-10 h-[1.1rem] w-[32%] min-w-[3.5rem] -translate-x-1/2 rounded-full bg-black shadow-[0_0_0_1px_rgba(255,255,255,0.06)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[2rem] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]"
        />
      </div>
    </div>
  )
}
