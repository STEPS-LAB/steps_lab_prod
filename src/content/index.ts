import { cases } from '@/content/cases'
import { demos } from '@/content/demos'
import { aiBoundary, approachSteps, services, speedReasons, stack } from '@/content/services'
import type { CaseStudy, Demo, Service } from '@/content/types'

export { cases, demos, services, approachSteps, stack, speedReasons, aiBoundary }
export type * from '@/content/types'

const byOrder = <T extends { order: number }>(items: T[]): T[] =>
  [...items].sort((a, b) => a.order - b.order)

/* ------------------------------------------------------------------- cases */

export function getCases(): CaseStudy[] {
  return byOrder(cases)
}

export function getFeaturedCases(limit = 3): CaseStudy[] {
  const featured = getCases().filter((c) => c.featured)
  return (featured.length > 0 ? featured : getCases()).slice(0, limit)
}

export function getCase(slug: string): CaseStudy | undefined {
  return cases.find((c) => c.slug === slug)
}

/** Previous/next within the ordered list, wrapping around so navigation never dead-ends. */
export function getCaseNeighbours(slug: string): { prev: CaseStudy; next: CaseStudy } | null {
  const list = getCases()
  const index = list.findIndex((c) => c.slug === slug)
  if (index === -1 || list.length < 2) return null
  const prev = list[(index - 1 + list.length) % list.length]
  const next = list[(index + 1) % list.length]
  if (!prev || !next) return null
  return { prev, next }
}

export function getCaseDisciplines(): CaseStudy['discipline'][] {
  return [...new Set(getCases().map((c) => c.discipline))]
}

/* ------------------------------------------------------------------- demos */

export function getDemos(): Demo[] {
  return byOrder(demos)
}

export function getFeaturedDemos(limit = 3): Demo[] {
  const featured = getDemos().filter((d) => d.featured)
  return (featured.length > 0 ? featured : getDemos()).slice(0, limit)
}

export function getDemo(slug: string): Demo | undefined {
  return demos.find((d) => d.slug === slug)
}

export function getDemoNeighbours(slug: string): { prev: Demo; next: Demo } | null {
  const list = getDemos()
  const index = list.findIndex((d) => d.slug === slug)
  if (index === -1 || list.length < 2) return null
  const prev = list[(index - 1 + list.length) % list.length]
  const next = list[(index + 1) % list.length]
  if (!prev || !next) return null
  return { prev, next }
}

export function getDemoSectors(): Demo['sector'][] {
  return [...new Set(getDemos().map((d) => d.sector))]
}

/* ---------------------------------------------------------------- services */

export function getServices(): Service[] {
  return byOrder(services)
}

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}
