// Concept 02: a kinetic-type helix that builds in, spins, leaves, then lands on the name.
// Plays once (no loop). Pure SVG + CSS, so it renders in a GitHub README.
// usage: node build.mjs [stats.json]   -> helix.svg
import { readFileSync, writeFileSync, existsSync } from 'node:fs'

const statsPath = process.argv[2] || new URL('../01-love-for-you/data/stats.json', import.meta.url)
const st = existsSync(statsPath) ? JSON.parse(readFileSync(statsPath, 'utf8')) : { repos: 84, stars: 14, contributions: 4611, followers: 10 }

const W = 840, H = 700
const FS = 25                       // ribbon type size
const R = 165                       // helix radius
const TURN = 185                    // vertical distance per turn
const p = TURN / (2 * Math.PI)      // height per radian
const L = Math.hypot(R, p)          // arc length per radian
const CX = W / 2
const SPIN_TURNS = 3              // how far it spins while on screen

// Arial widths (per 1000), narrowed; every glyph is forced to this width with textLength
const AW = { A: 667, B: 667, C: 722, D: 722, E: 667, F: 611, G: 778, H: 722, I: 278, J: 500, K: 667, L: 556, M: 833, N: 722, O: 778, P: 667, Q: 778, R: 722, S: 667, T: 611, U: 722, V: 667, W: 944, X: 667, Y: 667, Z: 611, ' ': 300, ',': 278, '.': 278, '✱': 760, '/': 278 }
const adv = (c) => ((AW[c.toUpperCase()] ?? (/[0-9]/.test(c) ? 556 : /[a-z]/.test(c) ? 520 : 600)) * 0.84 * FS) / 1000

// phrases: [text, highlight colour or null]
const BIO = 'lil bit of this lil bit of that, always building'
const PH = [
  [`${st.repos} REPOS`, '#e4e400'], ['ALWAYS SHIPPING', null], [`${st.contributions} COMMITS`, '#00d8c8'],
  ['WEBGL EARTH', '#1a1aff'], ['RAG PIPELINES', null], ['SHELL MENUS', '#ff7ad9'], [`${st.stars} STARS`, '#18c418'],
  ['PYTHON', null], ['TYPESCRIPT', '#e01010'], ['GLASS DESKTOPS', null], ['WATERCOLOR FLOWERS', '#00d8c8'],
  [BIO, null], ['PXNZ3R', '#e4e400'], ['BUILD', '#ff7ad9'], ['BREAK', null], ['REBUILD', '#1a1aff'],
]
// highlight only some words inside each phrase, like the reference
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
const glyphs = [] // {c, w, bg}
const pushWord = (word, bg) => { for (const c of word) glyphs.push({ c, w: adv(c), bg }) }
const TOTAL_U = (H + (SPIN_TURNS + 1.5) * TURN) / p      // enough helix to cover the screen for the whole spin
let s = 0, k = 0
while (s < TOTAL_U * L) {
  const [text, col] = PH[k++ % PH.length]
  const words = text.split(' ')
  words.forEach((wd, i) => {
    const bg = col && (words.length === 1 || rnd() < 0.55) ? col : (rnd() < 0.08 ? '#7a7a7a' : null)
    pushWord(wd, bg)
    if (i < words.length - 1) pushWord(' ', bg && rnd() < 0.5 ? bg : null)
  })
  pushWord(' ✱ ', null)
  s = glyphs.reduce((a, g) => a + g.w, 0)
}

// place every glyph on the helix: x = R sin u, y = p u; matrix maps glyph space onto the cylinder surface
const back = [], front = []
let arc = 0
const top = -(SPIN_TURNS + 1.2) * TURN
const f2 = (n) => +n.toFixed(3)
for (const g of glyphs) {
  const u = (arc + g.w / 2) / L
  arc += g.w
  const x = CX + R * Math.sin(u), y = top + p * u
  if (y < top - 20 || y > H + 30) continue
  const cu = Math.cos(u)
  const a = (R * cu) / L, b = p / L, c = (-p * cu) / L, d = R / L
  const isBack = cu < 0
  const depth = Math.abs(cu)
  const m = `matrix(${f2(a)} ${f2(b)} ${f2(c)} ${f2(d)} ${f2(x)} ${f2(y)})`
  let el = `<g transform="${m}">`
  if (g.bg) el += `<rect x="${f2(-g.w / 2 - 0.4)}" y="${f2(-FS * 0.52)}" width="${f2(g.w + 0.8)}" height="${f2(FS * 1.02)}" fill="${g.bg}"/>`
  if (g.c !== ' ') {
    const dark = g.bg && ['#e4e400', '#00d8c8', '#18c418', '#ff7ad9'].includes(g.bg)
    const fill = dark ? '#000' : '#fff'
    el += `<text y="${f2(FS * 0.36)}" text-anchor="middle" textLength="${f2(g.w * 0.9)}" lengthAdjust="spacingAndGlyphs" fill="${fill}">${g.c === '&' ? '&amp;' : g.c}</text>`
  }
  el += '</g>'
  ;(isBack ? back : front).push({ el, depth })
}

// name reveal: letters drop in on colour blocks, blocks peel away, two stay
const NAME = 'PXNZ3R', NF = 170, NW = NF * 0.6
const NCOL = ['#e4e400', '#1a1aff', '#ff7ad9', '#00d8c8', '#e01010', '#18c418']
const KEEP = { 2: true, 4: true }
const nx0 = CX - (NAME.length * NW) / 2
let name = ''
;[...NAME].forEach((ch, i) => {
  const x = nx0 + i * NW + NW / 2
  name += `<g class="nl" style="animation-delay:${(7.2 + i * 0.09).toFixed(2)}s"><rect class="${KEEP[i] ? 'nbk' : 'nb'}" style="animation-delay:${(8 + i * 0.07).toFixed(2)}s" x="${f2(x - NW / 2 + 2)}" y="${f2(H / 2 - NF * 0.5)}" width="${f2(NW - 4)}" height="${f2(NF * 0.98)}" fill="${NCOL[i]}"/>`
  name += `<text x="${f2(x)}" y="${f2(H / 2 + NF * 0.36)}" text-anchor="middle" textLength="${f2(NW * 0.86)}" lengthAdjust="spacingAndGlyphs" style="font-size:${NF}px;font-weight:700" fill="${KEEP[i] && i !== 4 ? '#000' : '#fff'}">${ch}</text></g>`
})
const tag = `<g class="tg"><text x="${CX}" y="${f2(H / 2 + NF * 0.36 + 58)}" text-anchor="middle" style="font-size:20px;font-weight:400" fill="#bdbdbd" letter-spacing="1">${BIO}</text></g>`

// little star tags floating around, like the reference
const tags = [[118, 92, '#ff7ad9'], [716, 140, '#18c418'], [150, 452, '#e4e400'], [690, 470, '#1a1aff'], [96, 300, '#00d8c8']]
  .map(([x, y, col], i) => `<g class="st" style="animation-delay:${(0.9 + i * 0.5).toFixed(1)}s"><g transform="translate(${x} ${y}) rotate(${(i * 37) % 50 - 25})"><rect x="-9" y="-9" width="18" height="18" fill="${col}"/><text y="6" text-anchor="middle" font-size="17" fill="#000">✱</text></g></g>`).join('')

const css = `
text{font-family:'Arial Narrow','Helvetica Neue',Arial,sans-serif;font-stretch:condensed;font-weight:600;font-size:${FS}px}
#bk{opacity:.5}
#spin{animation:spin 6.6s .5s cubic-bezier(.3,.1,.6,.95) both}
@keyframes spin{from{transform:translateY(0)}to{transform:translateY(${f2(SPIN_TURNS * TURN)}px)}}
#in{transform-box:fill-box;transform-origin:50% 0;animation:in 1.6s .5s cubic-bezier(.2,.7,.2,1) both}
@keyframes in{from{transform:scaleY(0)}to{transform:scaleY(1)}}
#out{transform-box:fill-box;transform-origin:50% 0;animation:out 1.5s 5.6s cubic-bezier(.6,0,.8,.4) both}
@keyframes out{from{transform:scaleY(0)}to{transform:scaleY(1)}}
.st{opacity:0;animation:st 5.6s both}
@keyframes st{0%,8%{opacity:0}14%,80%{opacity:1}92%,100%{opacity:0}}
.nl{opacity:0;animation:nl .35s steps(3) both}
@keyframes nl{from{opacity:0;transform:translateY(-14px)}to{opacity:1;transform:none}}
.nb{animation:nb .4s steps(4) both}
@keyframes nb{from{opacity:1}to{opacity:0}}
.tg{opacity:0;animation:tg .8s 8.8s both}
@keyframes tg{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion:reduce){#spin,#in,#out,.st,.nl,.nb,.tg{animation:none}#helix{display:none}.nl,.tg{opacity:1}.nb{opacity:0}}
`

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="PXNZ3R: a spinning helix of words about what pxnz3r builds, then the name.">
<title>PXNZ3R</title>
<style>${css}</style>
<defs><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect id="in" x="0" y="0" width="${W}" height="${H}" fill="#fff"/><rect id="out" x="0" y="0" width="${W}" height="${H}" fill="#000"/></mask></defs>
<rect width="${W}" height="${H}" fill="#000"/>
<g id="helix" mask="url(#m)"><g id="spin"><g id="bk">${back.map((g) => g.el).join('')}</g><g id="fr">${front.map((g) => g.el).join('')}</g></g></g>
${tags}
${name}
${tag}
</svg>`
const out = new URL('./helix.svg', import.meta.url)
writeFileSync(out, svg)
console.log(`helix.svg ${(svg.length / 1024).toFixed(1)} KB, ${back.length + front.length} glyphs`)
