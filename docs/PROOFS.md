# Open walk, step 4: proofs in our own stack

Built 15 Dec 2026 in `sorbents-com` on `main` (commits `98c973f`, `d7afed3`), under `public/proofs/` only. Live behind the code gate at `https://sorbents-com.ashreys.workers.dev/proofs/`. Stills in `open-walk/stills/`; tools that made them in `open-walk/tools/` (`shoot.py`, `field_run.py`, `cls.py`, all outside the repo).

How it is built: `node public/proofs/build.mjs` writes every page from the scene files (`public/proofs/scenes/*.json`) through one renderer (`public/proofs/lib/inked.mjs`). `--verify` prints the determinism and byte tables below. The pages are static: every picture shows with scripts off. The build files sit in the served folder (the brief allowed nothing outside `public/proofs/`); they are harmless, but in the real site the build moves to `tools/`.

Test engines: Chrome (headless, system), and Playwright **WebKit 26.6** (the Safari engine, not an iPhone). Every check below is from one of these two, never from a phone.

Bytes are gzip -9 of the file as served.

---

## Proof 1: Inked plans

**Built.** `lib/inked.mjs` (one module, about 190 lines, runs in Node and in the browser): a scene is data in real units on one of three views (`section` y up, `plan` y down, `axon` cabinet oblique 30 degrees, half depth), with per-element frames for drawings at more than one scale. Kinds: rect, poly (with shared profiles such as the rail), line, polyline, circle, axon box (three shaded faces, one inked silhouette), axon roll (body, end, spiral or core), pin, and `repeat`. Flat fills are plain paths with a class (themeable, light and dark); outlines are rough.js paths. Each element's seed is FNV-1a of `scene.seed:element id`, passed on every rough call; numbers are rounded to 1 decimal in our own step (rough's generator route skips its rounding). No text in the SVG: numbered markers are HTML over the picture by percentage, matched to an HTML list; each SVG has `role="img"`, `<title>` and `<desc>` with ids prefixed by the scene id.

Scenes (`scenes/`): `rail-section.json` (rails on tie plates on a tie on ballast; 58 in mat between the rails, 19 in mat outside each rail, from the real gauge), `plant-plan.json` (100 x 75 ft floor, six machines, a mat and a pin at each), `scale-ladder.json` (roll, pallet of rolls, trailer cut away with 26 pallets; three frames at three scales).

**Files.** `proofs/inked/index.html`, `proofs/inked/compare.html` (rail scene at roughness 0.4/0.8/1.2, double and single stroke), `proofs/lib/inked.mjs`, `proofs/lib/page.mjs`, `proofs/scenes/*.json`, `proofs/vendor/rough/rough.esm.js` + `LICENSE`.

**Library.** rough.js 4.6.6 (MIT, Copyright (c) 2019 Preet Shihn; LICENSE kept beside it). Nothing ships to a reader's phone on a real page: the SVG is built ahead. The proof page loads it only for the render check.

**Determinism (measured).**
| scene | elements | same seed, two renders | add one element mid-list: other elements changed |
|---|---|---|---|
| rail | 25 | byte-identical | 0 |
| plant | 31 | byte-identical | 0 |
| scale | 74 | byte-identical | 0 |
Cross-engine: the page re-renders all three scenes in the browser and compares SHA-256 with the build's: **match, 3 of 3** in Chrome and in WebKit 26.6. So Node, Chromium and WebKit draw the same bytes from the same seed.

**Bytes per scene SVG (raw / gz), roughness 0.8.**
| scene | double stroke | single stroke | fills only (no ink) |
|---|---|---|---|
| rail | 16,833 / 5,398 | 10,196 / 3,446 | 3,566 / 1,127 |
| plant | 14,221 / 3,776 | 9,541 / 2,661 | 4,781 / 1,223 |
| scale | 96,579 / 26,044 | 57,872 / 16,184 | 17,624 / 3,434 |
Single stroke saves 36 to 40% gz. Roughness barely moves bytes (0.4 to 1.2: under 2%). The scale ladder is the heavy one (26 pallets x 3 strokes, 12 rolls): with single stroke and hair-weight pallets drawn without ink it would be near 8 to 10 KB gz (estimated, not built). Max path commands per element: 48 (rail profile, double), 136 (a box silhouette, double), all far under the 200 limit that matters only for animated paths. Page: `inked/index.html` 37,798 gz (three scenes plus markup).

**Checks.** axe WCAG 2.1 AA at 390 and 1440: 0 violations. Sideways overflow at 320/390/1440, scripts on and off: none. Tap targets: all pass.

**Stills.** `inked-390-full.png`, `inked-1440.png`, `inked-390-reduced.png`, `inked-390-nojs.png` (identical: no motion), `inked-compare-390-full.png`.

**What I saw and fixed.** First pass: the numbered markers sat on the pins and hid them entirely (pins made taller, marker now sits on the head and the point shows); rail marker 3 sat on the rail head; marker 5 was crowded at the edge; the rail section was small (scale up 10%, mat drawn thicker); roll and pallet were small in empty space (frames enlarged, centred); every pallet roll carried a spiral, adding 20 KB (now a core circle; the spiral stays on the single big roll). Reading now: the mat is the one orange thing in every scene and the eye goes to it first; ink outlines give 3:1 against every fill.

**Open questions for the owner.**
1. Roughness and stroke: see `inked/compare.html` on your phone. My lean: **0.8, single stroke** (cleaner pen line, 36 to 40% lighter). Differences are small at phone size.
2. Rail: the 58 in mat is wider than the space between the rail bases (about 53 in at standard gauge), so the drawing shows its edges running under the rail plates by about 2.5 in each side. Is that how it is laid (tucked under the base), or does it butt up to the rail? Sid can say in one line.
3. Mat thickness is drawn larger than true on both sections (the long description says so). Acceptable?
4. Scale ladder: rolls per pallet (12) and pallets per trailer (26) are illustrations. Before this drawing goes on page 5 the real counts and roll size need Holds rows, or the description must keep saying they are illustrations.
5. Plant plan machines (presses, compressor, pump, packing line) are an invented layout; the list labels are mine as plain labels and go to content-emergence.

**Phone tests still needed.** On a real iPhone (Safari) and a mid Android: the three scenes at 390 and at 200% zoom for line weight and wobble; the render check line says "yes, 3 of 3" (proves iOS Safari draws the same bytes); dark mode colours.

---

## Proof 2: SVG take-in, outdoor mat (CSS only)

**Built.** The W-281 section drawn by the same renderer (ground, impermeable bottom, meltblown centre with a fibre pattern, UV top; layers not to scale, said in the description), then a hand-authored layer of moving parts: an oil drop and three rain drops fall; the oil passes the top (a trace stays) and spreads in the centre layer under a growing mask (clipped to the centre layer) and stays; the rain collects as a film on and in the top layer under its own mask, then the water fades over about 4 s while three vapour wisps rise. Total about 5 s, once.

Mechanics: the finished still is the default markup (stain present, water and drops at opacity 0). Animations exist only under `.js` and `prefers-reduced-motion: no-preference`; before the piece is on screen they sit paused at their first frame, and a 12-line IntersectionObserver (threshold 0, bottom margin -25%, per the shelf's tall-block lesson) adds `.go` once. Only transform and opacity animate (mask ellipses scale; no animated filter, no filter at all). Every moving part is an inner element with no `transform` attribute inside a positioned wrapper (the Safari jump rule). "Play again" button (48 px) shows only when motion can play.

**Files.** `proofs/take-in/index.html` (15,379 raw / 5,550 gz, everything inline), `proofs/scenes/outdoor-mat-section.json`, builder `proofs/build-rest.mjs`.

**Library.** None at run time.

**Checks.** axe 0, overflow none (320/390/1440, scripts on and off), targets pass.

**Stills.** `take-in-390-start.png`, `-middle.png` (2.2 s: stain grown, water collected), `-late.png` (3.4 s: water fading, wisps), `-end.png`, `-reduced.png`, `-nojs.png`, and `take-in-1440-t0/t2200/t3400/end/reduced.png`. WebKit: `take-in-webkit-390-t1000.png` beside `take-in-chromium-390-t1000.png` (identical mid-growth, so the mask transform animates in WebKit), `take-in-webkit-390-middle.png`, `-end.png`. End, reduced and scripts-off stills are identical.

**What I fixed.** First version was too thin at 390 (layers 10 to 34 px; drops 18 px tall): layers thickened, drops 1.3x, scene re-cropped. Water inside the top layer read grey (blue at 55% over light orange): raised to 80%. Marker 4 covered the stain; marker 5 sat in the rain's path; wisps were faint: all moved or thickened.

**Open questions for the owner.**
1. Honesty of the water: the facts say the centre holds oil "while collected rainwater evaporates". The drawing shows rain collecting on and in the top layer and fading. Is that where the water sits, or does it collect in the centre too? Sid to confirm before page 6.
2. Marker 5 (rain) points at empty air in the end still, because the water is gone. Keep (honest), or drop the marker from the still?

**Phone tests still needed.** iPhone Safari: the drops land without a jump (the transform rule); the masks grow smoothly (WebKit desktop engine says yes); scroll the piece into view from below and confirm it plays once; reduced motion on shows the still; frame rate with the page scrolling.

---

## Proof 3: Canvas absorption field

**Built.** `field/field.js` (one script, 8,968 raw / 3,354 gz): two 96 x 96 grids (bare floor, mat), each with separate `Float32Array`s for liquid on the surface and liquid taken into the mat. The same seeded splash pours into both for 60 steps. Surface liquid flows downhill to four neighbours, eased by a seeded value-noise texture (floor roughness, mat fibre) and held back by a film threshold that varies with the texture, so edges are irregular. On the mat a share moves into the fibre each step, up to each cell's capacity; nearly full cells wick a little, for a soft edge, not a spread. Bare floor takes nothing in. Fixed run of 1,300 steps (10 a frame after a ramp), then it stops. Paint: per-cell colour into a 96 x 96 ImageData, darker where held, liquid as a dark film with a darker rim and a slope sheen on the floor, scaled up with smoothing. Same code runs to completion in one call for reduced motion. Scripts off: the canvas shows its fallback `<picture>` (WebP with a PNG behind), both made from this same code (`field_run.py png`). Plays once on view, "Play again" when motion is allowed.

**Files.** `proofs/field/index.html`, `field.js`, `still-floor.webp` (3,314 B), `still-mat.webp` (3,990 B), `still-floor.png` (36,350 B, 64 colours), `still-mat.png` (59,127 B). Builder `proofs/build-p4.mjs`.

**Timings (headless Chrome, full run, step + paint per frame).**
| setting | frames | worst | p95 | median | frames over 16.7 ms |
|---|---|---|---|---|---|
| 390 wide, DPR 3, **CPU 4x slower** | 139 | **20.8 ms** (frame 0) | 6.7 | 5.0 | 1 |
| 390 wide, DPR 3, CPU 1x | 139 | 5.0 | 1.5 | 1.2 | 0 |
| 1440 wide, DPR 1, CPU 4x | 139 | 25.6 (frame 0) | 8.3 | 5.0 | 1 |
The worst frame is always the first: the step code's first, unoptimised run plus the first scaled draw. Before the fixes it was 60 ms: the neighbour loops allocated a small array per cell (unrolled), and the first frame ran 10 steps per panel cold (now ramps 1, 1, 2, 2 ... to 10).

**Checks.** axe 0, overflow none, targets pass.

**Stills.** `field-390-start.png`, `-middle.png`, `-end.png`, `-reduced.png`, `-nojs.png`, and the same five at 1440.

**What I fixed.** First tune: the floor barely spread (it hit the step cap) and the mat patch was a dot; then the floor spread was a perfect circle (texture clamped away) and read as a stain; the mat kept a little standing liquid with a white glint. Now: the floor film runs wide, thin and irregular; the mat ends with a small dark patch where the spill landed and nothing standing. The PNG fallback was 121 and 145 KB; WebP first cuts what browsers fetch to about 4 KB each.

**Open questions for the owner.**
1. Which liquid: the spill is drawn dark like oil. Home asks "choose a fluid"; the field takes per-fluid numbers (spread, take-in, evaporation for water) without new art. Which fluids, and their behaviour, need Facts rows.
2. The mat patch size is a tuned look, not a measured capacity. Fine as an illustration, or tie it to a held figure later?

**Phone tests still needed.** iPhone and mid Android: the full run with the Safari timeline (the first frame especially), canvas sharpness at DPR 3, battery and heat on a second "Play again", scripts off shows the WebP still.

---

## Proof 4: Scroll draw-on and pin drop (CSS only)

**Built.** A short timeline: four rough-inked dots (accent fill) and three line segments between them, one per gap, each a single-stroke rough curve in a 24 x 1000 box stretched to the gap (`preserveAspectRatio="none"`; the box is exactly 24 px wide so the stroke keeps its width; butt caps, so no dot at 0%). Each path has `pathLength="1"` and dash 1 1. Inside `@supports (animation-timeline: view())` and `no-preference`, each segment draws on its own view timeline over `cover 50vh` to `cover calc(100% - 50vh)`, which is exactly "drawn up to the middle of the screen" (seen in the stills); each dot pops in (`scale`, opacity) on its own view timeline. `animation` comes before `animation-timeline` (the order rule), fill `both`. Outside the gate: the finished drawing. Words are placeholder bars, not text.

Pin drop: the plant plan from proof 1 re-rendered with its own ids. The figure carries a named view timeline (`--plan`); each pin's inner group (no transform attribute) drops 46 px and fades in, staggered by `--i` over `cover 12%+4i` to `20%+4i`; the HTML number markers drop with them using the `translate` property (so their own centring transform is untouched). No script on the page at all.

**Files.** `proofs/draw-on/index.html` (25,571 raw / 7,664 gz). Builder `proofs/build-p45.mjs`.

**Segments per drawn path: 9, 9, 9** (limit 200; WebKit bug 258897 was seen above 256).

**Checks.** axe 0, overflow none (scripts on and off), targets pass. `CSS.supports('animation-timeline: view()')` is true in Chrome and in WebKit 26.6.

**Stills.** `draw-on-390-start/middle/end.png`, `pins-390-start/middle/end.png`, the same at 1440, `draw-on-webkit-390-*` and `pins-webkit-390-*` (WebKit draws and drops the same way), `draw-on-390-reduced-*` and `pins-390-reduced-*` (finished drawing, all pins), `draw-on-390-nosupport-*` and `pins-390-nosupport-*` (the `@supports` rules deleted in the page to stand in for an older engine: finished drawing, all pins).

**What I fixed.** The line's wobble was too loud when stretched (amplitude cut from 2.2 to 1.3 units); placeholder sentence replaced with neutral bars.

**Open questions for the owner.** Scroll-linked means the line undraws if you scroll back up. Keep that (it tracks your reading), or should it stay drawn once seen (that needs a 3-line observer)?

**Phone tests still needed.** iPhone on iOS 26: named ranges (`cover`) with `calc()` behave as in WebKit desktop; the segments draw start to end, not in fragments (258897); fast flick scroll; iOS older than 26 shows the finished drawing (no support), which is the designed fallback.

---

## Proof 5: Type and router

**Built.** (a) Type specimen: Atkinson Hyperlegible Next (variable, 200 to 800) for body, UI and tables at 1.25 rem (20 px); Barlow Semi Condensed SemiBold for headings, codes and table heads, `font-synthesis: none`. Both self-hosted subsets (Latin-1 plus the reader's punctuation, arrow, comparison signs, minus and mu; features kern, liga, case, ccmp, locl, mark, mkmk, tnum, pnum, frac, lnum), `font-display: swap`, Atkinson preloaded, metric-matched fallbacks on Arial (Atkinson: size-adjust 99.97%, ascent 98.43%, descent 31.61%, line-gap 0; Barlow on Arial Bold: size-adjust 81.82%, ascent 122.22%, descent 24.44%, line-gap 0; computed from letter-frequency-weighted advance widths with fontTools against Liberation Sans, which has Arial's metrics). NHS's iPhone text-size rule is in (`font: -apple-system-body`), everything in rem. Specimen: a page-name heading, a paragraph from the checked W-281 claim, the W-281 rolls table (19/29/58 in x 80 ft; 39 gal per 58 in x 80 ft roll) with tabular figures, and a W-281 product card.
(b) Router: two fieldsets of native radios (What spilled; Where), "Any" checked by default, each label a 56 px full-width target with a Tabler icon. Cards carry `data-spills` and `data-places`; the hide rules are generated from the product data inside `@supports selector(:has(*))`, so without `:has()` (or with scripts off: there is no script) every product shows. Never empty: the quote card is always in the list and is excluded from the hide rules; for the two pairs no product serves (oil + clinic floor, fluids + railroad track), a generated rule moves it to the top in the accent.
(c) Scripts-off quote block: a 48 px "Email info@supabsorb.com" link with a prefilled `mailto:` (subject "Quote request", body = the day-0 form's own field labels), and "Phone: number to come".

**Files.** `proofs/type-router/index.html` (13,949 raw / 4,583 gz), `type-router/fonts/atkinson-next-var-sub.woff2` (**30,968 B**), `type-router/fonts/barlow-semicondensed-600-sub.woff2` (**25,364 B**), `fonts/OFL-AtkinsonHyperlegibleNext.txt`, `fonts/OFL-Barlow.txt`, `type-router/LICENSE-tabler-icons.txt`. Builder `proofs/build-p5.mjs`. Fonts total **56.3 KB**, the same as the reader's subset.

**Libraries and licences.** Atkinson Hyperlegible Next 2.001 (OFL 1.1, no Reserved Font Name); Barlow (OFL 1.1, no RFN), both subset by pyftsubset at build. Tabler Icons 3.59.0 (`e38c1c2`, MIT, Copyright (c) 2020-2026 Pawel Kuna): six icons by the reader's exact names, `barrel`, `droplet`, `train`, `cloud-rain`, `building-factory-2`, `hospital`, inlined as a `<symbol>` sprite with a licence comment; the LICENSE file sits beside the page.

**Font swap measured (fonts delayed 1.5 s, CLS by PerformanceObserver).**
| width | with the size-adjust fallbacks | without them |
|---|---|---|
| 390 | **0.0009** | 0.0422 |
| 1440 | 0.0 | 0.0011 |

**Checks.** axe 0, overflow none at 320/390/1440 (scripts on and off). Tap targets: the only items under 44 px are the 24 px radio dots, each inside its 56 px label, which is the target (labels pass).

**Stills.** `type-router-320.png`, `-390.png`, `-768.png` (full pages), `type-router-zoom200-1280.png` (200% page zoom on a 1280 window), `type-router-390-text200.png` (text at 200%, the iPhone text-size case), `type-router-390-nojs.png`, `type-router-390-router-oil-outdoor.png` (W-281 and socks), `type-router-390-router-oil-clinic.png` and `-view.png` (quote card leads in the accent).

**What I fixed.** Icons first drew as filled blobs (the sprite's wrapping `<g fill="none">` does not reach into `<use>`; moved to CSS on `.ic`). The quote card disappeared for oil + clinic (the hide rules caught it): excluded, so the never-empty rule holds. At 320 the table's "W-281" wrapped and the Holds column scrolled off: the code moved into the caption (still Barlow) since every row is W-281, and non-breaking spaces now keep each number with its unit.

**Open questions for the owner.**
1. Atkinson Next draws zero with a slash (80 reads "8Ø" at a glance). It is the face's design for telling 0 from O. Keep, or does a slashed zero read oddly in sizes?
2. The router's product mapping is a placeholder from the facts handed to this proof (W-281: oil, track, outdoors; W-401: fluids, clinic; socks: both liquids, outdoors and plant floor). The real mapping comes from the Products table (15 products), and its option labels from content-emergence.
3. A live count ("3 of 15") needs a few lines of script; left out so the proof stays script-free. Want it?

**Phone tests still needed.** iPhone and Android: the 20 px body at arm's length; Dynamic Type at the largest setting; the router by thumb and with VoiceOver (does it hear the result change? without the live count it does not); the mailto opens the phone's mail app with the body filled; an iPhone older than Safari 15.4 shows every product.

---

## Launch item found on the way (from READ-ui-type-build, left as is)

`public/_headers` sends `X-Robots-Tag: noindex, nofollow` on **every path**, while the Worker already adds noindex on every non-production host. On staging this is right and stays. At launch (stage 10) it must be removed or scoped, or the live superabsorbentmats.com stays out of search.

## Deploy check

POST `code=<a personal code>` to `/__gate` with a cookie jar (303), then GET: `/proofs/`, `/proofs/inked/`, `/proofs/inked/compare`, `/proofs/take-in/`, `/proofs/field/`, `/proofs/draw-on/`, `/proofs/type-router/` all 200 text/html; `field.js` and `inked.mjs` text/javascript, `.webp` image/webp, `.woff2` font/woff2, scene JSON application/json. Note: Cloudflare assets answer `compare.html` with a 307 to `compare` (clean URLs), so links use the clean address.
Live, through the gate, in Chrome and in WebKit 26.6: the inked render check says "Browser render matches build: yes, 3 of 3", and the field runs to its end (1,300 steps).
