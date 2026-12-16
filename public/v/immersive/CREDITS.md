# Inside the mat: credits, licences, sources

Built 16 Dec 2026. Licences read from the files on that day.

## Code
| what | version | licence | where |
|---|---|---|---|
| three.js | r187 (0.187.0, npm) | MIT, Copyright 2010-2026 three.js authors | `vendor/three.module.js`, `vendor/three.core.js`, notice in `vendor/LICENSE-three.txt`; bundled (tree-shaken) into `itm-engine.js`, which carries the notice in its first line |
| esbuild | 0.28.2 | MIT | build only (`node build.mjs`), nothing shipped |
| Engine, shaders, page | ours | | `src/engine.js`, `itm.js`, `itm.css`. The value noise is a plain hash lattice written here; nothing was taken from a shader library. |

## Type
Atkinson Hyperlegible Next and Barlow Semi Condensed, both OFL 1.1, from `../kit/fonts/` (licence texts beside them).

## Picture
`img/surface-w282.jpg`: our own product photograph, BSM barrier mat W-282, `sorbents/media/goose/W-282/AK-1897-original-2.jpg`, cropped, lifted a little in brightness and made to tile.

## Truth
- No product number appears in the piece.
- Steps 1-5, 7, 8 are the BSM barrier mat W-282 (Products `recAymExHeVvF2nbh`; barrier backing Facts `recFEGeHLWSHpWGap`, Holds). Step 5 (universal): the product's "What it catches" is Oil, Universal.
- Step 6 is the outdoor track mat W-281 (black top, white meltblown centre, impermeable bottom; centre holds oil while rainwater evaporates): Facts `recHGKUgOgaoWxwnJ` (Holds).
- Simplifications, said on the page: layers are drawn thicker than true; the shape and speed of the spread are picture tuning, not measured; fibre count and thickness are drawn, not counted. Core and barrier colours for BSM are drawn from its photographs (dark grey felt, black film), the core a shade lighter so the liquid can be seen.
- Captions reconciled 16 Dec 2026 with the second-read copy deck (open-walk/copy/inside-the-mat.md): BSM W-282 for top / core / barrier, W-281 for rain; record ids sit in HTML comments beside each card. embed.html regenerated from index.html (slice only; the engine was not rebuilt).

## Files
`index.html` standalone page · `embed.html` the section alone (written by `build.mjs`) · `itm.js` page logic · `itm-engine.js` WebGL engine, loaded when the piece nears the screen · `stills/` poster and the finished stills (reduced motion, no WebGL, scripts off) · `capture.html` test harness for the stills (`tools/immersive/stills.py`).
