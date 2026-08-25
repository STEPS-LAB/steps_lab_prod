import { notFound } from 'next/navigation'

/**
 * Catch-all inside the locale segment.
 *
 * The app's root layout is `app/[locale]/layout.tsx` so that `<html lang>` can be
 * correct, which means there is no layout above the locale to host a global
 * `not-found.tsx`. Any unmatched path is redirected into a locale by the
 * middleware and lands here, where it renders `app/[locale]/not-found.tsx` —
 * inside the normal chrome, with working navigation, and with a real 404 status.
 */
export default function CatchAll() {
  notFound()
}
