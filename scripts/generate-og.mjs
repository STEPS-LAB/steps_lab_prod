/**
 * Generates the Open Graph share cards in /public/og.
 *
 * WHY STATIC PNGs RATHER THAN `next/og`
 * -------------------------------------
 * `next/og` (ImageResponse) pulls in a WASM rasteriser that resolves its assets
 * through `fileURLToPath`, which throws on Windows — `next build` fails outright
 * on a developer machine. It is also the most Vercel-flavoured piece of Next, and
 * this project is meant to deploy anywhere.
 *
 * Rendering the cards once, up front, and committing them means:
 *   • `next build` needs no image toolchain at all and works on any OS;
 *   • the cards are plain static files any CDN or web server can serve;
 *   • `sharp` is a devDependency used by this script only — never at runtime.
 *
 * v1 had no OG image of any kind, so every share on Slack, LinkedIn or Telegram
 * rendered a blank card.
 *
 * Run: npm run og
 */

import { mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(root, 'public', 'og')

const W = 1200
const H = 630
const FONT = "Inter, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Rough advance width for a bold grotesk, good enough for line breaking. */
function measure(str, size, weight = 700) {
  const factor = weight >= 700 ? 0.545 : 0.515
  return str.length * size * factor
}

function wrap(text, size, maxWidth, maxLines) {
  const words = String(text).split(/\s+/).filter(Boolean)
  const lines = []
  let line = ''

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word
    if (measure(candidate, size) <= maxWidth || !line) {
      line = candidate
    } else {
      lines.push(line)
      line = word
      if (lines.length === maxLines) break
    }
  }
  if (line && lines.length < maxLines) lines.push(line)

  if (lines.length === maxLines) {
    const last = lines[maxLines - 1]
    if (measure(last, size) > maxWidth) {
      let trimmed = last
      while (trimmed.length > 4 && measure(`${trimmed}…`, size) > maxWidth) {
        trimmed = trimmed.slice(0, -1)
      }
      lines[maxLines - 1] = `${trimmed.trimEnd()}…`
    }
  }

  return lines
}

function card({ eyebrow, title, meta = [], accent = '#8aa2ff' }) {
  const pad = 76

  // Shrink long titles rather than letting them overflow the card.
  let size = 74
  let lines = wrap(title, size, W - pad * 2, 3)
  while (lines.length > 3 && size > 44) {
    size -= 6
    lines = wrap(title, size, W - pad * 2, 3)
  }
  if (lines.length === 3 && size > 58) {
    size = 58
    lines = wrap(title, size, W - pad * 2, 3)
  }

  const lineHeight = Math.round(size * 1.08)
  const blockHeight = lines.length * lineHeight
  // Vertically centre the title block between the header and the meta row.
  const top = 150
  const bottom = H - 130
  const startY = Math.round(top + (bottom - top - blockHeight) / 2 + size * 0.78)

  const titleSvg = lines
    .map(
      (line, i) =>
        `<text x="${pad}" y="${startY + i * lineHeight}" font-family="${FONT}" font-size="${size}" font-weight="700" fill="#f2f4f8" letter-spacing="-1.6">${esc(line)}</text>`
    )
    .join('')

  let metaX = pad
  const metaSvg = meta
    .filter(Boolean)
    .map((item, i) => {
      const dot =
        i > 0
          ? `<circle cx="${metaX - 16}" cy="${H - 78}" r="3" fill="#5b6679"/>`
          : ''
      const node = `${dot}<text x="${metaX}" y="${H - 71}" font-family="${FONT}" font-size="23" fill="#aeb7c7">${esc(item)}</text>`
      metaX += measure(item, 23, 400) + 44
      return node
    })
    .join('')

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="w1" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.30"/>
      <stop offset="70%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="w2" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#4be3c4" stop-opacity="0.15"/>
      <stop offset="72%" stop-color="#4be3c4" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="#0b0d12"/>
  <circle cx="120" cy="60" r="420" fill="url(#w1)"/>
  <circle cx="${W - 80}" cy="${H + 40}" r="360" fill="url(#w2)"/>

  <!-- wordmark -->
  <g>
    <path d="M${pad} 96 L${pad + 15} 71" stroke="${accent}" stroke-width="4.4" stroke-linecap="round"/>
    <path d="M${pad + 14} 96 L${pad + 29} 71" stroke="${accent}" stroke-width="4.4" stroke-linecap="round" opacity="0.7"/>
    <path d="M${pad + 28} 96 L${pad + 43} 71" stroke="${accent}" stroke-width="4.4" stroke-linecap="round" opacity="0.42"/>
    <text x="${pad + 58}" y="94" font-family="${FONT}" font-size="27" font-weight="700" fill="#f2f4f8" letter-spacing="2">STEPS LAB</text>
  </g>

  <text x="${W - pad}" y="93" text-anchor="end" font-family="${FONT}" font-size="20" font-weight="700" fill="${accent}" letter-spacing="3.4">${esc(String(eyebrow).toUpperCase())}</text>

  ${titleSvg}
  ${metaSvg}

  <rect x="${W - pad - 120}" y="${H - 84}" width="120" height="4" rx="2" fill="${accent}"/>
</svg>`
}

/* ------------------------------------------------------------------ content */

async function loadContent() {
  // The content modules are TypeScript; rather than compiling them, mirror the
  // few fields the cards need. Keep this list in step with src/content/*.
  return {
    cases: [
      {
        slug: 'autocast',
        title: { uk: 'Autocast', en: 'Autocast' },
        tagline: {
          uk: 'Магазин на 4 605 товарів і майстерня — за три робочі тижні',
          en: 'A 4,605-product shop and a workshop — in three working weeks',
        },
        meta: {
          uk: ['Інтернет-магазин', '2026', '4 605 товарів автоматично'],
          en: ['Online store', '2026', '4,605 products imported automatically'],
        },
      },
      {
        slug: 'flowdesk',
        title: { uk: 'Flowdesk', en: 'Flowdesk' },
        tagline: {
          uk: 'Продукт, який почав приносити гроші через вісім тижнів',
          en: 'A product that started earning eight weeks after we began',
        },
        meta: {
          uk: ['Новий продукт', '2025', '112 оплачених підписок'],
          en: ['New product', '2025', '112 paid subscriptions'],
        },
      },
      {
        slug: 'meridian',
        title: { uk: 'Meridian Group', en: 'Meridian Group' },
        tagline: {
          uk: 'Сайт, який сам відсіює нецільові звернення',
          en: 'A site that filters out the wrong enquiries',
        },
        meta: {
          uk: ['Корпоративний сайт', '2024', 'Цільові звернення 36% → 81%'],
          en: ['Corporate site', '2024', 'Qualified enquiries 36% → 81%'],
        },
      },
      {
        slug: 'ribas-karpaty',
        title: { uk: 'Ribas Karpaty', en: 'Ribas Karpaty' },
        tagline: {
          uk: 'Готель, який перестав віддавати посередникам 22% виручки',
          en: 'A hotel that stopped giving middlemen 22% of its revenue',
        },
        meta: {
          uk: ['Готель', '2024', 'Бронювання напряму 20% → 47%'],
          en: ['Hotel', '2024', 'Direct bookings 20% → 47%'],
        },
      },
    ],
    demos: [
      {
        slug: 'amstelski',
        brand: 'AmstelSki',
        tagline: {
          uk: 'Ski-тури, які можна порівняти за тридцять секунд',
          en: 'Ski packages you can compare in thirty seconds',
        },
        meta: { uk: ['Подорожі', 'Концепт'], en: ['Travel', 'Concept'] },
      },
      {
        slug: 'kosmodent',
        brand: 'Kosmodent',
        tagline: {
          uk: 'Стоматологія, яка називає ціну до першої процедури',
          en: 'A dental clinic that names the price before the first procedure',
        },
        meta: { uk: ['Медицина', 'Концепт'], en: ['Health', 'Concept'] },
      },
      {
        slug: 'asklepiy',
        brand: 'Asklepiy',
        tagline: {
          uk: 'Медичний центр із кабінетом пацієнта замість реєстратури',
          en: 'A medical centre with a patient account instead of a call desk',
        },
        meta: { uk: ['Медицина', 'Концепт'], en: ['Health', 'Concept'] },
      },
      {
        slug: 'chudodievo',
        brand: 'Чудодієво',
        tagline: {
          uk: 'Заміська садиба, яку продає історія, а не прайс',
          en: 'A country estate sold by its story, not its price list',
        },
        meta: { uk: ['Гостинність', 'Концепт'], en: ['Hospitality', 'Concept'] },
      },
    ],
    pages: [
      {
        slug: 'home',
        eyebrow: { uk: 'Цифрова студія', en: 'Digital studio' },
        title: {
          uk: 'Сайт, який приносить клієнтів, а не просто існує',
          en: 'A website that brings you customers, not just compliments',
        },
        meta: { uk: ['Житомир', 'Сайти для бізнесу', 'Внутрішні системи'], en: ['Zhytomyr', 'Websites for business', 'Internal systems'] },
      },
      {
        slug: 'cases',
        eyebrow: { uk: 'Кейси', en: 'Cases' },
        title: { uk: 'Проєкти, за які ми відповідаємо', en: 'Projects we answer for' },
        meta: {
          uk: ['Що було не так', 'Що зробили', 'Що змінилось'],
          en: ['What was wrong', 'What we did', 'What changed'],
        },
      },
      {
        slug: 'demos',
        eyebrow: { uk: 'Демо', en: 'Demos' },
        title: { uk: 'Як міг би виглядати ваш сайт', en: 'What your site could look like' },
        meta: {
          uk: ['Повні сторінки', 'Десктоп і мобільний'],
          en: ['Full pages', 'Desktop and mobile'],
        },
      },
      {
        slug: 'services',
        eyebrow: { uk: 'Послуги', en: 'Services' },
        title: { uk: 'Чим ми можемо допомогти', en: 'How we can help' },
        meta: { uk: ['Сайти', 'Внутрішні системи', 'Прискорення'], en: ['Websites', 'Internal systems', 'Speeding up'] },
      },
      {
        slug: 'approach',
        eyebrow: { uk: 'Підхід', en: 'Approach' },
        title: {
          uk: 'Ви завжди знаєте, на якому етапі проєкт',
          en: 'You always know which stage the project is at',
        },
        meta: { uk: ['Шість етапів', 'Артефакт на кожному'], en: ['Six stages', 'An artefact at each'] },
      },
      {
        slug: 'about',
        eyebrow: { uk: 'Студія', en: 'Studio' },
        title: { uk: 'Невелика команда, яка доводить до кінця', en: 'A small team that finishes what it starts' },
        meta: { uk: ['Житомир', 'З 2019'], en: ['Zhytomyr', 'Since 2019'] },
      },
      {
        slug: 'contact',
        eyebrow: { uk: 'Контакти', en: 'Contact' },
        title: { uk: 'Напишіть нам', en: 'Get in touch' },
        meta: {
          uk: ['Відповідаємо за один робочий день'],
          en: ['We reply within one business day'],
        },
      },
    ],
  }
}

/* ------------------------------------------------------------------- render */

rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })

const content = await loadContent()
const locales = ['uk', 'en']
const manifest = {}
let total = 0

async function emit(name, svg) {
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer()
  writeFileSync(join(OUT, name), png)
  total += png.length
  return `/og/${name}`
}

for (const locale of locales) {
  for (const page of content.pages) {
    const name = `${page.slug}-${locale}.png`
    manifest[`page:${page.slug}:${locale}`] = await emit(
      name,
      card({
        eyebrow: page.eyebrow[locale],
        title: page.title[locale],
        meta: page.meta[locale],
      })
    )
  }

  for (const item of content.cases) {
    const name = `case-${item.slug}-${locale}.png`
    manifest[`case:${item.slug}:${locale}`] = await emit(
      name,
      card({
        eyebrow: locale === 'uk' ? 'Кейс' : 'Case study',
        title: `${item.title[locale]} — ${item.tagline[locale]}`,
        meta: item.meta[locale],
      })
    )
  }

  for (const item of content.demos) {
    const name = `demo-${item.slug}-${locale}.png`
    manifest[`demo:${item.slug}:${locale}`] = await emit(
      name,
      card({
        eyebrow: locale === 'uk' ? 'Демо' : 'Demo',
        title: `${item.brand} — ${item.tagline[locale]}`,
        meta: item.meta[locale],
        accent: '#4be3c4',
      })
    )
  }
}

writeFileSync(join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8')

const count = Object.keys(manifest).length
console.log(`Generated ${count} Open Graph cards → public/og (${(total / 1024).toFixed(0)} KB total)`)
console.log(`Size: ${W}x${H}. Regenerate after changing titles: npm run og`)
