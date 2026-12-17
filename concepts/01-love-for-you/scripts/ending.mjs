// Ending: the pink "thanks for playing" screen melts down in columns (MV R09 pixel melt),
// revealing CONTINUE? and a countdown underneath. Clicking it goes back to the top.
import { R, pxHeart, rng, svg } from './lib.mjs'
import { PixelFont } from './font.mjs'

export function ending() {
  const f = new PixelFont()
  const W = 840, H = 300, C = 12, cycle = 12
  const r = rng(5)
  // the screen that melts
  let ttl = `<rect width="${W}" height="${H}" fill="url(#eg)"/>`
  let hp = ''
  for (let j = 0; j < 7; j++) for (let i = 0; i < 20; i++) if ((i + j) % 2 === 0) hp += pxHeart(i * 11 + 2, j * 11 + 2, '#ffd0e6')
  ttl += `<g transform="scale(4)" shape-rendering="crispEdges">${hp}</g>`
  ttl += f.text('THANKS FOR PLAYING', { x: W / 2 + 4, y: 104, scale: 5, fill: '#c21f74', anchor: 'middle' })
  ttl += f.text('THANKS FOR PLAYING', { x: W / 2, y: 100, scale: 5, fill: '#fff', anchor: 'middle' })
  ttl += f.text('♡ pxnz3r loves you ♡', { x: W / 2, y: 160, scale: 3, fill: '#5a0f3a', anchor: 'middle' })

  // under it: CONTINUE? + countdown 9..0
  let under = `<rect width="${W}" height="${H}" fill="#0a0206"/>`
  under += f.text('CONTINUE?', { x: W / 2, y: 90, scale: 6, fill: '#ff4fa3', anchor: 'middle' })
  for (let d = 9; d >= 0; d--) under += `<g class="dg" style="animation-delay:${(6 + (9 - d) * 0.55).toFixed(2)}s">${f.text(String(d), { x: W / 2, y: 160, scale: 8, fill: '#fff', anchor: 'middle' })}</g>`
  under += f.text('click to continue', { x: W / 2, y: 250, scale: 2, fill: '#7a1450', anchor: 'middle', cls: 'blink' })

  // Doom-style melt: each column slides down with its own start offset.
  let cols = '', clips = ''
  let off = 0
  for (let i = 0; i < W / C; i++) {
    off = Math.max(0, Math.min(0.9, off + (r() - 0.5) * 0.35))
    clips += `<clipPath id="k${i}"><rect x="${i * C}" width="${C}" height="${H}"/></clipPath>`
    cols += `<g clip-path="url(#k${i})"><g class="mc" style="animation-delay:${off.toFixed(2)}s"><use href="#ttl"/></g></g>`
  }
  const style = `
  .mc{animation:melt ${cycle}s cubic-bezier(.5,0,1,1) infinite}
  @keyframes melt{0%,22%{transform:translateY(0)}48%,96%{transform:translateY(${H + 20}px)}97%,100%{transform:translateY(0)}}
  .dg{opacity:0;animation:dg ${cycle}s steps(1) infinite both}
  @keyframes dg{0%{opacity:0}.1%{opacity:1}4.5%,100%{opacity:0}}
  .blink{animation:bl 1s steps(1) infinite}@keyframes bl{50%{opacity:0}}
  @media (prefers-reduced-motion:reduce){*{animation:none!important}.mc{transform:none}}`
  const defs = `<linearGradient id="eg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6f3"/><stop offset="1" stop-color="#ff9fd0"/></linearGradient>${clips}<g id="ttl">${ttl}</g>`
  return svg(W, H, `<defs>${defs}${f.defs()}</defs><g shape-rendering="crispEdges">${under}${cols}</g>`, { title: 'thanks for playing. continue?', style })
}

export function build() { return { 'ending.svg': ending() } }
