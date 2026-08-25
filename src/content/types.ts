import type { L10n } from '@/lib/i18n'

/**
 * Content model.
 *
 * Design rules, each one a direct answer to something v1 got wrong:
 *
 *  1. Collections are arrays, never numbered fields. v1 had `screen1..screen4`,
 *     `feature1..feature4`, `result1..result3` baked into the type, so a case with
 *     five screens was impossible without a migration.
 *  2. Every image carries `alt`, `width` and `height`. No `background-image` divs,
 *     so nothing is invisible to search or screen readers and nothing shifts layout.
 *  3. Images declare their own aspect ratio and how they should be fitted. Nothing
 *     is `cover`-cropped into a fixed pixel height.
 *  4. Metrics carry `baseline` and `period`. A bare "340%" is not a result.
 *  5. Generated artwork is flagged, so the UI can say so instead of implying the
 *     screenshot is real.
 */

export type ImageAsset = {
  src: string
  alt: L10n
  width: number
  height: number
  /** True for the generated mockups in /public/mockups. */
  placeholder?: boolean
}

/** Full-page capture that scrolls inside a device frame. */
export type PageCapture = ImageAsset & {
  /** Visible slice of the frame, as a fraction of the full height. Derived, not authored. */
  readonly kind?: 'page'
}

export type Metric = {
  value: string
  label: L10n
  /** e.g. "з 2.1% до 7.1%" — the number in context. */
  baseline?: L10n
  /** e.g. "за 6 місяців". */
  period?: L10n
}

export type Highlight = {
  title: L10n
  text: L10n
}

export type ContentSection = {
  id: string
  heading: L10n
  body: L10n<string[]>
  points?: Highlight[]
}

export type CaseShot = ImageAsset & {
  caption?: L10n
  /** Layout hint for the gallery grid. */
  span: 'full' | 'half'
  /** How the frame is chrome-wrapped. */
  frame: 'browser' | 'app' | 'none'
}

/**
 * A quote with its provenance attached.
 *
 * `source` is required on purpose: an unattributed testimonial on a portfolio is
 * indistinguishable from one someone wrote themselves. It also lets a case be
 * explicit about *who* is being praised — a review of the client's own service is
 * evidence that the business is real, not evidence that we build well, and the
 * page should never blur the two.
 */
export type Testimonial = {
  quote: L10n
  author: string
  source: L10n
  /** Out of five. Omit rather than guess. */
  rating?: number
}

export type CaseDiscipline = 'ecommerce' | 'saas' | 'corporate' | 'hospitality'

export type CaseStudy = {
  slug: string
  order: number
  featured: boolean
  discipline: CaseDiscipline
  title: L10n
  /** One-line positioning, used under the H1 and on cards. */
  tagline: L10n
  summary: L10n
  client: L10n
  industry: L10n
  year: string
  duration: L10n
  services: L10n<string[]>
  /** Card / grid preview, 16:10. */
  cover: ImageAsset
  /** Page hero, 16:9. */
  hero: ImageAsset
  challenge: ContentSection
  solution: ContentSection
  sections: ContentSection[]
  shots: CaseShot[]
  metrics: Metric[]
  stack: string[]
  /** `note` says whose words these are and why they belong in this case. */
  testimonials?: {
    note: L10n
    items: Testimonial[]
  }
  liveUrl?: string
  seo: { title: L10n; description: L10n }
}

export type DemoSector = 'hospitality' | 'travel' | 'health' | 'commerce' | 'corporate'

export type Demo = {
  slug: string
  order: number
  featured: boolean
  sector: DemoSector
  /** Brand name — not localized. */
  brand: string
  tagline: L10n
  summary: L10n
  /** What the concept is reacting to. */
  premise: L10n
  /** 16:10 grid preview. */
  cover: ImageAsset
  /** Full-page desktop capture — scrolls inside the laptop frame. */
  desktop: PageCapture
  /** Full-page mobile capture — scrolls inside the phone frame. */
  mobile: PageCapture
  improvements: Highlight[]
  stack: string[]
  liveUrl?: string
  seo: { title: L10n; description: L10n }
}

export type Service = {
  slug: string
  order: number
  title: L10n
  tagline: L10n
  summary: L10n
  priceFrom: string
  timeline: L10n
  deliverables: L10n<string[]>
  goodFor: L10n<string[]>
  process: Highlight[]
  seo: { title: L10n; description: L10n }
}

export type ApproachStep = {
  id: string
  title: L10n
  text: L10n
  /** What the client physically receives at the end of this step. */
  artifact: L10n
  duration: L10n
}

export type StackItem = {
  name: string
  role: L10n
  group: 'core' | 'data' | 'infra' | 'tooling'
}

/** One of the reasons a project ships in weeks rather than months. */
export type SpeedReason = {
  title: L10n
  text: L10n
}

/**
 * Where AI sits in the process.
 *
 * Deliberately modelled as `does` / `never` rather than a marketing blurb: an
 * unanswered "how were you that fast?" turns into the reader's own guess, and the
 * guess is always worse than the truth. Naming the boundary — and who carries the
 * blame when something breaks — is what makes the speed credible instead of
 * suspicious.
 */
export type AiBoundary = {
  does: L10n<string[]>
  never: L10n<string[]>
  /** How the output is checked before it reaches a live site. */
  control: L10n
  /** Who is responsible when it goes wrong. */
  accountability: L10n
}
