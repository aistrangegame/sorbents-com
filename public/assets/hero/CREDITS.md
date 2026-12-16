# Live hero: credits, licences, sources

Built 16 Dec 2026.

## Code
All of it is ours: `hero.js` (raw WebGL2, no library), `hero.css`. Nothing was copied from an open-source project, so there is no third-party licence to carry.
Techniques, read as mechanism only: a virtual-pipes height field for the liquid (the textbook shallow-water scheme), bicubic filtering from four bilinear taps, a plain hash-lattice value noise written here. The open shelf's note from PavelDoGreat/WebGL-Fluid-Simulation (MIT, read not copied) set the phone rule: simulate small, draw large, half-float targets.

## Pictures
| file | source |
|---|---|
| `mat-w282.webp` | our photograph, BSM barrier spill mat W-282 (`sorbents/media/goose/W-282/AK-1897-original-2.jpg`, via `v/immersive/img/surface-w282.jpg`), made to tile |
| `mat-w278.webp` | our photograph, Rag Rug W-278 (`goose/W-278/AK-1690-original-4.jpg`), cropped, evened, made to tile |
| `mat-w401.webp` | our photograph, StickyBack surgical mat W-401 (`goose/W-401/AK-3257-original-4.jpg`), one repeat of the perforation grid |
| `mat-w446.webp` | DRAWN, not photographed: no flat photograph of the Hazmat pad W-446 is on file. Texture of our universal pad photograph (`goose/W-393/AK-3233-original-2.jpg`) recoloured to the product's cautionary yellow. Replace with a real top-down photograph when one exists. |
| `poster-1000.webp`, `poster-1600.webp` | the Home hero photograph (`/img/w282-pour-*.webp`), copied for the demo page |
The floor (concrete, clinic) is drawn in the shader.

## Truth
- No number appears in the piece. Speed, spread, pool size, how fast the mat takes a liquid in and how far the wet patch reaches are picture tuning, not measurements.
- What it shows: on a bare floor the liquid keeps spreading and marks the floor; on the mat it is taken into the fibres and stays where it landed. A mat that is poured on long enough fills and the liquid stands on top; that is left in.
- Each liquid pours onto the mat the finder names for it (`b1-build/finder.json`): oil on a shop floor, BSM W-282; water on a shop floor, Rag Rug W-278; chemicals on a shop floor, Hazmat pads W-446; body fluids on a clinic floor, StickyBack surgical mat W-401.
- Liquid colours are drawn (amber-black oil, clear water, green for chemicals, red-brown for body fluids).

## Words still owed a content pass
"Press and drag to pour", "The mat", "Bare concrete", "Clinic floor", "Pour again" (button label). Mat names are the finder's.

## Files
`hero.js` engine and page logic · `hero.css` · `demo.html` the hero alone (written by `b1-build/home.py`) · `mat-*.webp` · `poster-*.webp`.
Query switches for testing: `?hero=still`, `?hero=live` (overrides reduced motion), `?liquid=water`, `?demo=0`, `?fixed=1` (no quality steps), `?dpr=1`.
