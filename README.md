# STEPS LAB — website (v2)

A rebuild of the studio site. Content-first, statically rendered, and **not tied to
any hosting provider** — it runs the same on a VPS, in Docker, behind nginx, or on
any PaaS.

```bash
npm install
npm run dev          # http://localhost:3000
```

Nothing needs to be configured to run it. See [Configuration](#configuration) for
the (all optional) environment variables.

---

## What this is

| | |
| --- | --- |
| Framework | Next.js 14 (App Router), React 18, TypeScript strict |
| Styling | Tailwind CSS over CSS custom properties |
| Content | Typed TypeScript modules in `src/content` — no database, no CMS |
| Runtime dependencies | `next`, `react`, `react-dom`. That is the whole list. |
| Rendering | Every page is prerendered at build time |
| Languages | Ukrainian and English, both first-class |

There is no analytics SDK, no tag manager, no cookie banner, no third-party font
CDN and no platform SDK. Fonts are self-hosted automatically by `next/font`.

---

## Project layout

```
src/
  app/
    [locale]/            ← the ROOT layout lives here (see note below)
      page.tsx           home
      cases/             case index + detail
      demos/             concept demos index + detail
      services/          services index + detail
      approach/ about/ contact/
      not-found.tsx      404 inside the site chrome
      [...rest]/         catch-all → renders the 404
    sitemap.ts robots.ts manifest.ts icon.svg
  components/
    layout/              header, footer, language switcher, wordmark
    ui/                  design-system primitives, Media, Lightbox, Reveal…
    cases/ demos/ contact/ sections/
  content/               ← all editorial content lives here
    types.ts cases.ts demos.ts services.ts index.ts
  lib/                   i18n, routes, seo, site config, dictionaries
  middleware.ts          only redirects `/` → `/uk` or `/en`
scripts/
  generate-mockups.mjs   builds the placeholder artwork
  generate-og.mjs        builds the Open Graph share cards
  check-contrast.mjs     WCAG AA gate over the design tokens
public/
  mockups/ og/           generated, committed, cache-forever assets
```

**Why the root layout is `app/[locale]/layout.tsx`** — there is deliberately no
`app/layout.tsx`. That is the only arrangement in which `<html lang>` can reflect
the actual locale. It is also why the 404 lives at `app/[locale]/not-found.tsx`
with a catch-all route feeding it.

---

## Editing content

All copy, cases, demos and services are typed TypeScript. Add a case study by
appending an object to `src/content/cases.ts` — it will automatically appear in
the case grid, the sitemap, the homepage selection and the prev/next navigation.
Nothing else needs touching.

Two rules the types enforce:

- **Every image requires `alt`, `width` and `height`.** There is no way to add an
  image without them, so nothing is invisible to search or screen readers and
  nothing shifts the layout while loading.
- **Every metric can carry `baseline` and `period`.** A number without something
  to compare it against is decoration, not evidence. Please keep filling these in.

UI chrome (buttons, labels, section headings) lives in `src/lib/dictionaries.ts`.
The Ukrainian object defines the shape; the English one is type-checked against
it, so adding a key to one language and forgetting the other fails the build.

### Writing style

The audience is a business owner, not a developer. Copy describes what the client
gets — enquiries, orders, hours saved, calls avoided — rather than how it was
built. Technology names appear only in the small "technology" fact boxes and on
the stack list, where each one is labelled by what it does for the client.

---

## The artwork

`public/mockups` and `public/og` are **generated and committed**. The build itself
needs no image toolchain.

```bash
npm run mockups   # interface mockups for cases and demos
npm run og        # Open Graph share cards
npm run assets    # both
```

`sharp` is a devDependency used only by `generate-og.mjs`. It is not needed to
build or run the site.

### Replacing the placeholders with real screenshots

The mockups are structurally honest placeholders — real layout, real type
hierarchy, real full-page height — but they are still placeholders, and the UI
labels them as such wherever a viewer might mistake one for a real product.

To swap in real work, drop files into `public/mockups` and update the paths in
`src/content/*.ts`. Match these shapes:

| Field | Size | Notes |
| --- | --- | --- |
| `cover` | 1600 × 1000 | 16:10 grid preview |
| `hero` | 2400 × 1350 | 16:9 case hero |
| `shots[]` | 1600 × 1000 | case gallery, opens in the lightbox |
| `desktop` | 1600 × *full page height* | **whole page**, scrolls inside the laptop frame |
| `mobile` | 390 × *full page height* | **whole page**, scrolls inside the phone frame |

`width`/`height` must match the file. They drive the scroll maths and the
responsive `sizes` attribute. Once an asset is real, remove `placeholder: true`
and the "demonstration artwork" badge disappears.

---

## Configuration

Every variable is optional; copy `.env.example` to `.env.local` to set any.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for canonical links, hreflang, sitemap, robots, JSON-LD and OG URLs. **Set this in production.** |
| `NEXT_OUTPUT` | `standalone` for Docker / bare metal. Unset for `next start`. |
| `IMAGE_REMOTE_HOSTS` | Comma-separated hostnames if you later serve media from a CDN. |
| `IMAGE_OPTIMIZATION` | `off` when self-hosting without `sharp` available. |
| `ENABLE_HSTS` | `true` once the site is genuinely served over HTTPS. |

If `NEXT_PUBLIC_SITE_URL` is unset or points at `localhost`, `robots.txt`
switches to *disallow all* so a preview deployment cannot be indexed by accident.

---

## Deploying

### Any Node host

```bash
npm ci
NEXT_PUBLIC_SITE_URL=https://example.com npm run build
npm start                      # listens on $PORT, default 3000
```

Put nginx, Caddy or a load balancer in front of it as a plain reverse proxy.
Security headers are emitted by the app itself, so they apply on every host.

### Docker

```bash
docker build -t steps-lab --build-arg SITE_URL=https://example.com .
docker run -p 3000:3000 steps-lab
```

The image is multi-stage, runs as a non-root user, and includes a healthcheck.

### Static export

The site is fully static apart from the `/` locale redirect. To export:

1. Delete `src/middleware.ts`.
2. Add `output: 'export'` to `next.config.mjs`.
3. Recreate the `/` → `/uk` redirect at the CDN or web-server level.

Nothing else depends on a server.

---

## Quality gates

```bash
npm run typecheck   # tsc --noEmit, strict
npm run lint        # next lint; a missing image alt is an error, not a warning
npm run contrast    # every token pair against WCAG AA — exits non-zero on failure
npm run build
```

`npm run contrast` parses the real tokens out of `src/app/globals.css`, so it
cannot drift from the design system. Worth running in CI next to the build.

### Accessibility commitments in the code

- Colour is never dimmed with `opacity`. Secondary and tertiary text have their
  own contrast-verified tokens, in both the dark and light surface scopes.
- The mobile menu is unmounted when closed, so nothing off-screen is focusable.
  It traps focus, closes on Escape and returns focus to its trigger.
- The lightbox behaves like a dialog: focus trap, Escape, arrow-key navigation,
  focus restored to the thumbnail that opened it.
- Interactive targets are at least 44px in their smaller dimension.
- Every decorative element carries `aria-hidden`; every animation respects
  `prefers-reduced-motion`.
- The device frames on demo pages are focusable, labelled scroll regions, so the
  full page can be read with the keyboard.

---

## Wiring the contact form

`src/components/contact/ContactForm.tsx` currently composes a pre-filled email in
the visitor's own mail client on submit. That works on any host with no backend,
no API key and no third-party service — and it cannot be abused as an anonymous
relay into the company inbox.

To move it to a server endpoint later, replace the body of `onSubmit` with a
`fetch` to your route and keep the field names. Whatever you point it at, add
rate limiting and a honeypot field before it goes live.

---

## Known gaps

- **Contact details are samples.** `src/lib/site.ts` holds placeholder email,
  phone and social links, and `CONTACTS_ARE_PLACEHOLDERS` makes the UI say so.
  Fill them in and flip that flag to `false`.
- **Case studies are illustrative.** The numbers are plausible and internally
  consistent, but they are not from real engagements. Replace them with real ones
  before publishing.
- **Demo concepts use real brand names** for businesses we have not worked with.
  Each demo page carries a disclaimer saying exactly that. Check you are
  comfortable with it, or rename them.
- **No CMS.** Content changes require an edit and a deploy. That was a deliberate
  choice for this phase; an admin layer can be added later without touching the
  presentation code, because everything reads through `src/content/index.ts`.
