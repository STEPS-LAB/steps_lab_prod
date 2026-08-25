/**
 * Validates every text/background token pair against WCAG 2.1 AA.
 * Run: npm run contrast
 *
 * The values are parsed straight out of src/app/globals.css, so this cannot drift
 * from the real design tokens.
 *
 * v1 failed 29 contrast checks on a single case page because it dimmed text with
 * `opacity: 0.6` instead of using a proper secondary colour. This script exists so
 * that can never silently happen again — wire it into CI next to the build.
 */

import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const css = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'app', 'globals.css'),
  'utf8'
)

/** Pulls the `--token: r g b;` declarations out of one selector block. */
function scope(selector) {
  const start = css.indexOf(selector)
  if (start === -1) throw new Error(`Selector not found in globals.css: ${selector}`)
  const open = css.indexOf('{', start)
  const close = css.indexOf('}', open)
  const body = css.slice(open + 1, close)

  const tokens = {}
  for (const match of body.matchAll(/--([a-z-]+):\s*(\d{1,3})\s+(\d{1,3})\s+(\d{1,3})\s*;/g)) {
    tokens[match[1]] = [Number(match[2]), Number(match[3]), Number(match[4])]
  }
  return tokens
}

const DARK = scope("[data-surface='dark']")
const LIGHT = scope("[data-surface='light']")

const srgb = (v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)

function luminance([r, g, b]) {
  return 0.2126 * srgb(r / 255) + 0.7152 * srgb(g / 255) + 0.0722 * srgb(b / 255)
}

function ratio(a, b) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}

function pairsFor(tokens, name) {
  const backgrounds = ['surface', 'surface-sunken', 'surface-raised', 'surface-overlay']
  const foregrounds = [
    ['content', 4.5],
    ['content-secondary', 4.5],
    ['content-tertiary', 4.5],
    ['accent-text', 4.5],
  ]

  const out = []
  for (const bg of backgrounds) {
    if (!tokens[bg]) continue
    for (const [fg, min] of foregrounds) {
      if (!tokens[fg]) continue
      out.push([tokens[fg], tokens[bg], min, `${name}: ${fg} on ${bg}`])
    }
  }

  if (tokens['content-on-accent'] && tokens.accent) {
    out.push([tokens['content-on-accent'], tokens.accent, 4.5, `${name}: on-accent on accent (button)`])
  }
  if (tokens['content-on-accent'] && tokens['accent-hover']) {
    out.push([
      tokens['content-on-accent'],
      tokens['accent-hover'],
      4.5,
      `${name}: on-accent on accent-hover`,
    ])
  }
  // Non-text indicators only need 3:1.
  for (const signal of ['signal-live', 'signal-warn']) {
    if (tokens[signal]) out.push([tokens[signal], tokens.surface, 3, `${name}: ${signal} on surface (non-text)`])
  }

  return out
}

const rows = [...pairsFor(DARK, 'dark'), ...pairsFor(LIGHT, 'light')].map(
  ([fg, bg, min, label]) => {
    const value = ratio(fg, bg)
    return { label, value, min, pass: value >= min }
  }
)

const width = Math.max(...rows.map((r) => r.label.length))
let failed = 0

for (const row of rows) {
  if (!row.pass) failed += 1
  console.log(
    `${row.pass ? '✓' : '✗'} ${row.label.padEnd(width)}  ${row.value.toFixed(2).padStart(6)} : 1   (min ${row.min})`
  )
}

console.log(`\n${rows.length - failed}/${rows.length} pairs pass WCAG AA.`)

if (failed > 0) {
  console.error(`\n${failed} contrast failure(s). Adjust the tokens in src/app/globals.css and re-run.`)
  process.exit(1)
}
