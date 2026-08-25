/**
 * Host-agnostic Next.js config.
 *
 * Nothing here assumes Vercel. The app runs identically on:
 *   • any Node host        — `npm run build && npm start`
 *   • Docker / Kubernetes  — set NEXT_OUTPUT=standalone (see Dockerfile)
 *   • behind nginx/Caddy   — plain reverse proxy to the Node server
 *   • Vercel/Netlify/etc.  — zero-config, because there is no config to undo
 *
 * There are no platform SDKs in package.json, no edge-runtime middleware, and no
 * provider-specific request fields (`request.geo` and friends). Locale is decided
 * in a server component from standard HTTP (`Accept-Language` + a cookie).
 */

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // `standalone` emits a self-contained server bundle for Docker/bare-metal.
  // Unset (default) is the normal `next start` build.
  output: process.env.NEXT_OUTPUT || undefined,

  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [420, 640, 828, 1080, 1280, 1600, 1920, 2560],
    imageSizes: [96, 160, 240, 320, 420, 560],

    // All shipped artwork is local, so no remote host is required by default.
    // Point IMAGE_REMOTE_HOSTS at your CDN/DAM if you later serve media remotely,
    // e.g. IMAGE_REMOTE_HOSTS="cdn.example.com,media.example.com"
    remotePatterns: (process.env.IMAGE_REMOTE_HOSTS ?? '')
      .split(',')
      .map((h) => h.trim())
      .filter(Boolean)
      .map((hostname) => ({ protocol: 'https', hostname, pathname: '/**' })),

    // Self-hosting without sharp installed? Set IMAGE_OPTIMIZATION=off to serve
    // the originals as-is instead of failing at runtime.
    unoptimized: process.env.IMAGE_OPTIMIZATION === 'off',
  },

  async redirects() {
    return [
      // v1 URLs keep their equity. `/concepts` became `/demos`, `/news` became `/journal`.
      { source: '/concepts', destination: '/uk/demos', permanent: true },
      { source: '/concepts/:slug', destination: '/uk/demos/:slug', permanent: true },
      { source: '/:locale(en|uk)/concepts', destination: '/:locale/demos', permanent: true },
      { source: '/:locale(en|uk)/concepts/:slug', destination: '/:locale/demos/:slug', permanent: true },
      { source: '/:locale(en|uk)/contacts', destination: '/:locale/contact', permanent: true },
      { source: '/blog', destination: '/uk/journal', permanent: true },
      { source: '/:locale(en|uk)/news', destination: '/:locale/journal', permanent: true },
    ]
  },

  async headers() {
    // Served by the Node server itself, so these apply on every host. If you
    // terminate at nginx/Caddy you may prefer to set them there instead —
    // duplicating them is harmless.
    const security = [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-DNS-Prefetch-Control', value: 'on' },
      {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(), payment=(), interest-cohort=()',
      },
    ]

    // HSTS only makes sense once you actually serve HTTPS; opt in explicitly so
    // local and internal HTTP deployments are not broken by it.
    if (process.env.ENABLE_HSTS === 'true') {
      security.push({
        key: 'Strict-Transport-Security',
        value: 'max-age=63072000; includeSubDomains; preload',
      })
    }

    return [
      { source: '/:path*', headers: security },
      {
        // Mockup filenames are versioned by content, so they can cache forever.
        source: '/mockups/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ]
  },
}

export default nextConfig
