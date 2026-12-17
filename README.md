# readme concepts

Profile README experiments for [pxnz3r](https://github.com/pxnz3r). Every concept is a working README built only from what GitHub actually renders: SVG images, CSS animation and anchor links. No JavaScript, no external fonts.

| # | Concept | Preview |
|---|---|---|
| 01 | [love for you](concepts/01-love-for-you) | [recording](concepts/01-love-for-you/preview.mp4) |
| 02 | [helix](concepts/02-helix) | [recording](concepts/02-helix/preview.mp4) |

## 01 · love for you

[![love for you](concepts/01-love-for-you/preview.png)](concepts/01-love-for-you/preview.mp4)

A cursed pixel dating sim whose love interest is the README itself, inspired by the music video for "Love For You" by LOVELI LORI. It starts as a CRT glowing in a brick room at golden hour, turns clingy, takes over a pink Win98 desktop with error popups, and ends in a pixel melt with a CONTINUE? countdown. The stats on the page are real and refresh daily.

Click the image above for the scroll-through recording. The README itself is [here](concepts/01-love-for-you/README.md).

Build it:

```sh
cd concepts/01-love-for-you
GITHUB_TOKEN=$(gh auth token) node scripts/fetch-stats.mjs   # real stats -> data/stats.json
node scripts/build.mjs                                       # SVGs -> assets/
```

## 02 · helix

[![helix](concepts/02-helix/helix.svg)](concepts/02-helix/preview.mp4)

A ribbon of words about what pxnz3r builds, wound around a spinning helix: condensed caps, colour blocks on some words, the back side mirrored and dimmed. It builds in from the top, spins three turns, drops out the bottom, then the name lands letter by letter on colour blocks that peel away. It plays once and stays on the name. The spin costs one vertical slide, because rotating a helix about its axis looks the same as moving it along that axis. Build: `node concepts/02-helix/build.mjs`.

---

To use concept 01 as a profile README, copy the folder into a repo named after your username and move `workflow/refresh.yml` to `.github/workflows/`.
