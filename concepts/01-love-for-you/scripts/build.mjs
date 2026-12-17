// Builds every README asset into assets/. Data comes from data/stats.json
// (written by fetch-stats.mjs in the daily Action); falls back to defaults.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { hero } from './hero.mjs'

const root = new URL('..', import.meta.url)
const statsPath = new URL('data/stats.json', root)
const stats = existsSync(statsPath) ? JSON.parse(readFileSync(statsPath, 'utf8')) : {}

const out = new URL('assets/', root)
mkdirSync(out, { recursive: true })
const write = (name, s) => { writeFileSync(new URL(name, out), s); console.log(name, (s.length / 1024).toFixed(1) + ' KB') }

write('hero.svg', hero({ login: 'pxnz3r', version: stats.version || 'v1.0' }))

const only = process.argv[2]
if (!only || only !== 'hero') {
  const mods = ['dialogue', 'hud', 'inventory', 'desktop', 'ending']
  for (const m of mods) {
    const p = new URL(`./${m}.mjs`, import.meta.url)
    if (!existsSync(p)) continue
    const mod = await import(p)
    for (const [name, s] of Object.entries(mod.build(stats))) write(name, s)
  }
}
