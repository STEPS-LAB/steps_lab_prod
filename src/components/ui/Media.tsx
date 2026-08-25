import Image from 'next/image'
import type { ImageAsset } from '@/content/types'
import { pick, type Locale } from '@/lib/i18n'
import { cx } from '@/components/ui/primitives'

/**
 * The only way an image enters a page.
 *
 * It cannot be constructed without `alt`, `width` and `height`, which removes
 * three whole classes of v1 defect at the type level: images painted as CSS
 * `background-image` (invisible to search and screen readers), missing alt text,
 * and layout shift from undeclared dimensions.
 */

type MediaProps = {
  asset: ImageAsset
  locale: Locale
  /** Responsive hint. Always pass something honest — the default assumes full width. */
  sizes?: string
  /** Only the LCP image on a page should set this. */
  priority?: boolean
  className?: string
  /** `contain` never crops. Use `cover` only where cropping is intentional. */
  fit?: 'cover' | 'contain'
  /** Fills the parent (parent must be positioned) instead of flowing inline. */
  fill?: boolean
}

export function Media({
  asset,
  locale,
  sizes = '100vw',
  priority = false,
  className,
  fit = 'cover',
  fill = false,
}: MediaProps) {
  const alt = pick(asset.alt, locale)

  // Our generated artwork is vector and already minimal; running it through the
  // raster optimiser would be pointless and requires `dangerouslyAllowSVG`.
  // Real raster screenshots dropped in later are optimised automatically.
  const unoptimized = asset.src.endsWith('.svg')

  // `alt` is passed literally on both branches rather than spread, so the
  // jsx-a11y lint rule can statically verify it — the rule is set to `error` in
  // .eslintrc.json precisely so a missing alt fails the build.
  const shared = {
    src: asset.src,
    sizes,
    priority,
    unoptimized,
    className: cx(fit === 'cover' ? 'object-cover' : 'object-contain', className),
  }

  if (fill) {
    return <Image {...shared} alt={alt} fill />
  }

  return <Image {...shared} alt={alt} width={asset.width} height={asset.height} />
}

/**
 * Discreet marker for generated artwork. Shown where a viewer could otherwise
 * reasonably believe they are looking at a screenshot of a live product.
 */
export function PlaceholderBadge({ label, title }: { label: string; title: string }) {
  return (
    <span
      title={title}
      className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-stroke bg-surface-overlay/90 px-2.5 py-1 font-mono text-[0.6875rem] text-content-tertiary backdrop-blur"
    >
      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true" focusable="false">
        <circle cx="6" cy="6" r="5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M6 3.4v3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="6" cy="8.6" r="0.7" fill="currentColor" />
      </svg>
      {label}
    </span>
  )
}
