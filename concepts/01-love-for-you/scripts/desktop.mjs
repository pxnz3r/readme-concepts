// The game escapes onto a pink Windows-98-style desktop (MV R07/R08): the stack as desktop
// icons, then "PXNZ3R SAYS" error popups pile up, a red flash, and it starts over.
import { R, pxHeart, svg } from './lib.mjs'
import { PixelFont } from './font.mjs'

const FACE = '#c0c0c0', HI = '#ffffff', LO = '#808080', DK = '#0a0a0a'

function win(f, x, y, w, h, title, { red = false } = {}) {
  let b = R(x, y, w, h, DK) + R(x, y, w - 1, h - 1, HI) + R(x + 1, y + 1, w - 2, h - 2, LO) + R(x + 1, y + 1, w - 3, h - 3, FACE)
  b += `<rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="24" fill="url(#${red ? 'tbR' : 'tb'})"/>`
  b += f.text(title, { x: x + 10, y: y + 9, scale: 2, fill: '#fff' })
  // close box
  const cx = x + w - 26
  b += R(cx, y + 7, 18, 18, DK) + R(cx, y + 7, 17, 17, HI) + R(cx + 1, y + 8, 16, 16, FACE) + f.text('✕', { x: cx + 4, y: y + 10, scale: 2, fill: DK })
  return b
}

function btn(f, x, y, w, label) {
  return R(x, y, w, 30, DK) + R(x, y, w - 1, 29, HI) + R(x + 1, y + 1, w - 2, 28, LO) + R(x + 1, y + 1, w - 3, 27, FACE) +
    `<rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="20" fill="none" stroke="${DK}" stroke-dasharray="1 1"/>` +
    f.text(label, { x: x + w / 2, y: y + 8, scale: 2, fill: DK, anchor: 'middle' })
}

const warn = (x, y) => `<g transform="translate(${x} ${y}) scale(3)">` +
  R(5, 0, 2, 2, DK) + R(4, 2, 4, 2, DK) + R(3, 4, 6, 2, DK) + R(2, 6, 8, 2, DK) + R(1, 8, 10, 2, DK) + R(0, 10, 12, 2, DK) +
  R(5, 1, 2, 2, '#ffd23a') + R(4, 3, 4, 2, '#ffd23a') + R(3, 5, 6, 2, '#ffd23a') + R(2, 7, 8, 2, '#ffd23a') + R(1, 9, 10, 2, '#ffd23a') +
  R(5, 4, 2, 4, DK) + R(5, 9, 2, 1, DK) + `</g>`
const stop = (x, y) => `<g transform="translate(${x} ${y}) scale(3)">` + R(3, 0, 6, 12, '#d01818') + R(0, 3, 12, 6, '#d01818') + R(1, 1, 10, 10, '#d01818') +
  R(3, 3, 2, 2, '#fff') + R(7, 3, 2, 2, '#fff') + R(5, 5, 2, 2, '#fff') + R(3, 7, 2, 2, '#fff') + R(7, 7, 2, 2, '#fff') + `</g>`

// 16 x 16 desktop icons
const ICON = {
  folder: () => R(1, 3, 6, 2, '#c8a000') + R(1, 4, 14, 10, '#ffd84a') + R(1, 4, 14, 1, '#fff4b0') + R(1, 13, 14, 1, '#8a6a00'),
  doc: () => R(3, 1, 9, 14, '#fff') + R(3, 1, 9, 14, 'none', `stroke="${DK}" stroke-width=".6"`) + R(5, 4, 5, 1, '#3060c0') + R(5, 6, 5, 1, '#3060c0') + R(5, 8, 4, 1, '#3060c0') + R(5, 10, 5, 1, '#3060c0'),
  pc: () => R(2, 2, 12, 9, '#c0c0c0') + R(3, 3, 10, 7, '#1084d0') + R(5, 11, 6, 2, '#808080') + R(2, 13, 12, 2, '#c0c0c0'),
  heart: () => pxHeart(1, 3, '#ff2f86', '#fff') + pxHeart(8, 7, '#ff7cc0'),
  bin: () => R(4, 2, 8, 2, '#808080') + R(3, 4, 10, 11, '#c0c0c0') + R(5, 6, 1, 7, '#808080') + R(8, 6, 1, 7, '#808080') + R(11, 6, 1, 7, '#808080'),
}

export function desktop() {
  const f = new PixelFont()
  const W = 840, H = 460
  let b = `<rect width="${W}" height="${H}" fill="#e27fc6"/>`
  // faint pixel hearts in the wallpaper
  let hp = ''
  for (let j = 0; j < 9; j++) for (let i = 0; i < 16; i++) if ((i * 3 + j * 5) % 7 === 0) hp += pxHeart(i * 13 + (j % 2) * 6, j * 12, '#ea92d0')
  b += `<g transform="scale(4)" shape-rendering="crispEdges">${hp}</g>`
  const icons = [['pc', 'my pxnz3r'], ['folder', 'python'], ['folder', 'typescript'], ['folder', 'javascript'], ['doc', 'c++.txt'], ['doc', 'three.js'], ['heart', 'readme.exe'], ['bin', 'recycle bin']]
  icons.forEach(([ic, lab], i) => {
    const x = 26 + Math.floor(i / 5) * 112, y = 20 + (i % 5) * 76
    b += `<g transform="translate(${x + 24} ${y}) scale(3)" shape-rendering="crispEdges">${ICON[ic]()}</g>`
    const w = f.width(lab, 1)
    b += R(x + 48 - w / 2 - 3, y + 52, w + 6, 11, '#00000033') + f.text(lab, { x: x + 48, y: y + 54, scale: 1, fill: '#fff', anchor: 'middle' })
  })
  // taskbar
  b += R(0, H - 40, W, 40, FACE) + R(0, H - 40, W, 2, HI)
  b += R(6, H - 34, 96, 28, DK) + R(6, H - 34, 95, 27, HI) + R(7, H - 33, 94, 26, FACE)
  b += `<g transform="translate(14 ${H - 29}) scale(2)" shape-rendering="crispEdges">${pxHeart(0, 1, '#ff2f86')}</g>` + f.text('start', { x: 34, y: H - 27, scale: 2, fill: DK })
  b += R(116, H - 34, 210, 28, LO) + R(117, H - 33, 209, 27, '#d8d8d8') + f.text('readme.exe', { x: 126, y: H - 27, scale: 2, fill: DK })
  b += R(W - 110, H - 34, 104, 28, LO) + R(W - 109, H - 33, 103, 27, FACE) + f.text('11:59 pm', { x: W - 58, y: H - 27, scale: 2, fill: DK, anchor: 'middle' })

  // popups: each appears, they pile up, then a red flash wipes them and it starts again.
  const pops = [
    [300, 34, "you've been here a while.\nthat's basically a date.", 'warn'],
    [340, 92, "don't open another tab.", 'warn'],
    [250, 150, 'i can see your cursor.', 'warn'],
    [380, 208, 'is my code not enough?', 'warn'],
    [290, 262, 'too much love.\nstar to continue.', 'stop'],
  ]
  pops.forEach(([x, y, msg, icon], i) => {
    const w = 380, h = 150
    let p = win(f, x, y, w, h, i === 4 ? 'FATAL: PXNZ3R.EXE' : 'PXNZ3R SAYS', { red: i === 4 })
    p += icon === 'stop' ? stop(x + 18, y + 46) : warn(x + 18, y + 46)
    msg.split('\n').forEach((ln, j) => (p += f.text(ln, { x: x + 70, y: y + 48 + j * 20, scale: 2, fill: DK })))
    p += btn(f, x + w / 2 - 45, y + h - 44, 90, 'OK')
    b += `<g class="pop" style="animation-delay:${(i * 1.1).toFixed(1)}s">${p}</g>`
  })
  b += `<rect class="flash" width="${W}" height="${H}" fill="#ff2f6e"/>`
  const style = `
  .pop{opacity:0;animation:pop 9s steps(1) infinite}
  @keyframes pop{0%{opacity:0}9%{opacity:1}74%{opacity:1}75%,100%{opacity:0}}
  .pop:nth-of-type(n){animation-fill-mode:both}
  .flash{opacity:0;animation:flash 9s steps(1) infinite 0s}
  @keyframes flash{0%,79%{opacity:0}80%{opacity:.85}81%{opacity:0}82%{opacity:.6}83%,100%{opacity:0}}
  @media (prefers-reduced-motion:reduce){*{animation:none!important}.pop{opacity:1}}`
  const defs = `<linearGradient id="tb" x1="0" x2="1"><stop offset="0" stop-color="#000080"/><stop offset="1" stop-color="#1084d0"/></linearGradient><linearGradient id="tbR" x1="0" x2="1"><stop offset="0" stop-color="#800020"/><stop offset="1" stop-color="#ff2f6e"/></linearGradient>`
  return svg(W, H, `<defs>${defs}${f.defs()}</defs><g shape-rendering="crispEdges">${b}</g>`, { title: 'the game escapes onto the desktop: pxnz3r says do not leave', style })
}

// Where the "leave" choice lands.
export function cantLeave() {
  const f = new PixelFont()
  const W = 840, H = 230
  const w = 560, h = 190, x = (W - w) / 2, y = 20
  let b = win(f, x, y, w, h, 'pxnz3r.exe', { red: true })
  b += stop(x + 24, y + 54)
  b += f.text('leaving is not supported', { x: x + 84, y: y + 54, scale: 3, fill: DK })
  b += f.text('in this version of pxnz3r.', { x: x + 84, y: y + 82, scale: 3, fill: DK })
  b += `<g class="b1">${btn(f, x + w / 2 - 130, y + h - 50, 120, 'STAY')}</g>`
  b += `<g class="b2">${btn(f, x + w / 2 + 10, y + h - 50, 120, 'STAY')}</g>`
  const style = `.b2{animation:dodge 3.2s steps(1) infinite}@keyframes dodge{0%,70%{transform:none}71%{transform:translate(70px,-6px)}86%{transform:translate(-40px,4px)}100%{transform:none}}@media (prefers-reduced-motion:reduce){*{animation:none!important}}`
  const defs = `<linearGradient id="tbR" x1="0" x2="1"><stop offset="0" stop-color="#800020"/><stop offset="1" stop-color="#ff2f6e"/></linearGradient>`
  return svg(W, H, `<defs>${defs}${f.defs()}</defs><g shape-rendering="crispEdges">${b}</g>`, { title: 'error: leaving is not supported in this version of pxnz3r. buttons: stay, stay', style })
}

export function build() {
  return { 'desktop.svg': desktop(), 'cant-leave.svg': cantLeave() }
}
