import { NextResponse, type NextRequest } from 'next/server'
import { DEFAULT_LOCALE, LOCALES, LOCALE_COOKIE, isLocale, negotiateLocale } from '@/lib/i18n'

/**
 * The only job here is sending a locale-less URL to a localized one.
 *
 * Portability notes:
 *  • no `request.geo`, no `x-vercel-*` / `cf-*` headers — locale comes from a
 *    cookie the visitor's own language switch sets, then from the standard
 *    `Accept-Language` header. Behaviour is identical on Vercel, a VPS, Docker,
 *    or localhost;
 *  • the matcher excludes every real route, so on a normal page view this file
 *    does not run at all.
 *
 * Deploying as a static export instead? Delete this file and configure the same
 * `/` → `/uk` redirect at the CDN or web-server level; nothing else depends on it.
 */
export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl

  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value
  const locale = isLocale(cookieLocale)
    ? cookieLocale
    : negotiateLocale(request.headers.get('accept-language'))

  const url = request.nextUrl.clone()
  url.pathname = pathname === '/' ? `/${locale}` : `/${locale}${pathname}`
  url.search = search

  const response = NextResponse.redirect(url)
  response.cookies.set(LOCALE_COOKIE, locale, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
    httpOnly: false,
  })
  return response
}

/*
 * Everything except:
 *  - already-localized paths (`/uk/...`, `/en/...`)
 *  - Next internals and the image optimizer
 *  - metadata routes served by the app router
 *  - any path with a file extension (static assets)
 *
 * Must be a literal: Next statically analyses this object at build time and
 * silently falls back to the default matcher if it contains an expression.
 * Keep the locale list here in sync with LOCALES in src/lib/i18n.ts.
 */
export const config = {
  matcher: [
    '/((?!uk|en|_next/|api/|robots\\.txt|sitemap\\.xml|manifest\\.webmanifest|icon\\.svg|.*\\.).*)',
  ],
}
