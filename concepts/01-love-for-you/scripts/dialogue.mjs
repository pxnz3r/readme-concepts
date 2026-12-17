// Visual-novel dialogue boxes spoken by README.EXE (a little CRT with a bow), the choice
// buttons under them, and the love-bar HUD. Mood walks the MV's arc: sweet -> clingy -> broken.
import { R, pxHeart, bevel, svg } from './lib.mjs'
import { PixelFont } from './font.mjs'

const PINK = '#ff4fa3', PLUM = '#5a0f3a', DEEP = '#2a0619', BLUSH = '#ffb3db'

// 32 x 32 portrait. Body letters: o outline, b beige, h highlight, s shade, k bezel, w bow, x bow dark
const BODY = [
  '..........xx.......xx...........',
  '.........xwwx.....xwwx..........',
  '.........xwwwx...xwwwx..........',
  '.........xwwwwxxxwwwwx..........',
  '..........xwwwwxwwwwx...........',
  '...........xxxxxxxxx............',
  '....oooooooooooooooooooooooo....',
  '...obbbbbbbbbbbbbbbbbbbbbbbbbo..',
  '...obhhhhhhhhhhhhhhhhhhhhhhhbo..',
  '...obhkkkkkkkkkkkkkkkkkkkkkkbo..',
  '...obhk....................kso..',
  '...obhk....................kso..',
  '...obhk....................kso..',
  '...obhk....................kso..',
  '...obhk....................kso..',
  '...obhk....................kso..',
  '...obhk....................kso..',
  '...obhk....................kso..',
  '...obhk....................kso..',
  '...obhk....................kso..',
  '...obhk....................kso..',
  '...obhk....................kso..',
  '...obhkkkkkkkkkkkkkkkkkkkkkkso..',
  '...obbbbbbbbbbbbbbbbbbbbbbbbso..',
  '...obbsssbbbbbbbbbbbbbbbbpbbso..',
  '...osssssssssssssssssssssssso...',
  '....oooooooooooooooooooooooo....',
  '...........osssssssso...........',
  '.........oobbbbbbbbbboo.........',
  '........obbbbbbbbbbbbbbo........',
  '........oooooooooooooooo........',
  '................................',
]
const PAL = { o: '#3b2a2a', b: '#d8cfc0', h: '#f1ebdf', s: '#a89c88', k: '#241d22', w: PINK, x: '#a3125e', p: PINK }

// faces drawn inside the screen (x 7..26, y 10..21)
const FACES = {
  happy: { bg: '#ffd6ea', px: [[10, 14, 2, 1], [9, 15, 1, 1], [12, 15, 1, 1], [20, 14, 2, 1], [19, 15, 1, 1], [22, 15, 1, 1], [15, 18, 1, 1], [16, 19, 2, 1], [18, 18, 1, 1]], blush: [[8, 17], [22, 17]] },
  shy: { bg: '#ffd6ea', px: [[11, 14, 1, 2], [21, 14, 1, 2], [15, 19, 3, 1]], blush: [[8, 17], [9, 17], [22, 17], [23, 17]] },
  clingy: { bg: '#ffc2df', heartEyes: [[8, 13], [18, 13]], px: [[14, 18, 5, 1], [13, 17, 1, 1], [19, 17, 1, 1]], blush: [[8, 18], [23, 18]] },
  broken: { bg: '#2a0619', red: true, px: [[9, 13, 1, 1], [11, 13, 1, 1], [10, 14, 1, 1], [9, 15, 1, 1], [11, 15, 1, 1], [20, 13, 1, 1], [22, 13, 1, 1], [21, 14, 1, 1], [20, 15, 1, 1], [22, 15, 1, 1], [13, 18, 7, 1], [13, 19, 1, 1], [16, 19, 1, 1], [19, 19, 1, 1]] },
}

export function portrait(mood, x, y, sc) {
  let g = ''
  BODY.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) {
      const c = PAL[row[i]]
      if (c) g += R(i, j, 1, 1, c)
    }
  })
  const F = FACES[mood]
  g += R(7, 10, 20, 12, F.bg)
  const ink = F.red ? '#ff3b6b' : PLUM
  let face = ''
  F.px.forEach(([a, b, w, h]) => (face += R(a, b, w, h, ink)))
  ;(F.heartEyes || []).forEach(([a, b]) => (face += pxHeart(a, b, '#ff2f86')))
  ;(F.blush || []).forEach(([a, b]) => (face += R(a, b, 2, 1, '#ff7cc0')))
  // scanlines on the face screen
  let scan = ''
  for (let j = 10; j < 22; j += 2) scan += R(7, j, 20, 0.35, '#000', 'opacity=".12"')
  const blink = mood === 'broken' ? '' : `<g class="blink">${R(7, 13, 20, 3, F.bg)}${R(9, 15, 4, 1, ink)}${R(19, 15, 4, 1, ink)}</g>`
  return `<g transform="translate(${x} ${y}) scale(${sc})" shape-rendering="crispEdges"><g class="${mood === 'broken' ? 'shake' : 'idle'}">${g}<g class="face">${face}</g>${blink}${scan}</g></g>`
}

// Wraps text into lines of at most n chars.
function wrap(str, n) {
  const out = []
  for (const para of str.split('\n')) {
    let line = ''
    for (const w of para.split(' ')) {
      if ((line + ' ' + w).trim().length > n) { out.push(line); line = w } else line = (line + ' ' + w).trim()
    }
    out.push(line)
  }
  return out
}

export function dialogue({ mood = 'happy', name = 'README.EXE', text, cycle = 16, glitch = 0 }) {
  const f = new PixelFont()
  const W = 840, H = 236
  const lines = wrap(text, 31)
  let body = ''
  const broken = mood === 'broken'
  const boxBg = broken ? '#14030c' : DEEP
  const edge = broken ? '#ff3b6b' : PINK

  // portrait frame
  body += `<g shape-rendering="crispEdges">` + R(12, 28, 184, 196, PLUM) + R(16, 32, 176, 188, broken ? '#1d0410' : '#ffe3f1') + R(20, 36, 168, 180, broken ? '#2a0619' : '#ffc2df') + `</g>`
  // heart wallpaper behind portrait
  let hp = ''
  for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) if ((i + j) % 2 === 0) hp += pxHeart(12 + i * 14, 20 + j * 14, broken ? '#3a0a20' : '#ffb3db')
  body += `<g transform="scale(2)" opacity=".6" shape-rendering="crispEdges"><clipPath id="pf"><rect x="10" y="18" width="84" height="90"/></clipPath><g clip-path="url(#pf)">${hp}</g></g>`
  body += portrait(mood, 24, 44, 5)

  // text box
  body += `<g shape-rendering="crispEdges">` +
    R(208, 40, 620, 184, PLUM) + R(212, 44, 612, 176, edge) + R(216, 48, 604, 168, boxBg) + R(220, 52, 596, 160, boxBg) +
    `<rect x="222" y="54" width="592" height="156" fill="none" stroke="${edge}" stroke-opacity=".35" stroke-width="2" stroke-dasharray="2 4"/>` + `</g>`
  // name tab
  const nw = f.width(name, 2) + 36
  body += `<g shape-rendering="crispEdges">${R(228, 16, nw, 34, PLUM)}${R(232, 20, nw - 8, 26, edge)}${R(232, 20, nw - 8, 3, '#ffb3db')}</g>`
  body += f.text(name, { x: 246, y: 26, scale: 2, fill: '#fff' })

  // typed text: each glyph appears in order, the line holds, then the cycle restarts.
  let n = 0
  const per = 0.045
  const total = [...lines.join('')].length * per
  const hold = Math.max(4, cycle - total - 1)
  const pct = (t) => ((t / cycle) * 100).toFixed(2)
  const top = 132 - (lines.length * 32) / 2
  lines.forEach((ln, li) => {
    const t = f.text(ln, {
      x: 244, y: top + li * 32, scale: 3, fill: broken ? '#ff7a9a' : '#ffe3f1',
      each: () => `class="ch" style="animation-delay:${(n++ * per).toFixed(3)}s"`,
    })
    body += broken && li === lines.length - 1 ? `<g class="jit">${t}</g>` : t
  })
  // next-page arrow
  body += `<g class="nxt">${f.text('▸', { x: 796, y: 190, scale: 2, fill: edge })}</g>`

  // glitch slices over the whole image
  let gl = ''
  if (glitch) {
    gl = `<clipPath id="gb1"><rect y="70" width="${W}" height="18"/></clipPath><clipPath id="gb2"><rect y="140" width="${W}" height="10"/></clipPath>` +
      `<use href="#all" class="gs gs1" clip-path="url(#gb1)"/><use href="#all" class="gs gs2" clip-path="url(#gb2)"/>`
  }
  const style = `
  .ch{opacity:0;animation:type ${cycle}s steps(1) infinite both}
  @keyframes type{0%{opacity:0}.1%{opacity:1}${pct(cycle - 0.6)}%{opacity:1}${pct(cycle - 0.5)}%,100%{opacity:0}}
  .nxt{animation:bob .6s steps(2) infinite alternate}
  @keyframes bob{to{transform:translateY(4px)}}
  .blink{opacity:0;animation:blink 4.3s steps(1) infinite}
  @keyframes blink{0%,95%{opacity:0}96%,98%{opacity:1}99%{opacity:0}}
  .idle{animation:idle 2.2s steps(2) infinite alternate}
  @keyframes idle{to{transform:translateY(-1px)}}
  .shake{animation:shake .35s steps(3) infinite}
  @keyframes shake{33%{transform:translate(-1px,0)}66%{transform:translate(1px,-1px)}}
  .jit{animation:jit 1.7s steps(1) infinite}
  @keyframes jit{0%,80%{transform:none}82%{transform:translate(4px,0)}86%{transform:translate(-6px,2px)}90%{transform:none}}
  .gs{opacity:0}.gs1{animation:gs 5.3s steps(1) infinite}.gs2{animation:gs 7.1s steps(1) infinite -2s}
  @keyframes gs{0%,93%{opacity:0;transform:none}93.5%{opacity:1;transform:translateX(-18px)}95%{opacity:1;transform:translateX(12px)}96%{opacity:0}}
  @media (prefers-reduced-motion:reduce){*{animation:none!important}.ch{opacity:1}.gs{opacity:0}}`
  return svg(W, H, `<defs>${f.defs()}</defs><g id="all">${body}</g>${gl}`, { title: `${name}: ${text.replace(/\n/g, ' ')}`, style })
}

// One dialogue choice: a wide bevelled bar with a caret.
export function choice(label, { hot = false, danger = false } = {}) {
  const f = new PixelFont()
  const W = 620, H = 56
  const face = danger ? '#2a0619' : hot ? PINK : '#ffe3f1'
  const ink = danger ? '#ff7a9a' : hot ? '#fff' : PLUM
  let b = `<g transform="scale(4)" shape-rendering="crispEdges">${bevel(0, 0, W / 4, H / 4, { edge: PLUM, lo: danger ? '#14030c' : hot ? '#c21f74' : '#ffb3db', hi: danger ? '#5a0f3a' : hot ? '#ff9fd0' : '#fff', face })}</g>`
  b += `<g class="car">${f.text('▸', { x: 22, y: 18, scale: 3, fill: ink })}</g>`
  b += f.text(label, { x: 58, y: 18, scale: 3, fill: ink })
  const style = `.car{animation:n .5s steps(2) infinite alternate}@keyframes n{to{transform:translateX(5px)}}@media (prefers-reduced-motion:reduce){*{animation:none!important}}`
  return svg(W, H, `<defs>${f.defs()}</defs>${b}`, { title: label, style })
}

// Love-bar HUD (MV: heart + bar + coin). Numbers are live.
export function hud(st) {
  const f = new PixelFont()
  const W = 840, H = 120
  let b = ''
  b += `<g shape-rendering="crispEdges">${R(0, 8, W, 104, PLUM)}${R(4, 12, W - 8, 96, DEEP)}</g>`
  // heart + bar
  b += `<g transform="translate(24 42) scale(6)" shape-rendering="crispEdges" class="beat">${pxHeart(0, 0, PINK, '#fff')}</g>`
  const lvl = Math.floor(st.contributions / 100)
  const fill = Math.min(1, st.contributions / 5000)
  const bx = 84, by = 34, bw = 356, bh = 30
  b += `<g shape-rendering="crispEdges">${R(bx, by, bw, bh, PLUM)}${R(bx + 4, by + 4, bw - 8, bh - 8, '#14030c')}</g>`
  const segs = Math.floor((bw - 12) / 16)
  for (let i = 0; i < segs; i++) {
    const on = i / segs < Math.max(0.12, fill)
    b += R(bx + 8 + i * 16, by + 8, 12, bh - 16, on ? PINK : '#3a0a24', on ? `class="seg" style="animation-delay:${(i * 0.05).toFixed(2)}s" shape-rendering="crispEdges"` : 'shape-rendering="crispEdges"')
  }
  b += f.text('AFFECTION', { x: bx, y: 74, scale: 2, fill: BLUSH })
  b += f.text(`LV ${lvl}`, { x: bx + bw, y: 74, scale: 2, fill: '#fff', anchor: 'end' })
  // counters
  const items = [
    ['★', `${st.stars}`, 'stars'],
    ['♡', `${st.followers}`, 'followers'],
    ['#', `${st.repos}`, 'repos'],
    ['+', `${st.contributions}`, 'commits/yr'],
  ]
  items.forEach(([ic, v, lab], i) => {
    const x = 474 + (i % 2) * 180, y = 30 + Math.floor(i / 2) * 40
    b += f.text(ic, { x, y, scale: 3, fill: PINK })
    b += f.text(v, { x: x + 26, y, scale: 3, fill: '#fff' })
    b += f.text(lab, { x: x + 26 + f.width(v, 3) + 8, y: y + 8, scale: 1, fill: BLUSH })
  })
  const style = `.beat{animation:beat 1.2s steps(1) infinite;transform-box:fill-box;transform-origin:center}
  @keyframes beat{0%{transform:translate(24px,42px) scale(6)}12%{transform:translate(20px,38px) scale(7)}24%{transform:translate(24px,42px) scale(6)}}
  .seg{animation:pulse 2.4s ease-in-out infinite}@keyframes pulse{0%,100%{fill:${PINK}}50%{fill:#ff8fc8}}
  @media (prefers-reduced-motion:reduce){*{animation:none!important}}`
  return svg(W, H, `<defs>${f.defs()}</defs>${b}`, { title: `affection level ${lvl}: ${st.stars} stars, ${st.followers} followers, ${st.repos} repos, ${st.contributions} contributions this year`, style })
}

export const DIALOGUE = {
  'talk-1.svg': { mood: 'happy', text: "oh! you actually came...\nnobody visits pxnz3r's page.\nstay a while?\ni made you something ♡" },
  'talk-2.svg': { mood: 'shy', text: "these are pxnz3r's things.\nyou can look. just look.\ndon't touch the ones\nyou don't like." },
  'talk-3.svg': { mood: 'clingy', text: "you looked at all of them.\nthat means you like us.\nright?\nright? say right." },
  'talk-4.svg': { mood: 'broken', text: "why are you still scrolling.\nthere's nothing down there.\nthere's nothing down there\nbut me.", glitch: 1 },
}

export function build(st) {
  const out = {}
  for (const [file, d] of Object.entries(DIALOGUE)) out[file] = dialogue(d)
  out['choice-look.svg'] = choice("show me what pxnz3r builds", { hot: true })
  out['choice-star.svg'] = choice('give pxnz3r a star')
  out['choice-leave.svg'] = choice('leave', { danger: true })
  out['hud.svg'] = hud(st)
  return out
}
