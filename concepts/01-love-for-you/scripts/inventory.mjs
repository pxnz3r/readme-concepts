// Projects as game items: icon slot, rarity from real stars, flavor text from the repo description.
import { R, pxCircle, bevel, svg } from './lib.mjs'
import { PixelFont } from './font.mjs'

const PLUM = '#5a0f3a', DEEP = '#2a0619', PINK = '#ff4fa3'

// 12 x 12 icons drawn with rects.
const ICONS = {
  menu: () => R(1, 1, 10, 10, '#241d22') + R(2, 2, 8, 8, '#f6f0f4') + R(3, 3, 4, 1, PLUM) + R(2, 5, 8, 2, PINK) + R(3, 5, 5, 1, '#fff') + R(3, 8, 3, 1, PLUM) + R(8, 7, 1, 4, '#fff') + R(9, 8, 1, 2, '#fff') + R(7, 7, 1, 4, '#241d22'),
  glass: () => R(1, 1, 10, 10, '#5ac8e8') + R(2, 2, 8, 8, '#bdf0ff') + R(3, 6, 1, 1, '#fff') + R(4, 5, 1, 1, '#fff') + R(5, 4, 1, 1, '#fff') + R(6, 3, 1, 1, '#fff') + R(5, 8, 1, 1, '#fff') + R(7, 6, 1, 1, '#fff') + R(8, 5, 1, 1, '#fff') + R(2, 2, 8, 1, '#e8fbff'),
  flower: () => R(6, 6, 1, 6, '#3fa34d') + R(7, 8, 2, 1, '#3fa34d') + R(4, 9, 2, 1, '#3fa34d') + pxCircle(4, 4, 2, PINK) + pxCircle(8, 4, 2, PINK) + pxCircle(6, 2, 2, PINK) + pxCircle(6, 6, 2, PINK) + R(5, 3, 2, 2, '#ffd23a'),
  globe: () => pxCircle(6, 6, 5, '#2b6fd6') + R(3, 3, 3, 2, '#3fbf6a') + R(2, 5, 3, 2, '#3fbf6a') + R(7, 6, 3, 3, '#3fbf6a') + R(6, 2, 2, 1, '#3fbf6a') + R(3, 2, 2, 1, '#9fd8ff'),
  mushroom: () => R(2, 3, 8, 3, '#e8205f') + R(3, 2, 6, 1, '#e8205f') + R(1, 5, 10, 1, '#e8205f') + R(4, 3, 1, 1, '#fff') + R(7, 4, 2, 1, '#fff') + R(4, 6, 4, 5, '#f2e6d0') + R(4, 10, 4, 1, '#c9b48e') + R(1, 11, 3, 1, '#c9b48e') + R(8, 11, 3, 1, '#c9b48e'),
  book: () => R(2, 1, 8, 10, '#7a2a10') + R(3, 2, 7, 8, '#fff4e0') + R(4, 4, 5, 1, '#c9b48e') + R(4, 6, 5, 1, '#c9b48e') + R(4, 8, 3, 1, '#c9b48e') + R(8, 0, 2, 5, PINK) + R(8, 5, 1, 1, PINK),
  bookmark: () => R(3, 1, 6, 10, '#14141a') + R(3, 11, 2, 1, '#14141a') + R(7, 11, 2, 1, '#14141a') + R(4, 3, 1, 1, '#fff') + R(7, 3, 1, 1, '#fff') + R(5, 4, 2, 2, '#fff') + R(4, 6, 1, 1, '#fff') + R(7, 6, 1, 1, '#fff'),
  lens: () => pxCircle(5, 5, 4, '#241d22') + pxCircle(5, 5, 3, '#bdf0ff') + R(3, 3, 1, 2, '#fff') + R(8, 8, 2, 2, '#241d22') + R(9, 9, 2, 2, PINK) + R(10, 10, 2, 2, PINK),
}

export const ITEMS = [
  { repo: 'Nilesoft-Shell-GUI', name: 'nilesoft-shell-gui', icon: 'menu', text: 'rewires your right-click menu. no hand-editing configs.' },
  { repo: 'Frosted-Glass', name: 'frosted-glass', icon: 'glass', text: 'a glassmorphism desktop suite for rainmeter.' },
  { repo: 'rag-pipeline', name: 'rag-pipeline', icon: 'book', text: 'local rag that cites the exact source span.' },
  { repo: 'x-mcp', name: 'x-mcp', icon: 'bookmark', text: 'your x bookmarks, offline, foldered, searchable.' },
  { repo: '3d-globe', name: '3d-globe', icon: 'globe', text: 'webgl earth with real-time sun shadows.' },
  { repo: 'flowerr-project', name: 'flowerr', icon: 'flower', text: 'grows watercolor flowers, procedurally.' },
  { repo: 'oryzae-writing-environment', name: 'oryzae', icon: 'mushroom', text: 'essays that grow mycelium between words.' },
  { repo: 'git-search-dorker', name: 'git-search-dorker', icon: 'lens', text: 'plain english in, github search query out.' },
]

function rarity(s) {
  if (s >= 5) return ['LEGENDARY', '#ffcf4a']
  if (s >= 3) return ['EPIC', '#c58bff']
  if (s >= 1) return ['RARE', '#6fd0ff']
  return ['UNDISCOVERED', '#ff8fc8']
}

function wrap(str, n) {
  const out = []; let line = ''
  for (const w of str.split(' ')) { if ((line + ' ' + w).trim().length > n) { out.push(line); line = w } else line = (line + ' ' + w).trim() }
  return [...out, line]
}

export function card(item, info) {
  const f = new PixelFont()
  const W = 412, H = 148
  const [rar, rc] = rarity(info.s)
  let b = `<g transform="scale(4)" shape-rendering="crispEdges">${bevel(0, 0, W / 4, H / 4, { edge: PLUM, lo: '#14030c', hi: '#7a1450', face: DEEP })}</g>`
  // icon slot with rarity glow
  b += `<g shape-rendering="crispEdges">${R(14, 14, 120, 120, PLUM)}${R(18, 18, 112, 112, '#14030c')}${R(18, 18, 112, 3, rc, 'opacity=".7"')}</g>`
  b += `<rect x="18" y="18" width="112" height="112" fill="url(#rg)"/>`
  b += `<g class="float"><g transform="translate(26 26) scale(8)" shape-rendering="crispEdges">${ICONS[item.icon]()}</g></g>`
  // text
  b += f.text(item.name, { x: 148, y: 20, scale: 2, fill: '#fff' })
  b += f.text(`${rar}  ${info.l.toLowerCase() || 'misc'}`, { x: 148, y: 44, scale: 1, fill: rc })
  wrap(item.text, 21).slice(0, 3).forEach((ln, i) => (b += f.text(ln, { x: 148, y: 62 + i * 18, scale: 2, fill: '#ffc2df' })))
  b += f.text(`★ ${info.s}`, { x: W - 18, y: H - 22, scale: 1, fill: rc, anchor: 'end' })
  const defs = `<radialGradient id="rg" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="${rc}" stop-opacity=".35"/><stop offset="1" stop-color="${rc}" stop-opacity="0"/></radialGradient>`
  const style = `.float{animation:fl 2.8s steps(2) infinite alternate}@keyframes fl{to{transform:translateY(-4px)}}@media (prefers-reduced-motion:reduce){*{animation:none!important}}`
  return svg(W, H, `<defs>${defs}${f.defs()}</defs>${b}`, { title: `${item.name}: ${item.text}`, style })
}

export function build(st) {
  const out = {}
  const info = st.repoInfo || {}
  ITEMS.forEach((it, i) => (out[`item-${i + 1}.svg`] = card(it, info[it.repo] || { s: 0, l: '' })))
  return out
}
