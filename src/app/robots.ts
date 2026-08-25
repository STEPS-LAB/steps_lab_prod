import type { MetadataRoute } from 'next'
import { IS_PRODUCTION_ORIGIN, absoluteUrl } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  // A preview or staging origin must never be indexed. v1 shipped a permanent
  // `Allow: /` pointing at a preview domain, with no rule keeping `/admin` or
  // `/api` out of the index.
  if (!IS_PRODUCTION_ORIGIN) {
    return { rules: { userAgent: '*', disallow: '/' } }
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  }
}
