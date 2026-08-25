/**
 * Generates the placeholder artwork in /public/mockups.
 *
 * WHY THIS EXISTS
 * ---------------
 * v1 shipped "screenshots" that were 1600x1000 PNGs weighing 13 KB — i.e. flat
 * near-black rectangles — plus a dozen CSS classes that faked variety with 0.01
 * alpha differences. The result was a portfolio that proved nothing.
 *
 * These are still placeholders, but they are *structurally honest*: real layout,
 * real type hierarchy, real full-page height. They are vector, so they stay crisp
 * at any size and cost 6–20 KB instead of a megabyte.
 *
 * SWAPPING IN REAL SCREENSHOTS
 * ----------------------------
 * Drop a real file next to the generated one with the same base name and change
 * the extension in src/content/*.ts. Sizes to match:
 *   {slug}-desktop.svg   1600 x (full page height)   — scrolls inside the frame
 *   {slug}-mobile.svg     390 x (full page height)   — scrolls inside the frame
 *   {slug}-thumb.svg     1600 x 1000                 — 16:10 card/grid preview
 *   {slug}-hero.svg      2400 x 1350                 — 16:9 case hero
 *   {slug}-shot-N.svg    1600 x 1000                 — case gallery frames
 *
 * Run: npm run mockups
 */

import { mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'mockups')

/* ------------------------------------------------------------------ helpers */

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Deterministic PRNG so regenerating never churns the diff. */
function rng(seed) {
  let h = 2166136261
  for (const ch of String(seed)) {
    h ^= ch.charCodeAt(0)
    h = Math.imul(h, 16777619)
  }
  return () => {
    h ^= h << 13
    h ^= h >>> 17
    h ^= h << 5
    return ((h >>> 0) % 100000) / 100000
  }
}

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Inter, Arial, sans-serif"

const rect = (x, y, w, h, fill, r = 0, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"${extra ? ' ' + extra : ''}/>`

const text = (x, y, str, { size = 16, fill = '#000', weight = 400, anchor = 'start', spacing = 0, opacity = 1 } = {}) =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}"` +
  `${spacing ? ` letter-spacing="${spacing}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}>${esc(str)}</text>`

const circle = (cx, cy, r, fill, opacity = 1) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

/** A believable photo/illustration block: gradient wash + soft shapes. */
function art(x, y, w, h, t, seed, r = 14) {
  const rand = rng(seed)
  const id = `art${Math.floor(rand() * 1e6)}`
  const blobs = Array.from({ length: 3 }, (_, i) => {
    const cx = x + w * (0.2 + rand() * 0.6)
    const cy = y + h * (0.2 + rand() * 0.6)
    const rr = Math.min(w, h) * (0.22 + rand() * 0.3)
    return circle(cx, cy, rr, i % 2 ? t.accent : t.artHi, 0.22 + rand() * 0.16)
  }).join('')
  return `
  <defs>
    <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${t.artFrom}"/>
      <stop offset="100%" stop-color="${t.artTo}"/>
    </linearGradient>
    <clipPath id="${id}c"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath>
  </defs>
  <g clip-path="url(#${id}c)">
    ${rect(x, y, w, h, `url(#${id})`, r)}
    ${blobs}
  </g>`
}

/** Grey text lines — used only where real copy would be filler anyway. */
function lines(x, y, w, count, t, { gap = 18, h = 9, last = 0.62 } = {}) {
  let out = ''
  for (let i = 0; i < count; i++) {
    const ww = i === count - 1 ? w * last : w * (0.9 + ((i * 37) % 10) / 100)
    out += rect(x, y + i * gap, ww, h, t.line, h / 2)
  }
  return out
}

/* ------------------------------------------------------------------- themes */

const THEMES = {
  slate: {
    bg: '#f7f8fa', surface: '#ffffff', ink: '#0f172a', muted: '#64748b', line: '#e2e8f0',
    accent: '#3a5bff', accentSoft: '#e8ecff', artFrom: '#dbe3ff', artTo: '#c3d0f7', artHi: '#ffffff',
    navBg: '#ffffff', footBg: '#0f172a', footInk: '#e2e8f0',
  },
  forest: {
    bg: '#f6f8f5', surface: '#ffffff', ink: '#14261c', muted: '#5c7263', line: '#dce6de',
    accent: '#1f7a4d', accentSoft: '#e3f2ea', artFrom: '#d5e8dc', artTo: '#a8ccb6', artHi: '#f4fff8',
    navBg: '#ffffff', footBg: '#14261c', footInk: '#dce6de',
  },
  amber: {
    bg: '#fbf8f4', surface: '#ffffff', ink: '#2b1e12', muted: '#7a6650', line: '#eadfd2',
    accent: '#c2703a', accentSoft: '#f8ece2', artFrom: '#f2e0cd', artTo: '#dbbf9e', artHi: '#fffaf3',
    navBg: '#ffffff', footBg: '#2b1e12', footInk: '#eadfd2',
  },
  clinic: {
    bg: '#f5fafc', surface: '#ffffff', ink: '#0d2a33', muted: '#54747e', line: '#d9e8ed',
    accent: '#0d8fa8', accentSoft: '#e0f4f8', artFrom: '#d6eef4', artTo: '#a9d7e2', artHi: '#f2fdff',
    navBg: '#ffffff', footBg: '#0d2a33', footInk: '#d9e8ed',
  },
  violet: {
    bg: '#f9f7fd', surface: '#ffffff', ink: '#1e1633', muted: '#6b5f88', line: '#e6e0f2',
    accent: '#6d3ff0', accentSoft: '#eee8fd', artFrom: '#e6ddfb', artTo: '#c7b4f2', artHi: '#faf7ff',
    navBg: '#ffffff', footBg: '#1e1633', footInk: '#e6e0f2',
  },
  midnight: {
    bg: '#0d1017', surface: '#161a24', ink: '#eef1f7', muted: '#98a3b8', line: '#252b39',
    accent: '#5b7cff', accentSoft: '#1b2340', artFrom: '#1c2333', artTo: '#2b3category', artHi: '#3d4a6b',
    navBg: '#111520', footBg: '#080a10', footInk: '#98a3b8',
  },
  // Matches the real Autocast palette: near-black chrome, amber accent.
  amber_auto: {
    bg: '#f6f7f8', surface: '#ffffff', ink: '#16181d', muted: '#5f6672', line: '#e3e5e9',
    accent: '#f5b301', accentSoft: '#fdf3d8', artFrom: '#e6e8ec', artTo: '#c3c7d0', artHi: '#ffffff',
    navBg: '#16181d', navInk: '#ffffff', navMuted: '#b9bec8', onAccent: '#16181d',
    footBg: '#16181d', footInk: '#c8ccd4',
  },
}
THEMES.midnight.artTo = '#2b3448'

/* --------------------------------------------------------------- primitives */

function navbar(t, w, y, brand, items, { cta = null } = {}) {
  const h = 76
  // Themes may paint the nav bar darker than the page; navInk/navMuted keep the
  // text legible when they do.
  const ink = t.navInk ?? t.ink
  const muted = t.navMuted ?? t.muted
  let s = rect(0, y, w, h, t.navBg)
  s += rect(0, y + h - 1, w, 1, t.navBg === t.footBg ? t.navBg : t.line)
  // logo mark
  s += rect(56, y + 26, 24, 24, t.accent, 7)
  s += text(90, y + 47, brand, { size: 19, weight: 700, fill: ink, spacing: -0.3 })
  let x = w - 56
  if (cta) {
    const cw = cta.length * 9 + 44
    x -= cw
    s += rect(x, y + 20, cw, 36, t.accent, 10)
    s += text(x + cw / 2, y + 43, cta, { size: 14, weight: 600, fill: t.onAccent ?? '#fff', anchor: 'middle' })
    x -= 40
  }
  for (const item of [...items].reverse()) {
    const iw = item.length * 8.2
    x -= iw
    s += text(x, y + 46, item, { size: 15, fill: muted })
    x -= 34
  }
  return { svg: s, h }
}

function hero(t, w, y, { eyebrow, title, sub, cta, seed, split = true }) {
  const h = split ? 520 : 460
  let s = rect(0, y, w, h, t.bg)
  const pad = 56
  const colW = split ? (w - pad * 2) * 0.46 : w - pad * 2
  let ty = y + 96
  if (eyebrow) {
    s += rect(pad, ty - 22, eyebrow.length * 8 + 28, 30, t.accentSoft, 15)
    s += text(pad + 14, ty, eyebrow, { size: 13, weight: 600, fill: t.accent, spacing: 1.2 })
    ty += 52
  }
  for (const [i, ln] of title.entries()) {
    ty += i === 0 ? 44 : 62
    s += text(pad, ty, ln, { size: 54, weight: 700, fill: t.ink, spacing: -1.6 })
  }
  ty += 46
  s += text(pad, ty, sub, { size: 18, fill: t.muted })
  ty += 46
  const cw = cta.length * 9.5 + 56
  s += rect(pad, ty, cw, 52, t.accent, 12)
  s += text(pad + cw / 2, ty + 33, cta, { size: 16, weight: 600, fill: t.onAccent ?? '#fff', anchor: 'middle' })
  s += rect(pad + cw + 16, ty, 150, 52, 'none', 12, `stroke="${t.line}" stroke-width="1.5"`)
  s += text(pad + cw + 91, ty + 33, '···', { size: 16, weight: 600, fill: t.muted, anchor: 'middle' })

  if (split) {
    const ax = pad + colW + 64
    s += art(ax, y + 76, w - ax - pad, h - 152, t, seed + 'hero', 20)
  }
  return { svg: s, h }
}

function cardGrid(t, w, y, { title, cards, cols = 3, seed, withArt = true }) {
  const pad = 56
  const gap = 28
  const cw = (w - pad * 2 - gap * (cols - 1)) / cols
  const ch = withArt ? 340 : 200
  const rows = Math.ceil(cards.length / cols)
  const h = 120 + rows * (ch + gap)
  let s = rect(0, y, w, h, t.surface)
  s += text(pad, y + 76, title, { size: 34, weight: 700, fill: t.ink, spacing: -0.9 })
  cards.forEach((c, i) => {
    const cx = pad + (i % cols) * (cw + gap)
    const cy = y + 120 + Math.floor(i / cols) * (ch + gap)
    s += rect(cx, cy, cw, ch, t.bg, 16)
    if (withArt) s += art(cx + 1, cy + 1, cw - 2, 170, t, seed + i, 15)
    const ty = cy + (withArt ? 214 : 52)
    s += text(cx + 24, ty, c.title, { size: 19, weight: 600, fill: t.ink })
    s += lines(cx + 24, ty + 22, cw - 48, 2, t)
    if (c.meta) s += text(cx + 24, ty + 86, c.meta, { size: 14, weight: 600, fill: t.accent })
  })
  return { svg: s, h }
}

function featureSplit(t, w, y, { title, body, bullets, seed, flip = false }) {
  const h = 460
  const pad = 56
  let s = rect(0, y, w, h, t.bg)
  const colW = (w - pad * 2 - 72) / 2
  const tx = flip ? pad + colW + 72 : pad
  const ax = flip ? pad : pad + colW + 72
  s += text(tx, y + 118, title, { size: 36, weight: 700, fill: t.ink, spacing: -1 })
  s += text(tx, y + 162, body, { size: 17, fill: t.muted })
  bullets.forEach((b, i) => {
    const by = y + 216 + i * 52
    s += circle(tx + 11, by - 5, 11, t.accentSoft)
    s += text(tx + 11, by, '✓', { size: 12, weight: 700, fill: t.accent, anchor: 'middle' })
    s += text(tx + 36, by, b, { size: 16, fill: t.ink })
  })
  s += art(ax, y + 72, colW, h - 144, t, seed + 'fs', 20)
  return { svg: s, h }
}

function statsBand(t, w, y, stats) {
  const h = 220
  let s = rect(0, y, w, h, t.footBg)
  const cw = (w - 112) / stats.length
  stats.forEach((st, i) => {
    const cx = 56 + cw * i + cw / 2
    s += text(cx, y + 108, st.value, { size: 52, weight: 700, fill: '#fff', anchor: 'middle', spacing: -1.4 })
    s += text(cx, y + 144, st.label, { size: 15, fill: t.footInk, anchor: 'middle' })
    if (i) s += rect(56 + cw * i, y + 66, 1, 88, t.footInk, 0, 'opacity="0.25"')
  })
  return { svg: s, h }
}

function gallery(t, w, y, { title, count = 6, seed }) {
  const pad = 56
  const gap = 20
  const cols = 3
  const cw = (w - pad * 2 - gap * (cols - 1)) / cols
  const ch = cw * 0.68
  const rows = Math.ceil(count / cols)
  const h = 110 + rows * (ch + gap)
  let s = rect(0, y, w, h, t.surface)
  s += text(pad, y + 72, title, { size: 32, weight: 700, fill: t.ink, spacing: -0.9 })
  for (let i = 0; i < count; i++) {
    const cx = pad + (i % cols) * (cw + gap)
    const cy = y + 110 + Math.floor(i / cols) * (ch + gap)
    s += art(cx, cy, cw, ch, t, seed + 'g' + i, 14)
  }
  return { svg: s, h }
}

function productRow(t, w, y, { title, count = 4, seed, prices = true }) {
  const pad = 56
  const gap = 24
  const cw = (w - pad * 2 - gap * (count - 1)) / count
  const h = 110 + cw * 1.24
  let s = rect(0, y, w, h, t.bg)
  s += text(pad, y + 72, title, { size: 30, weight: 700, fill: t.ink, spacing: -0.8 })
  const rand = rng(seed + 'p')
  for (let i = 0; i < count; i++) {
    const cx = pad + i * (cw + gap)
    const cy = y + 108
    s += rect(cx, cy, cw, cw * 1.16, t.surface, 16)
    s += art(cx + 10, cy + 10, cw - 20, cw * 0.72, t, seed + 'pr' + i, 12)
    s += rect(cx + 16, cy + cw * 0.72 + 28, cw * 0.62, 9, t.line, 4)
    if (prices) {
      s += text(cx + 16, cy + cw * 0.72 + 68, `${(1200 + Math.floor(rand() * 40) * 50).toLocaleString('en-US')} ₴`, {
        size: 17, weight: 700, fill: t.ink,
      })
      s += rect(cx + cw - 56, cy + cw * 0.72 + 48, 40, 28, t.accentSoft, 8)
      s += text(cx + cw - 36, cy + cw * 0.72 + 67, '+', { size: 17, weight: 700, fill: t.accent, anchor: 'middle' })
    }
  }
  return { svg: s, h }
}

function dashboard(t, w, y, { title, seed }) {
  const pad = 56
  const h = 620
  let s = rect(0, y, w, h, t.bg)
  s += text(pad, y + 70, title, { size: 30, weight: 700, fill: t.ink, spacing: -0.8 })
  // KPI row
  const kpis = [['Revenue', '$482.9k', '+18.2%'], ['Active users', '12 480', '+4.6%'], ['Churn', '1.9%', '−0.4%'], ['NPS', '61', '+7']]
  const kw = (w - pad * 2 - 3 * 20) / 4
  kpis.forEach((k, i) => {
    const kx = pad + i * (kw + 20)
    s += rect(kx, y + 96, kw, 118, t.surface, 14)
    s += text(kx + 20, y + 132, k[0], { size: 13, fill: t.muted })
    s += text(kx + 20, y + 172, k[1], { size: 28, weight: 700, fill: t.ink, spacing: -0.8 })
    s += text(kx + 20, y + 196, k[2], { size: 13, weight: 600, fill: t.accent })
  })
  // chart
  const chX = pad
  const chY = y + 238
  const chW = w - pad * 2 - 340
  const chH = 300
  s += rect(chX, chY, chW, chH, t.surface, 16)
  const rand = rng(seed + 'ch')
  const bars = 14
  const bw = (chW - 80) / bars
  for (let i = 0; i < bars; i++) {
    const bh = 40 + rand() * 170
    s += rect(chX + 40 + i * bw + bw * 0.18, chY + chH - 46 - bh, bw * 0.64, bh, i > bars - 4 ? t.accent : t.accentSoft, 5)
  }
  s += rect(chX + 40, chY + chH - 46, chW - 80, 1, t.line)
  // side list
  const lx = chX + chW + 20
  s += rect(lx, chY, 320, chH, t.surface, 16)
  s += text(lx + 20, chY + 40, 'Recent activity', { size: 15, weight: 600, fill: t.ink })
  for (let i = 0; i < 5; i++) {
    const iy = chY + 68 + i * 46
    s += circle(lx + 32, iy + 14, 12, t.accentSoft)
    s += rect(lx + 54, iy + 8, 180, 8, t.line, 4)
    s += rect(lx + 54, iy + 22, 110, 7, t.line, 4, 'opacity="0.6"')
  }
  return { svg: s, h }
}

function bookingBar(t, w, y) {
  const h = 148
  const pad = 56
  let s = rect(0, y, w, h, t.bg)
  s += rect(pad, y + 24, w - pad * 2, 96, t.surface, 18, `stroke="${t.line}" stroke-width="1"`)
  const fields = ['Напрямок', 'Заїзд', 'Виїзд', 'Гості']
  const fw = (w - pad * 2 - 200) / fields.length
  fields.forEach((f, i) => {
    const fx = pad + 28 + i * fw
    s += text(fx, y + 62, f, { size: 12, weight: 600, fill: t.muted, spacing: 0.8 })
    s += rect(fx, y + 76, fw - 40, 10, t.line, 5)
    if (i) s += rect(fx - 20, y + 46, 1, 52, t.line)
  })
  s += rect(w - pad - 176, y + 46, 148, 52, t.accent, 12)
  s += text(w - pad - 102, y + 79, 'Знайти', { size: 16, weight: 600, fill: '#fff', anchor: 'middle' })
  return { svg: s, h }
}

function footer(t, w, y, brand) {
  const h = 300
  let s = rect(0, y, w, h, t.footBg)
  s += rect(56, y + 56, 24, 24, t.accent, 7)
  s += text(90, y + 77, brand, { size: 19, weight: 700, fill: '#fff' })
  const cols = [['Компанія', 4], ['Послуги', 4], ['Ресурси', 3], ['Контакти', 3]]
  let x = 560
  for (const [title, n] of cols) {
    s += text(x, y + 66, title, { size: 14, weight: 600, fill: '#fff' })
    for (let i = 0; i < n; i++) s += rect(x, y + 88 + i * 26, 96, 8, t.footInk, 4, 'opacity="0.45"')
    x += 200
  }
  s += rect(56, y + h - 74, w - 112, 1, t.footInk, 0, 'opacity="0.2"')
  s += text(56, y + h - 40, `© 2026 ${brand}`, { size: 13, fill: t.footInk, opacity: 0.8 })
  return { svg: s, h }
}

/* -------------------------------------------------------- document assembly */

function doc(w, h, body, bg) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
${rect(0, 0, w, h, bg)}
${body}
</svg>
`
}

function buildDesktop(spec) {
  const t = THEMES[spec.theme]
  const w = 1600
  let y = 0
  let body = ''
  for (const block of spec.blocks) {
    const res = block(t, w, y)
    body += res.svg
    y = Math.round(y + res.h)
  }
  return { svg: doc(w, y, body, t.bg), width: w, height: y }
}

/** Mobile is the same content re-flowed to one column — not a squashed desktop. */
function buildMobile(spec) {
  const t = THEMES[spec.theme]
  const w = 390
  let y = 0
  let s = ''
  // status bar + nav
  const navInk = t.navInk ?? t.ink
  s += rect(0, 0, w, 44, t.navBg)
  s += text(22, 28, '9:41', { size: 13, weight: 600, fill: navInk })
  s += rect(w - 70, 16, 40, 12, navInk, 6, 'opacity="0.35"')
  s += rect(0, 44, w, 60, t.navBg)
  s += rect(20, 62, 22, 22, t.accent, 6)
  s += text(50, 80, spec.brand, { size: 16, weight: 700, fill: navInk })
  s += rect(w - 46, 62, 24, 3, navInk, 2)
  s += rect(w - 46, 70, 24, 3, navInk, 2)
  s += rect(w - 46, 78, 24, 3, navInk, 2)
  s += rect(0, 103, w, 1, t.line)
  y = 104

  // hero
  s += rect(0, y, w, 440, t.bg)
  s += rect(24, y + 34, spec.eyebrow.length * 6.6 + 22, 26, t.accentSoft, 13)
  s += text(24 + 11, y + 52, spec.eyebrow, { size: 11, weight: 600, fill: t.accent, spacing: 1 })
  spec.title.forEach((ln, i) => {
    s += text(24, y + 104 + i * 38, ln, { size: 31, weight: 700, fill: t.ink, spacing: -0.9 })
  })
  s += text(24, y + 116 + spec.title.length * 38, spec.sub, { size: 14, fill: t.muted })
  s += rect(24, y + 140 + spec.title.length * 38, w - 48, 50, t.accent, 12)
  s += text(w / 2, y + 171 + spec.title.length * 38, spec.cta, { size: 15, weight: 600, fill: t.onAccent ?? '#fff', anchor: 'middle' })
  s += art(24, y + 210 + spec.title.length * 38, w - 48, 180, t, spec.slug + 'mh', 16)
  y += 440

  // cards
  s += rect(0, y, w, 60, t.surface)
  s += text(24, y + 40, spec.sectionTitle, { size: 22, weight: 700, fill: t.ink, spacing: -0.6 })
  y += 60
  for (let i = 0; i < 3; i++) {
    s += rect(0, y, w, 250, t.surface)
    s += rect(24, y, w - 48, 234, t.bg, 16)
    s += art(25, y + 1, w - 50, 132, t, spec.slug + 'mc' + i, 15)
    s += text(44, y + 166, spec.cards[i]?.title ?? 'Розділ', { size: 16, weight: 600, fill: t.ink })
    s += lines(44, y + 184, w - 96, 2, t, { gap: 16, h: 8 })
    y += 250
  }

  // stats
  s += rect(0, y, w, 300, t.footBg)
  spec.stats.forEach((st, i) => {
    s += text(w / 2, y + 76 + i * 82, st.value, { size: 36, weight: 700, fill: '#fff', anchor: 'middle', spacing: -1 })
    s += text(w / 2, y + 102 + i * 82, st.label, { size: 13, fill: t.footInk, anchor: 'middle' })
  })
  y += 300

  // gallery
  s += rect(0, y, w, 60, t.surface)
  s += text(24, y + 40, 'Галерея', { size: 22, weight: 700, fill: t.ink, spacing: -0.6 })
  y += 60
  for (let i = 0; i < 2; i++) {
    s += rect(0, y, w, 210, t.surface)
    s += art(24, y, w - 48, 194, t, spec.slug + 'mg' + i, 14)
    y += 210
  }

  // footer
  s += rect(0, y, w, 240, t.footBg)
  s += rect(24, y + 34, 22, 22, t.accent, 6)
  s += text(54, y + 52, spec.brand, { size: 16, weight: 700, fill: '#fff' })
  for (let i = 0; i < 4; i++) s += rect(24, y + 86 + i * 26, 120, 8, t.footInk, 4, 'opacity="0.45"')
  s += text(24, y + 214, `© 2026 ${spec.brand}`, { size: 11, fill: t.footInk, opacity: 0.75 })
  y += 240

  return { svg: doc(w, y, s, t.bg), width: w, height: y }
}

/** 16:10 card preview — the viewport crop, not a squashed full page. */
function buildThumb(spec) {
  const t = THEMES[spec.theme]
  const w = 1600
  const h = 1000
  let s = ''
  const nav = navbar(t, w, 0, spec.brand, spec.nav, { cta: spec.cta })
  s += nav.svg
  const hr = hero(t, w, nav.h, {
    eyebrow: spec.eyebrow, title: spec.title, sub: spec.sub, cta: spec.cta, seed: spec.slug,
  })
  s += hr.svg
  const rest = h - nav.h - hr.h
  if (rest > 0) {
    s += rect(0, nav.h + hr.h, w, rest, t.surface)
    const cw = (w - 112 - 56) / 3
    for (let i = 0; i < 3; i++) {
      s += rect(56 + i * (cw + 28), nav.h + hr.h + 40, cw, rest - 40, t.bg, 16)
      s += art(57 + i * (cw + 28), nav.h + hr.h + 41, cw - 2, Math.max(30, rest - 110), t, spec.slug + 'th' + i, 15)
    }
  }
  return { svg: doc(w, h, s, t.bg), width: w, height: h }
}

/* --------------------------------------------------------------- site specs */

/** Page composition per project. Order here is the order down the page. */
function specToBlocks(spec) {
  const t = spec.theme
  const blocks = [
    (th, w, y) => navbar(th, w, y, spec.brand, spec.nav, { cta: spec.cta }),
    (th, w, y) => hero(th, w, y, { eyebrow: spec.eyebrow, title: spec.title, sub: spec.sub, cta: spec.cta, seed: spec.slug }),
  ]
  if (spec.kind === 'travel') {
    blocks.push((th, w, y) => bookingBar(th, w, y))
    blocks.push((th, w, y) => cardGrid(th, w, y, { title: spec.sectionTitle, cards: spec.cards, seed: spec.slug }))
    blocks.push((th, w, y) => gallery(th, w, y, { title: 'Галерея', count: 6, seed: spec.slug }))
    blocks.push((th, w, y) => featureSplit(th, w, y, { title: spec.featureTitle, body: spec.featureBody, bullets: spec.bullets, seed: spec.slug }))
  } else if (spec.kind === 'commerce') {
    blocks.push((th, w, y) => productRow(th, w, y, { title: spec.sectionTitle, count: 4, seed: spec.slug }))
    blocks.push((th, w, y) => featureSplit(th, w, y, { title: spec.featureTitle, body: spec.featureBody, bullets: spec.bullets, seed: spec.slug }))
    blocks.push((th, w, y) => productRow(th, w, y, { title: 'Популярне', count: 4, seed: spec.slug + '2' }))
  } else if (spec.kind === 'saas') {
    blocks.push((th, w, y) => dashboard(th, w, y, { title: spec.sectionTitle, seed: spec.slug }))
    blocks.push((th, w, y) => featureSplit(th, w, y, { title: spec.featureTitle, body: spec.featureBody, bullets: spec.bullets, seed: spec.slug }))
    blocks.push((th, w, y) => cardGrid(th, w, y, { title: 'Тарифи', cards: spec.cards, withArt: false, seed: spec.slug }))
  } else if (spec.kind === 'clinic') {
    blocks.push((th, w, y) => cardGrid(th, w, y, { title: spec.sectionTitle, cards: spec.cards, seed: spec.slug }))
    blocks.push((th, w, y) => featureSplit(th, w, y, { title: spec.featureTitle, body: spec.featureBody, bullets: spec.bullets, seed: spec.slug }))
    blocks.push((th, w, y) => gallery(th, w, y, { title: 'Наші лікарі', count: 3, seed: spec.slug }))
  } else {
    blocks.push((th, w, y) => cardGrid(th, w, y, { title: spec.sectionTitle, cards: spec.cards, seed: spec.slug }))
    blocks.push((th, w, y) => featureSplit(th, w, y, { title: spec.featureTitle, body: spec.featureBody, bullets: spec.bullets, seed: spec.slug, flip: true }))
    blocks.push((th, w, y) => gallery(th, w, y, { title: 'Роботи', count: 6, seed: spec.slug }))
  }
  blocks.push((th, w, y) => statsBand(th, w, y, spec.stats))
  blocks.push((th, w, y) => footer(th, w, y, spec.brand))
  return blocks
}

const SITES = [
  {
    slug: 'ribas-karpaty', brand: 'Ribas Karpaty', theme: 'forest', kind: 'travel',
    nav: ['Номери', 'СПА', 'Ресторан', 'Події', 'Контакти'], cta: 'Забронювати',
    eyebrow: 'КАРПАТИ · 4★', title: ['Гори, які', 'приймають вас'],
    sub: 'Готель і СПА в Буковелі — бронювання за три кроки, без дзвінків.',
    sectionTitle: 'Номери та котеджі',
    cards: [{ title: 'Deluxe з панорамою', meta: 'від 4 200 ₴' }, { title: 'Сімейний котедж', meta: 'від 7 800 ₴' }, { title: 'СПА-сюїт', meta: 'від 9 400 ₴' }],
    featureTitle: 'Все включено — прозоро', featureBody: 'Ціна на екрані — фінальна ціна в кошику.',
    bullets: ['Скасування без штрафу за 48 годин', 'Трансфер з аеропорту у вартості', 'СПА-зона без доплат'],
    stats: [{ value: '4.9', label: 'Рейтинг гостей' }, { value: '128', label: 'Номерів' }, { value: '24/7', label: 'Ресепшн' }],
  },
  {
    slug: 'amstelski', brand: 'AmstelSki', theme: 'slate', kind: 'travel',
    nav: ['Тури', 'Курорти', 'Спорядження', 'Блог'], cta: 'Підібрати тур',
    eyebrow: 'SKI-ТУРИ 2026', title: ['Сезон, який', 'варто спланувати'],
    sub: 'Пакетні ski-тури по Альпах: переліт, готель, ski-pass — однією ціною.',
    sectionTitle: 'Напрямки сезону',
    cards: [{ title: 'Австрія · Ішгль', meta: 'від €1 240' }, { title: 'Франція · Val Thorens', meta: 'від €1 480' }, { title: 'Італія · Ліванно', meta: 'від €980' }],
    featureTitle: 'Порівняння пакетів за 30 секунд', featureBody: 'Один екран замість шести PDF-ок.',
    bullets: ['Ski-pass і трансфер у ціні', 'Розстрочка без переплат', 'Гарантія снігу'],
    stats: [{ value: '32', label: 'Курорти' }, { value: '9 400', label: 'Туристів' }, { value: '4.8', label: 'Оцінка' }],
  },
  {
    slug: 'chudodievo', brand: 'Чудодієво', theme: 'amber', kind: 'default',
    nav: ['Про садибу', 'Меню', 'Події', 'Галерея', 'Контакти'], cta: 'Забронювати стіл',
    eyebrow: 'САДИБА · ЖИТОМИРЩИНА', title: ['Місце, куди', 'повертаються'],
    sub: 'Ресторан, готель і майданчик для подій у годині від Києва.',
    sectionTitle: 'Що у нас є',
    cards: [{ title: 'Ресторан української кухні', meta: 'Пн–Нд · 10:00–23:00' }, { title: 'Заміський готель', meta: '18 номерів' }, { title: 'Весілля та корпоративи', meta: 'до 180 гостей' }],
    featureTitle: 'Історія, яку видно з першого екрана', featureBody: 'Сторітелінг замість списку послуг.',
    bullets: ['Власна ферма і сироварня', 'Три зали під різні формати', 'Дитячий простір'],
    stats: [{ value: '12', label: 'Років' }, { value: '180', label: 'Гостей' }, { value: '4.9', label: 'Google' }],
  },
  {
    slug: 'kosmodent', brand: 'Kosmodent', theme: 'clinic', kind: 'clinic',
    nav: ['Послуги', 'Лікарі', 'Ціни', 'Відгуки'], cta: 'Записатися',
    eyebrow: 'СТОМАТОЛОГІЯ', title: ['Лікування без', 'сюрпризів у чеку'],
    sub: 'План лікування і кошторис — до першої процедури, письмово.',
    sectionTitle: 'Напрямки',
    cards: [{ title: 'Імплантація', meta: 'від 18 000 ₴' }, { title: 'Ортодонтія', meta: 'від 24 000 ₴' }, { title: 'Гігієна', meta: 'від 1 400 ₴' }],
    featureTitle: 'Trust-first: спершу довіра, потім продаж', featureBody: 'Прозорий кошторис знімає головне заперечення.',
    bullets: ['Фіксована ціна в договорі', 'Гарантія 5 років на імпланти', 'Розстрочка 0%'],
    stats: [{ value: '14', label: 'Років практики' }, { value: '9 200', label: 'Пацієнтів' }, { value: '5.0', label: 'Рейтинг' }],
  },
  {
    slug: 'asklepiy', brand: 'Asklepiy', theme: 'violet', kind: 'clinic',
    nav: ['Напрямки', 'Лікарі', 'Аналізи', 'Пацієнту'], cta: 'Онлайн-запис',
    eyebrow: 'МЕДИЧНИЙ ЦЕНТР', title: ['Складна медицина —', 'простою мовою'],
    sub: 'Багатопрофільний центр: запис, результати аналізів і історія — в кабінеті.',
    sectionTitle: 'Напрямки',
    cards: [{ title: 'Кардіологія', meta: '7 лікарів' }, { title: 'Неврологія', meta: '5 лікарів' }, { title: 'Діагностика', meta: 'МРТ · КТ · УЗД' }],
    featureTitle: 'Кабінет пацієнта замість дзвінків у реєстратуру', featureBody: 'Результати, висновки і повторний запис — в одному місці.',
    bullets: ['Аналізи в кабінеті за 12 годин', 'Нагадування про візит', 'Історія звернень'],
    stats: [{ value: '38', label: 'Лікарів' }, { value: '21', label: 'Напрямок' }, { value: '4.9', label: 'Оцінка' }],
  },
  {
    slug: 'autocast', brand: 'Autocast', theme: 'amber_auto', kind: 'commerce',
    nav: ['Магазин', 'Послуги', 'Про нас', 'Контакти'], cta: 'Кошик',
    eyebrow: 'ЖИТОМИР', title: ['Автозвук, світло,', 'електроніка.'],
    sub: 'Магазин і майстерня в одному місці — з монтажем під ключ.',
    sectionTitle: 'Наші товари',
    cards: [{ title: 'Автозвук' }, { title: 'Автосвітло' }, { title: 'Мультимедіа' }],
    featureTitle: 'Не лише магазин, а й майстерня',
    featureBody: 'Купили деталь — тут же встановили, без пошуку другого підрядника.',
    bullets: ['Установка та заміна аудіосистем', 'Оптика під ключ і регулювання світла', 'Шумо- та віброізоляція салону'],
    stats: [{ value: '4 605', label: 'Товарів у каталозі' }, { value: '8', label: 'Категорій' }, { value: '50+', label: 'Брендів-партнерів' }],
  },
  {
    slug: 'flowdesk', brand: 'Flowdesk', theme: 'midnight', kind: 'saas',
    nav: ['Продукт', 'Ціни', 'Docs', 'Клієнти'], cta: 'Спробувати',
    eyebrow: 'SAAS · MVP', title: ['Операційна панель', 'для вашої команди'],
    sub: 'Аналітика, задачі й автоматизація в одному робочому просторі.',
    sectionTitle: 'Огляд',
    cards: [{ title: 'Starter', meta: '$0 / міс' }, { title: 'Team', meta: '$29 / міс' }, { title: 'Scale', meta: '$89 / міс' }],
    featureTitle: 'Від ідеї до платних клієнтів за 8 тижнів', featureBody: 'MVP, який одразу тримає навантаження.',
    bullets: ['Ролі та права з першого дня', 'Аудит-лог усіх дій', 'API + вебхуки'],
    stats: [{ value: '8', label: 'Тижнів до запуску' }, { value: '100+', label: 'Платних користувачів' }, { value: '99.9%', label: 'Аптайм' }],
  },
  {
    slug: 'meridian', brand: 'Meridian Group', theme: 'slate', kind: 'default',
    nav: ['Компанія', 'Напрямки', 'Проєкти', 'Карʼєра', 'Контакти'], cta: 'Звʼязатися',
    eyebrow: 'КОРПОРАТИВНИЙ САЙТ', title: ['Промислова група', 'з 1998 року'],
    sub: 'Чотири напрямки, дев\'ять майданчиків, один центр компетенцій.',
    sectionTitle: 'Напрямки',
    cards: [{ title: 'Енергетика' }, { title: 'Логістика' }, { title: 'Агро' }],
    featureTitle: 'Сайт як інструмент лідогенерації', featureBody: 'CMS і CRM-інтеграція замість статичної візитівки.',
    bullets: ['Форми з маршрутизацією в CRM', 'Мультимовність', 'Розділ для інвесторів'],
    stats: [{ value: '250%', label: 'Зростання конверсії' }, { value: '9', label: 'Майданчиків' }, { value: '1 400', label: 'Співробітників' }],
  },
]

/* --------------------------------------------------------------- case shots */

/** Individual UI frames used in case-study galleries. */
const SHOT_BUILDERS = {
  catalog: (t, w, h, seed) => {
    let s = navbar(t, w, 0, 'Autocast', ['Магазин', 'Послуги', 'Про нас'], { cta: 'Кошик' }).svg
    s += productRow(t, w, 76, { title: 'Магазин · 4 605 товарів', count: 4, seed }).svg
    s += productRow(t, w, 76 + 500, { title: '', count: 4, seed: seed + 'b' }).svg
    return s
  },
  checkout: (t, w, h, seed) => {
    let s = navbar(t, w, 0, 'Autocast', ['Магазин', 'Послуги'], { cta: 'Кошик · 3' }).svg
    s += rect(0, 76, w, h - 76, t.bg)
    s += text(56, 150, 'Оформлення замовлення', { size: 36, weight: 700, fill: t.ink, spacing: -1 })
    const steps = ['Контакти', 'Доставка', 'Оплата']
    steps.forEach((st, i) => {
      const sx = 56 + i * 220
      s += circle(sx + 16, 196, 16, i === 0 ? t.accent : t.line)
      s += text(sx + 16, 202, String(i + 1), { size: 14, weight: 700, fill: i === 0 ? '#fff' : t.muted, anchor: 'middle' })
      s += text(sx + 44, 202, st, { size: 15, weight: i === 0 ? 600 : 400, fill: i === 0 ? t.ink : t.muted })
    })
    s += rect(56, 250, w - 560, h - 320, t.surface, 18)
    for (let i = 0; i < 5; i++) {
      s += text(88, 300 + i * 84, ['Імʼя та прізвище', 'Email', 'Телефон', 'Місто', 'Відділення'][i], { size: 13, weight: 600, fill: t.muted })
      s += rect(88, 314 + i * 84, w - 640, 48, t.bg, 10, `stroke="${t.line}" stroke-width="1"`)
    }
    s += rect(w - 464, 250, 408, 360, t.surface, 18)
    s += text(w - 432, 296, 'Ваше замовлення', { size: 17, weight: 600, fill: t.ink })
    for (let i = 0; i < 3; i++) {
      s += art(w - 432, 320 + i * 76, 56, 56, t, seed + 'ci' + i, 8)
      s += rect(w - 362, 336 + i * 76, 160, 9, t.line, 4)
      s += text(w - 88, 356 + i * 76, `${(1290 + i * 640).toLocaleString('en-US')} ₴`, { size: 14, weight: 600, fill: t.ink, anchor: 'end' })
    }
    s += rect(w - 432, 552, 344, 1, t.line)
    s += text(w - 432, 588, 'Разом', { size: 16, fill: t.muted })
    s += text(w - 88, 588, '4 210 ₴', { size: 22, weight: 700, fill: t.ink, anchor: 'end' })
    return s
  },
  warehouse: (t, w, h, seed) => {
    let s = rect(0, 0, w, h, t.bg)
    s += rect(0, 0, 240, h, t.footBg)
    s += rect(28, 32, 20, 20, t.accent, 6)
    s += text(58, 48, 'Admin', { size: 16, weight: 700, fill: '#fff' })
    const menu = ['Дашборд', 'Замовлення', 'Склад', 'Товари', 'Клієнти', 'Звіти', 'Налаштування']
    menu.forEach((m, i) => {
      if (i === 2) s += rect(16, 92 + i * 44 - 14, 208, 38, t.accent, 10, 'opacity="0.9"')
      s += text(36, 92 + i * 44 + 6, m, { size: 14, weight: i === 2 ? 600 : 400, fill: i === 2 ? '#fff' : t.footInk })
    })
    s += text(280, 68, 'Складські залишки', { size: 30, weight: 700, fill: t.ink, spacing: -0.8 })
    s += rect(280, 96, 200, 40, t.accent, 10)
    s += text(380, 122, '+ Прийом товару', { size: 14, weight: 600, fill: '#fff', anchor: 'middle' })
    // table
    const cols = ['SKU', 'Назва', 'Локація', 'Залишок', 'Резерв', 'Статус']
    const cw = [140, 380, 160, 130, 130, 160]
    let cx = 280
    s += rect(280, 168, w - 336, 48, t.surface, 10)
    cols.forEach((c, i) => {
      s += text(cx + 16, 198, c, { size: 12, weight: 600, fill: t.muted, spacing: 0.6 })
      cx += cw[i]
    })
    const rand = rng(seed + 'w')
    const rows = Math.floor((h - 244) / 52)
    for (let r = 0; r < rows; r++) {
      const ry = 228 + r * 52
      s += rect(280, ry, w - 336, 44, t.surface, 8, r % 2 ? 'opacity="0.55"' : '')
      let x2 = 280
      const qty = 4 + Math.floor(rand() * 190)
      const vals = [
        `AC-${4100 + r * 7}`,
        ['Підсилювач DLS 4-кан.', 'LED-лампи H7 6000K', 'Магнітола Android', 'Шумоізоляція 4 мм', 'Камера заднього виду', 'Парктронік 4 датчики'][r % 6],
        ['A-12', 'B-04', 'C-31', 'D-07'][r % 4],
        String(qty),
        String(Math.floor(rand() * 12)),
      ]
      vals.forEach((v, i) => {
        s += text(x2 + 16, ry + 28, v, { size: 13, fill: i === 1 ? t.ink : t.muted, weight: i === 1 ? 500 : 400 })
        x2 += cw[i]
      })
      // Status follows the stock number, so the frame reads as consistent data.
      const ok = qty >= 25
      s += rect(x2 + 16, ry + 12, 104, 22, ok ? t.accentSoft : '#fde8e8', 11)
      s += text(x2 + 68, ry + 27, ok ? 'В наявності' : 'Закінчується', { size: 10, weight: 600, fill: ok ? t.accent : '#c0392b', anchor: 'middle' })
    }
    return s
  },
  analytics: (t, w, h, seed) => {
    let s = rect(0, 0, w, h, t.bg)
    s += dashboard(t, w, 0, { title: 'Аналітика продажів', seed }).svg
    return s
  },
  landing: (t, w, h, seed, brand = 'Meridian Group') => {
    let s = navbar(t, w, 0, brand, ['Компанія', 'Напрямки', 'Проєкти'], { cta: 'Звʼязатися' }).svg
    s += hero(t, w, 76, { eyebrow: 'З 1998 РОКУ', title: ['Промислова група', 'повного циклу'], sub: 'Чотири напрямки, девʼять майданчиків.', cta: 'Дізнатися більше', seed }).svg
    return s
  },
  crm: (t, w, h, seed) => {
    let s = rect(0, 0, w, h, t.bg)
    s += rect(0, 0, w, 68, t.surface)
    s += rect(32, 22, 22, 22, t.accent, 6)
    s += text(64, 42, 'Лід-менеджер', { size: 16, weight: 700, fill: t.ink })
    const stages = ['Новий', 'Кваліфікація', 'Пропозиція', 'Договір']
    const colW = (w - 96 - 3 * 20) / 4
    stages.forEach((st, i) => {
      const x = 48 + i * (colW + 20)
      s += rect(x, 100, colW, h - 148, t.surface, 16)
      s += text(x + 20, 136, st, { size: 15, weight: 600, fill: t.ink })
      s += rect(x + colW - 60, 118, 40, 22, t.accentSoft, 11)
      s += text(x + colW - 40, 133, String(3 + i), { size: 12, weight: 700, fill: t.accent, anchor: 'middle' })
      for (let c = 0; c < 3 + (i % 2); c++) {
        const cy = 164 + c * 108
        s += rect(x + 14, cy, colW - 28, 92, t.bg, 12)
        s += rect(x + 30, cy + 22, colW * 0.5, 9, t.line, 4)
        s += rect(x + 30, cy + 42, colW * 0.34, 8, t.line, 4, 'opacity="0.6"')
        s += circle(x + 42, cy + 70, 11, t.accentSoft)
        s += text(x + colW - 30, cy + 75, `${12 + c * 4} тис ₴`, { size: 12, weight: 600, fill: t.muted, anchor: 'end' })
      }
    })
    return s
  },
  onboarding: (t, w, h, seed) => {
    let s = rect(0, 0, w, h, t.bg)
    s += rect(w / 2 - 340, h / 2 - 250, 680, 500, t.surface, 22)
    s += text(w / 2, h / 2 - 176, 'Налаштуємо робочий простір', { size: 30, weight: 700, fill: t.ink, anchor: 'middle', spacing: -0.8 })
    s += text(w / 2, h / 2 - 138, 'Крок 2 з 4 — запросіть команду', { size: 15, fill: t.muted, anchor: 'middle' })
    for (let i = 0; i < 4; i++) {
      s += rect(w / 2 - 220 + i * 116, h / 2 - 106, 100, 5, i < 2 ? t.accent : t.line, 3)
    }
    for (let i = 0; i < 3; i++) {
      const ry = h / 2 - 62 + i * 76
      s += rect(w / 2 - 280, ry, 560, 60, t.bg, 12)
      s += circle(w / 2 - 246, ry + 30, 18, t.accentSoft)
      s += rect(w / 2 - 214, ry + 20, 180, 9, t.line, 4)
      s += rect(w / 2 - 214, ry + 37, 120, 8, t.line, 4, 'opacity="0.6"')
      s += rect(w / 2 + 180, ry + 16, 84, 28, t.accentSoft, 8)
      s += text(w / 2 + 222, ry + 35, 'Admin', { size: 12, weight: 600, fill: t.accent, anchor: 'middle' })
    }
    s += rect(w / 2 - 280, h / 2 + 168, 560, 52, t.accent, 12)
    s += text(w / 2, h / 2 + 201, 'Продовжити', { size: 16, weight: 600, fill: '#fff', anchor: 'middle' })
    return s
  },
  booking: (t, w, h, seed) => {
    let s = navbar(t, w, 0, 'Ribas Karpaty', ['Номери', 'СПА', 'Ресторан'], { cta: 'Забронювати' }).svg
    s += rect(0, 76, w, h - 76, t.bg)
    s += bookingBar(t, w, 96).svg
    s += text(56, 300, 'Доступні номери · 12–15 лютого', { size: 28, weight: 700, fill: t.ink, spacing: -0.7 })
    for (let i = 0; i < 3; i++) {
      const ry = 336 + i * 200
      s += rect(56, ry, w - 112, 180, t.surface, 16)
      s += art(72, ry + 16, 260, 148, t, seed + 'bk' + i, 12)
      s += text(360, ry + 56, ['Deluxe з панорамою', 'Сімейний котедж', 'СПА-сюїт'][i], { size: 21, weight: 600, fill: t.ink })
      s += lines(360, ry + 76, 420, 2, t, { gap: 16, h: 8 })
      s += text(w - 96, ry + 68, `${[4200, 7800, 9400][i].toLocaleString('en-US')} ₴`, { size: 26, weight: 700, fill: t.ink, anchor: 'end', spacing: -0.6 })
      s += text(w - 96, ry + 92, 'за ніч, все включено', { size: 12, fill: t.muted, anchor: 'end' })
      s += rect(w - 236, ry + 112, 140, 44, t.accent, 10)
      s += text(w - 166, ry + 140, 'Обрати', { size: 15, weight: 600, fill: '#fff', anchor: 'middle' })
    }
    return s
  },
}

/** Catalogue importer — the XML / YML / Excel feed screen. */
SHOT_BUILDERS.importer = (t, w, h, seed) => {
  let s = rect(0, 0, w, h, t.bg)
  s += rect(0, 0, 240, h, t.footBg)
  s += rect(28, 32, 20, 20, t.accent, 6)
  s += text(58, 48, 'Admin', { size: 16, weight: 700, fill: '#fff' })
  const menu = ['Дашборд', 'Замовлення', 'Товари', 'Імпорт', 'Категорії', 'Клієнти', 'Налаштування']
  menu.forEach((m, i) => {
    if (i === 3) s += rect(16, 92 + i * 44 - 14, 208, 38, t.accent, 10)
    s += text(36, 92 + i * 44 + 6, m, {
      size: 14,
      weight: i === 3 ? 600 : 400,
      fill: i === 3 ? (t.onAccent ?? '#fff') : t.footInk,
    })
  })

  s += text(280, 68, 'Імпорт товарів', { size: 30, weight: 700, fill: t.ink, spacing: -0.8 })
  s += text(280, 96, 'Прайси постачальників: XML, YML або Excel', { size: 14, fill: t.muted })

  s += rect(280, 122, w - 336, 132, t.surface, 14, 'stroke="' + t.line + '" stroke-width="2" stroke-dasharray="8 6"')
  s += text((280 + w - 56) / 2, 178, 'Перетягніть файл або оберіть на компʼютері', {
    size: 16, weight: 600, fill: t.ink, anchor: 'middle',
  })
  const formats = ['XML', 'YML', 'XLSX', 'CSV']
  let fx = (280 + w - 56) / 2 - (formats.length * 78) / 2
  formats.forEach((f) => {
    s += rect(fx, 198, 68, 28, t.accentSoft, 8)
    s += text(fx + 34, 217, f, { size: 12, weight: 700, fill: t.ink, anchor: 'middle' })
    fx += 78
  })

  s += text(280, 296, 'Останні завантаження', { size: 18, weight: 600, fill: t.ink })
  const runs = [
    ['prices-audio.xml', '2 418 товарів', 'Оновлено', 100],
    ['light-catalog.yml', '1 106 товарів', 'Оновлено', 100],
    ['montage.xlsx', '681 товар', 'Обробка', 64],
    ['chemistry.csv', '400 товарів', 'Оновлено', 100],
  ]
  runs.forEach((r, i) => {
    const ry = 324 + i * 88
    s += rect(280, ry, w - 336, 76, t.surface, 12)
    s += rect(304, ry + 22, 32, 32, t.accentSoft, 8)
    s += text(352, ry + 34, r[0], { size: 15, weight: 600, fill: t.ink })
    s += text(352, ry + 56, r[1], { size: 13, fill: t.muted })
    const done = r[3] === 100
    s += rect(w - 380, ry + 30, 200, 8, t.line, 4)
    s += rect(w - 380, ry + 30, 200 * (r[3] / 100), 8, t.accent, 4)
    s += rect(w - 150, ry + 24, 94, 26, done ? t.accentSoft : '#e8f0fe', 13)
    s += text(w - 103, ry + 42, r[2], {
      size: 12, weight: 600, fill: done ? t.ink : '#2f4cf5', anchor: 'middle',
    })
  })
  return s
}

const CASE_SHOTS = {
  autocast: [
    ['catalog', 'amber_auto'], ['importer', 'amber_auto'], ['warehouse', 'amber_auto'],
    ['checkout', 'amber_auto'], ['analytics', 'amber_auto'],
  ],
  flowdesk: [
    ['analytics', 'midnight'], ['onboarding', 'midnight'], ['crm', 'midnight'], ['warehouse', 'midnight'],
  ],
  meridian: [
    ['landing', 'slate'], ['crm', 'slate'], ['analytics', 'slate'], ['catalog', 'slate'],
  ],
  'ribas-karpaty': [
    ['booking', 'forest'], ['catalog', 'forest'], ['analytics', 'forest'],
  ],
}

/* ------------------------------------------------------------------- output */

rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })

const manifest = {}
let bytes = 0

function emit(name, svg) {
  const file = join(OUT, name)
  writeFileSync(file, svg, 'utf8')
  bytes += Buffer.byteLength(svg)
  return name
}

for (const spec of SITES) {
  const blocks = specToBlocks(spec)
  const desktop = buildDesktop({ theme: spec.theme, blocks })
  const mobile = buildMobile(spec)
  const thumb = buildThumb(spec)

  emit(`${spec.slug}-desktop.svg`, desktop.svg)
  emit(`${spec.slug}-mobile.svg`, mobile.svg)
  emit(`${spec.slug}-thumb.svg`, thumb.svg)

  manifest[spec.slug] = {
    desktop: { src: `/mockups/${spec.slug}-desktop.svg`, width: desktop.width, height: desktop.height },
    mobile: { src: `/mockups/${spec.slug}-mobile.svg`, width: mobile.width, height: mobile.height },
    thumb: { src: `/mockups/${spec.slug}-thumb.svg`, width: thumb.width, height: thumb.height },
  }
}

// Case-study hero (16:9) + gallery shots (16:10)
for (const [slug, shots] of Object.entries(CASE_SHOTS)) {
  const heroTheme = THEMES[shots[0][1]]
  const heroSvg = doc(2400, 1350, (() => {
    const t = heroTheme
    let s = rect(0, 0, 2400, 1350, t.bg)
    const inner = SHOT_BUILDERS[shots[0][0]](t, 2400, 1350, slug + 'hero')
    return s + inner
  })(), heroTheme.bg)
  emit(`${slug}-hero.svg`, heroSvg)
  manifest[slug] = manifest[slug] ?? {}
  manifest[slug].hero = { src: `/mockups/${slug}-hero.svg`, width: 2400, height: 1350 }
  manifest[slug].shots = []

  shots.forEach(([kind, themeName], i) => {
    const t = THEMES[themeName]
    const svg = doc(1600, 1000, rect(0, 0, 1600, 1000, t.bg) + SHOT_BUILDERS[kind](t, 1600, 1000, slug + kind + i), t.bg)
    const name = `${slug}-shot-${i + 1}.svg`
    emit(name, svg)
    manifest[slug].shots.push({ src: `/mockups/${name}`, width: 1600, height: 1000, kind })
  })
}

writeFileSync(join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8')

const files = Object.keys(manifest).length
console.log(`Generated mockups for ${files} projects → public/mockups`)
console.log(`Total size: ${(bytes / 1024).toFixed(0)} KB (vector, cached immutably)`)
for (const [slug, m] of Object.entries(manifest)) {
  const parts = []
  if (m.desktop) parts.push(`desktop ${m.desktop.width}x${m.desktop.height}`)
  if (m.mobile) parts.push(`mobile ${m.mobile.width}x${m.mobile.height}`)
  if (m.shots) parts.push(`${m.shots.length} shots`)
  console.log(`  ${slug.padEnd(16)} ${parts.join(', ')}`)
}
