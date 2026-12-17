// Hero: a dark brick room at golden hour, a beige CRT running the README's title screen.
import { R, rng, pxCircle, pxHeart, bevel, svg } from './lib.mjs'
import { PixelFont } from './font.mjs'

const W = 840, H = 480, S = 4 // grid of 210 x 120

export function hero({ login = 'pxnz3r', tagline = 'dating sim edition', version = 'v1.0' } = {}) {
  const f = new PixelFont()
  const r = rng(11)
  let g = '' // grid-unit art (scaled by S)

  // ---------- wall ----------
  const shade = ['#2a131b', '#241119', '#30171f', '#211018', '#2d1520']
  const lit = ['#e08e4e', '#d27f3f', '#e99b58', '#c87a3c', '#dd8848']
  // Bricks 9 x 3 with 1 px mortar, running bond, 4 rows per tile so repeats are hard to spot.
  const brickTile = (faces, mortar, hi, lo) => {
    let t = R(0, 0, 60, 16, mortar)
    for (let row = 0; row < 4; row++) {
      const off = row % 2 ? -5 : 0
      for (let i = 0; i < 8; i++) {
        const x = off + i * 10
        const c = faces[Math.floor(r() * faces.length)]
        const x0 = Math.max(0, x), x1 = Math.min(60, x + 9)
        if (x1 <= x0) continue
        t += R(x0, row * 4, x1 - x0, 3, c)
        t += R(x0, row * 4, x1 - x0, 1, hi)
        t += R(x0, row * 4 + 2, x1 - x0, 1, lo)
      }
    }
    return t
  }
  const defs =
    `<pattern id="bk" width="60" height="16" patternUnits="userSpaceOnUse">${brickTile(shade, '#12080d', '#361b25', '#1f0e16')}</pattern>` +
    `<pattern id="bkl" width="60" height="16" patternUnits="userSpaceOnUse">${brickTile(lit, '#6e3420', '#f7bd7c', '#b5652f')}</pattern>` +
    `<pattern id="chk" width="2" height="2" patternUnits="userSpaceOnUse">${R(0, 0, 1, 1, '#fff')}${R(1, 1, 1, 1, '#fff')}</pattern>` +
    `<mask id="dith"><rect width="210" height="120" fill="url(#chk)"/></mask>` +
    `<radialGradient id="scrGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ff5fb0" stop-opacity=".55"/><stop offset=".45" stop-color="#ff3d9a" stop-opacity=".18"/><stop offset="1" stop-color="#ff3d9a" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="bulbG"><stop offset="0" stop-color="#ffc8a0" stop-opacity=".55"/><stop offset="1" stop-color="#ff8fc8" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="lavaGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ff3b3b" stop-opacity=".45"/><stop offset="1" stop-color="#ff3b3b" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="litFall" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#fff2c8" stop-opacity=".3"/><stop offset=".45" stop-color="#ff9a4a" stop-opacity="0"/><stop offset="1" stop-color="#5a1030" stop-opacity=".7"/></linearGradient>` +
    `<radialGradient id="vig" cx="0.5" cy="0.48" r="0.75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#05010a" stop-opacity=".85"/></radialGradient>`

  g += R(0, 0, 210, 120, 'url(#bk)')

  // Golden light through a window: a skewed patch with mullion shadows and a dithered fringe.
  const patch = '14,0 132,0 108,80 -10,80'
  const fringe = '12,0 134,0 109.5,81.5 -11.5,81.5'
  const mullions =
    `<polygon points="70,0 74,0 50,80 46,80"/>` +
    `<polygon points="3.5,37 120.5,37 119.6,40 2.6,40"/>`
  let light =
    `<clipPath id="patchC"><polygon points="${patch}"/></clipPath>` +
    `<clipPath id="fringeC"><polygon points="${fringe}"/></clipPath>` +
    `<g clip-path="url(#fringeC)" mask="url(#dith)"><rect width="210" height="120" fill="url(#bkl)"/></g>` +
    `<g clip-path="url(#patchC)"><rect width="210" height="120" fill="url(#bkl)"/><rect width="210" height="120" fill="url(#litFall)"/>` +
    `<g fill="#2a131b">${mullions}</g>` +
    // CRT casts its shadow down-right onto the lit wall.
    `<g fill="#1d0c14" opacity=".92"><rect x="72" y="30" width="86" height="76"/></g>` +
    `</g>`
  g += `<g class="sun">${light}</g>`

  // Dust motes drifting in the beam.
  let motes = ''
  for (let i = 0; i < 22; i++) {
    const x = 6 + r() * 100, y = 4 + r() * 70
    const d = (9 + r() * 9).toFixed(1), dl = (-r() * 12).toFixed(1)
    motes += `<rect class="mote" x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="1" height="1" fill="#fff1c4" style="animation-duration:${d}s;animation-delay:${dl}s"/>`
  }
  g += `<g clip-path="url(#patchC)">${motes}</g>`

  // Screen light spilling onto wall.
  g += `<ellipse class="spill" cx="105" cy="56" rx="95" ry="70" fill="url(#scrGlow)"/>`

  // ---------- fairy lights ----------
  const bulbs = []
  for (let i = 0; i <= 12; i++) {
    const t = i / 12
    const x = 132 + t * 78
    const y = 8 + Math.sin(t * Math.PI * 2) * 3 + t * 6 + (t - t * t) * 10
    bulbs.push([x, y])
  }
  g += `<polyline points="${bulbs.map(([x, y]) => `${x.toFixed(1)},${(y - 1).toFixed(1)}`).join(' ')}" fill="none" stroke="#3b2430" stroke-width=".6"/>`
  bulbs.forEach(([x, y], i) => {
    const c = i % 3 === 0 ? '#ffd27a' : i % 3 === 1 ? '#ff8fc8' : '#ffb3a0'
    g += `<g class="bulb" style="animation-duration:${(2.3 + (i * 0.37) % 1.9).toFixed(2)}s;animation-delay:${(-i * 0.61).toFixed(2)}s">` +
      `<circle cx="${x.toFixed(1)}" cy="${(y + 1).toFixed(1)}" r="5" fill="url(#bulbG)"/>` +
      R(Math.round(x) - 1, Math.round(y), 2, 2, c) + `</g>`
  })

  // ---------- desk ----------
  g += R(0, 100, 210, 20, '#1c0f0c') + R(0, 100, 210, 1, '#4a2a1c') + R(0, 101, 210, 1, '#2e1a12')
  for (let i = 0; i < 9; i++) g += R(Math.floor(r() * 200), 103 + Math.floor(r() * 16), 6 + Math.floor(r() * 14), 1, '#24140f')
  g += `<ellipse cx="105" cy="106" rx="70" ry="10" fill="url(#scrGlow)" class="spill"/>`

  // ---------- lava lamp ----------
  const lx = 24
  g += `<ellipse cx="${lx + 5}" cy="74" rx="26" ry="34" fill="url(#lavaGlow)" class="lavaglow"/>`
  // glass silhouette rows: [y, halfWidth]
  // Classic rocket lamp: narrow cap, glass swelling to the lower third, hourglass metal base.
  const glass = []
  for (let y = 60; y < 84; y++) {
    const t = (y - 60) / 24
    const hw = Math.round(2 + 3.2 * Math.sin(Math.min(1, t * 1.25) * Math.PI / 2) - (t > 0.85 ? (t - 0.85) * 6 : 0))
    glass.push([y, hw])
  }
  const glassPath = glass.map(([y, hw]) => `M${lx + 5 - hw} ${y}h${hw * 2}v1h-${hw * 2}z`).join('')
  g += `<clipPath id="glassC"><path d="${glassPath}"/></clipPath>`
  g += `<path d="${glassPath}" fill="#4a1270"/>`
  g += `<g clip-path="url(#glassC)">` +
    R(lx, 60, 10, 24, '#7a1f8f', 'opacity=".55"') +
    `<g class="blob b1">${pxCircle(lx + 5, 82, 3, '#ff4fa3')}</g>` +
    `<g class="blob b2">${pxCircle(lx + 4, 74, 1.5, '#ff7cc0')}</g>` +
    `<g class="blob b3">${pxCircle(lx + 6, 84, 2, '#ff3d8f')}</g>` +
    R(lx, 81, 10, 3, '#ff4fa3') +
    R(lx + 2, 62, 1, 20, '#ffd0ea', 'opacity=".5"') + `</g>`
  g += R(lx + 3, 57, 4, 3, '#8f949c') + R(lx + 3, 57, 4, 1, '#d2d6dc')
  g += R(lx + 1, 84, 8, 1, '#d2d6dc') + R(lx + 2, 85, 6, 3, '#8f949c') + R(lx + 1, 88, 8, 2, '#9aa0a8') + R(lx, 90, 10, 3, '#7d838c') + R(lx - 1, 93, 12, 4, '#6a6f78') + R(lx - 1, 93, 12, 1, '#b9bec6') + R(lx + 1, 96, 1, 1, '#ff4fa3')

  // ---------- speaker ----------
  const sx = 162
  g += R(sx, 58, 26, 42, '#17121a') + R(sx, 58, 26, 1, '#3a3140') + R(sx, 58, 1, 42, '#2a2330')
  g += pxCircle(sx + 13, 70, 6, '#0b080d') + pxCircle(sx + 13, 70, 4, '#211a26') + pxCircle(sx + 13, 70, 1, '#3a3140')
  g += pxCircle(sx + 13, 88, 8, '#0b080d') + pxCircle(sx + 13, 88, 6, '#211a26') + pxCircle(sx + 13, 88, 2, '#3a3140')
  g += R(sx + 3, 61, 2, 1, '#ff4fa3', 'class="led"')
  // pink glow rim on speaker's left edge from the screen
  g += R(sx, 59, 1, 41, '#7a2a5a')

  // ---------- CRT ----------
  const cx = 62, cy = 22
  g += R(cx + 2, cy, 82, 78, '#857b6c') // outline
  g += R(cx, cy + 2, 86, 74, '#857b6c')
  g += R(cx + 2, cy + 2, 82, 74, '#d8cfc0')
  g += R(cx + 2, cy + 2, 82, 2, '#ece5d8') + R(cx + 2, cy + 2, 2, 72, '#e6dfd1')
  g += R(cx + 2, cy + 72, 82, 4, '#b3a896') + R(cx + 82, cy + 4, 2, 70, '#b9ae9c')
  // pink light on the casing
  g += R(cx + 4, cy + 4, 78, 66, '#ff6fb8', 'opacity=".07"')
  // bezel
  g += R(cx + 7, cy + 5, 72, 58, '#3a3236') + R(cx + 8, cy + 6, 70, 56, '#241d22') + R(cx + 8, cy + 61, 70, 1, '#4a4045')
  // control strip
  g += R(cx + 8, cy + 65, 30, 2, '#b3a896') + R(cx + 64, cy + 65, 4, 4, '#a49a88') + R(cx + 70, cy + 65, 4, 4, '#a49a88')
  g += R(cx + 76, cy + 66, 2, 2, '#ff4fa3', 'class="led"')
  // brand plate
  g += R(cx + 38, cy + 66, 10, 2, '#8f8574')
  // stand
  g += R(cx + 26, cy + 78, 34, 2, '#a49a88') + R(cx + 22, cy + 80, 42, 2, '#857b6c')
  // star sticker on the casing
  g += R(cx + 75, cy + 8, 1, 3, '#fff') + R(cx + 74, cy + 9, 3, 1, '#fff') + R(cx + 73, cy + 6, 1, 1, '#ffd6ec')
  // sticky note, slightly crooked feel via offset pixels
  g += R(cx + 3, cy + 46, 12, 11, '#ffe066') + R(cx + 3, cy + 46, 12, 2, '#ffd23a') + R(cx + 4, cy + 57, 11, 1, '#b89a2a')

  // ---------- keyboard ----------
  const kx = 64, ky = 104
  g += R(kx, ky, 82, 10, '#7d7468') + R(kx + 1, ky, 80, 9, '#cfc6b8') + R(kx + 1, ky, 80, 1, '#ece5d8')
  for (let row = 0; row < 3; row++) for (let i = 0; i < 19; i++) {
    const glow = (i + row * 3) % 5 === 0
    g += R(kx + 3 + i * 4, ky + 2 + row * 2.4, 3, 1.6, glow ? '#ff8fc8' : '#e9e1d3')
  }
  g += R(kx + 20, ky + 9, 42, 1, '#ff6fb8', 'opacity=".5"')
  // floppy disk
  g += R(150, 108, 12, 12, '#2b2f6b') + R(152, 108, 8, 4, '#c8ccd2') + R(157, 109, 2, 2, '#2b2f6b') + R(152, 114, 8, 5, '#f2efe6') + R(153, 115, 6, 1, '#ff4fa3')
  // mug
  g += R(40, 104, 10, 12, '#ffb3db') + R(50, 106, 3, 6, '#ffb3db') + R(51, 107, 1, 4, '#1c0f0c') + R(40, 104, 10, 1, '#ffe3f1') + R(41, 105, 8, 1, '#4a1a14')

  // ---------- screen (real pixels) ----------
  const X = (cx + 8) * S, Y = (cy + 6) * S, SW = 70 * S, SH = 56 * S // 280 x 224
  let s = ''
  s += `<rect x="${X}" y="${Y}" width="${SW}" height="${SH}" fill="url(#scrBg)"/>`
  // heart wallpaper
  let wall = ''
  for (let j = 0; j < 8; j++) for (let i = 0; i < 10; i++) {
    if ((i + j) % 2) continue
    wall += pxHeart(X / 2 + 3 + i * 14 + (j % 2) * 0, Y / 2 + 4 + j * 14, '#ffd0e6')
  }
  s += `<g transform="scale(2)" class="wpaper">${wall}</g>`
  // lace frame
  s += `<rect x="${X + 10}" y="${Y + 10}" width="${SW - 20}" height="${SH - 20}" fill="none" stroke="#ff4fa3" stroke-width="4" stroke-dasharray="4 4"/>`
  s += `<rect x="${X + 16}" y="${Y + 16}" width="${SW - 32}" height="${SH - 32}" fill="none" stroke="#fff" stroke-width="2"/>`
  // title card
  const tw = f.width(login.toUpperCase(), 7)
  const tcx = X + SW / 2, ty = Y + 52
  s += `<g class="title">`
  s += f.text(login.toUpperCase(), { x: tcx + 7, y: ty + 7, scale: 7, fill: '#c21f74', anchor: 'middle' })
  for (const [dx, dy] of [[-4, 0], [4, 0], [0, -4], [0, 4], [-4, -4], [4, 4], [-4, 4], [4, -4]])
    s += f.text(login.toUpperCase(), { x: tcx + dx, y: ty + dy, scale: 7, fill: '#5a0f3a', anchor: 'middle' })
  s += f.text(login.toUpperCase(), { x: tcx, y: ty, scale: 7, fill: '#fff', anchor: 'middle' })
  s += `<clipPath id="tLo"><rect x="${tcx - tw / 2}" y="${ty + 35}" width="${tw}" height="14"/></clipPath>`
  s += `<g clip-path="url(#tLo)">${f.text(login.toUpperCase(), { x: tcx, y: ty, scale: 7, fill: '#ffb3db', anchor: 'middle' })}</g>`
  s += `</g>`
  // subtitle ribbon
  s += `<g transform="translate(0 0)">` + R(X + 52, ty + 62, SW - 104, 16, '#5a0f3a') + R(X + 50, ty + 64, SW - 100, 12, '#5a0f3a') + `</g>`
  s += f.text(tagline, { x: tcx, y: ty + 66, scale: 1, fill: '#ffd0ea', anchor: 'middle' })
  // START button (MV-style bevel)
  const bw = 96, bh = 26, bx = tcx - bw / 2, by = Y + SH - 64
  s += `<g class="start"><g transform="translate(${bx} ${by}) scale(2)">${bevel(0, 0, bw / 2, bh / 2, { edge: '#5a0f3a', lo: '#c21f74', hi: '#ff9fd0', face: '#ff4fa3' })}</g>` +
    f.text('START', { x: tcx + 4, y: by + 6, scale: 2, fill: '#fff', anchor: 'middle' }) +
    f.text('▸', { x: bx - 18, y: by + 6, scale: 2, fill: '#5a0f3a', cls: 'caret' }) + `</g>`
  // corner hearts + footer
  s += `<g transform="scale(2)">${pxHeart(X / 2 + 13, Y / 2 + 13, '#ff4fa3', '#fff')}${pxHeart((X + SW) / 2 - 20, Y / 2 + 13, '#ff4fa3', '#fff')}</g>`
  s += f.text(`(c) 2026 ${login}.exe  ${version}`, { x: tcx, y: Y + SH - 28, scale: 1, fill: '#c2337f', anchor: 'middle' })

  // glitch copies of the whole screen
  const scr = `<g id="scr">${s}</g>`
  const glitch =
    `<clipPath id="band1"><rect x="${X}" y="${Y + 50}" width="${SW}" height="22"/></clipPath>` +
    `<clipPath id="band2"><rect x="${X}" y="${Y + 120}" width="${SW}" height="14"/></clipPath>` +
    `<clipPath id="band3"><rect x="${X}" y="${Y + 160}" width="${SW}" height="30"/></clipPath>` +
    `<clipPath id="scrC"><rect x="${X}" y="${Y}" width="${SW}" height="${SH}"/></clipPath>` +
    `<g clip-path="url(#scrC)">` +
    `<use href="#scr" class="gl g1" clip-path="url(#band1)"/>` +
    `<use href="#scr" class="gl g2" clip-path="url(#band2)"/>` +
    `<use href="#scr" class="gl g3" clip-path="url(#band3)"/>` +
    `</g>`
  // CRT surface: scanlines, roll bar, curvature vignette, glass reflection
  const surface =
    `<g clip-path="url(#scrC)">` +
    `<rect x="${X}" y="${Y}" width="${SW}" height="${SH}" fill="url(#scan)"/>` +
    `<rect class="roll" x="${X}" y="${Y - 40}" width="${SW}" height="40" fill="url(#rollG)"/>` +
    `<rect x="${X}" y="${Y}" width="${SW}" height="${SH}" fill="url(#crtVig)"/>` +
    `<polygon points="${X},${Y} ${X + 120},${Y} ${X},${Y + 90}" fill="#fff" opacity=".10"/>` +
    `</g>`
  const screenDefs =
    `<linearGradient id="scrBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6f3"/><stop offset="1" stop-color="#ffb8dc"/></linearGradient>` +
    `<pattern id="scan" width="3" height="3" patternUnits="userSpaceOnUse"><rect width="3" height="1" fill="#5a0f3a" opacity=".22"/></pattern>` +
    `<linearGradient id="rollG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>` +
    `<radialGradient id="crtVig" cx=".5" cy=".5" r=".72"><stop offset=".6" stop-color="#5a0f3a" stop-opacity="0"/><stop offset="1" stop-color="#2a0619" stop-opacity=".75"/></radialGradient>`

  // hearts escaping the screen into the room (the game leaking out)
  let esc = ''
  ;[[X + 40, 5.3, 0], [X + 120, 6.7, -2.1], [X + 210, 5.9, -4.4], [X + 250, 7.3, -1.2], [X + 80, 8.1, -5.6]].forEach(([hx, d, dl], i) => {
    esc += `<g class="esc" style="animation-duration:${d}s;animation-delay:${dl}s"><g transform="translate(${hx} ${Y + 8}) scale(${i % 2 ? 2 : 3})">${pxHeart(0, 0, '#ff6fb8', '#fff')}</g></g>`
  })

  // sticky note text (real px)
  const note = f.text('ship', { x: (cx + 4) * S + 2, y: (cy + 49) * S, scale: 1, fill: '#7a2a10' }) + f.text('it ♡', { x: (cx + 4) * S + 2, y: (cy + 51) * S + 2, scale: 1, fill: '#d0186f' })

  const style = `
  svg{background:#0a0408}
  .mote{animation:drift linear infinite}
  @keyframes drift{0%{transform:translate(0,0);opacity:0}20%{opacity:.9}80%{opacity:.6}100%{transform:translate(9px,-7px);opacity:0}}
  .bulb{animation:tw ease-in-out infinite alternate}
  @keyframes tw{from{opacity:1}to{opacity:.35}}
  .spill{animation:fl 5.7s steps(1) infinite}
  @keyframes fl{0%,100%{opacity:1}31%{opacity:.86}33%{opacity:1}71%{opacity:.9}72%{opacity:1}}
  .blob{animation:rise ease-in-out infinite alternate}
  .b1{animation-duration:9s}.b2{animation-duration:6.5s;animation-delay:-3s}.b3{animation-duration:11s;animation-delay:-6s}
  @keyframes rise{from{transform:translateY(0)}to{transform:translateY(-24px)}}
  .lavaglow{animation:fl 7.3s steps(1) infinite}
  .led{animation:blink 2.6s steps(1) infinite}
  @keyframes blink{50%{opacity:.25}}
  .start{animation:blink 1.1s steps(1) infinite}
  .caret{animation:nudge .55s steps(2) infinite alternate}
  @keyframes nudge{to{transform:translateX(3px)}}
  .title{animation:bob 2.4s steps(4) infinite alternate}
  @keyframes bob{to{transform:translateY(-4px)}}
  .roll{animation:roll 6.2s linear infinite}
  @keyframes roll{to{transform:translateY(270px)}}
  .gl{opacity:0}
  .g1{animation:gl1 8.3s steps(1) infinite}.g2{animation:gl2 8.3s steps(1) infinite}.g3{animation:gl3 11.9s steps(1) infinite}
  @keyframes gl1{0%,95.9%{opacity:0;transform:none}96%{opacity:1;transform:translateX(-14px)}97%{opacity:1;transform:translateX(9px);filter:hue-rotate(60deg)}98%{opacity:0}}
  @keyframes gl2{0%,96.4%{opacity:0;transform:none}96.5%{opacity:1;transform:translateX(18px)}97.6%{opacity:0}}
  @keyframes gl3{0%,90%{opacity:0}90.1%{opacity:1;transform:translateX(-22px)}90.8%{opacity:1;transform:translateX(6px)}91.5%{opacity:0}}
  .esc{animation:esc linear infinite;opacity:0}
  @keyframes esc{0%{transform:translateY(0);opacity:0}10%{opacity:1}100%{transform:translateY(-150px);opacity:0}}
  @media (prefers-reduced-motion:reduce){*{animation:none!important}}`

  const body =
    `<defs>${defs}${screenDefs}${f.defs()}</defs>` +
    `<g shape-rendering="crispEdges" transform="scale(${S})">${g}</g>` +
    `<g shape-rendering="crispEdges">${scr}${glitch}${surface}${note}</g>` +
    `<g shape-rendering="crispEdges">${esc}</g>` +
    `<rect width="${W}" height="${H}" fill="url(#vig)" pointer-events="none"/>`
  return svg(W, H, body, { title: `${login}.exe: a dating sim`, style })
}
