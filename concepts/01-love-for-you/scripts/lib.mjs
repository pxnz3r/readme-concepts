// Small SVG helpers shared by every asset. All pixel art is drawn in "grid" units
// inside a scaled <g>, so every pixel lands on a whole screen pixel.
export const R = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${extra ? ' ' + extra : ''}/>`

// Seeded random so builds are reproducible (same commit -> same SVG).
export function rng(seed = 7) {
  let s = seed >>> 0
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)
}

// Filled pixel circle as merged row rects.
export function pxCircle(cx, cy, r, fill) {
  let out = ''
  for (let y = -r; y < r; y++) {
    const yy = y + 0.5
    const half = Math.floor(Math.sqrt(r * r - yy * yy) + 0.5)
    if (half > 0) out += R(cx - half, cy + y, half * 2, 1, fill)
  }
  return out
}

// Pixel heart sprite (7x6) at x,y in grid units.
const HEART = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...']
export function pxHeart(x, y, fill, shine) {
  let out = ''
  HEART.forEach((row, j) => {
    let i = 0
    while (i < row.length) {
      if (row[i] !== '#') { i++; continue }
      let w = 0
      while (row[i + w] === '#') w++
      out += R(x + i, y + j, w, 1, fill)
      i += w
    }
  })
  if (shine) out += R(x + 1, y + 1, 1, 1, shine)
  return out
}

// Bevelled pixel button like the MV's pink game buttons.
export function bevel(x, y, w, h, { face, hi, lo, edge }) {
  return (
    R(x + 1, y, w - 2, h, edge) + R(x, y + 1, w, h - 2, edge) +
    R(x + 1, y + 1, w - 2, h - 2, lo) +
    R(x + 1, y + 1, w - 3, h - 3, hi) +
    R(x + 2, y + 2, w - 4, h - 4, face)
  )
}

export const svg = (w, h, body, { title = '', style = '' } = {}) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"${title ? ` aria-label="${title}"` : ''}>` +
  (title ? `<title>${title}</title>` : '') +
  (style ? `<style>${style}</style>` : '') +
  body + '</svg>'
