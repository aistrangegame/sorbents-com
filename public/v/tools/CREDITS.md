# Toolroom credits and licences

Read on 16 December 2026. Everything shipped in `/v/tools/` is listed here.

## Third-party code

| What | Version | Licence | Where it sits | How it is used |
|---|---|---|---|---|
| `<model-viewer>` by Google | 4.4.0 (npm `@google/model-viewer`) | Apache-2.0, licence text in `real-size/vendor/LICENSE-model-viewer.txt` | `real-size/vendor/model-viewer.min.js`, self-hosted, unmodified | The 3D roll and the AR hand-off (WebXR, Scene Viewer, AR Quick Look). Loaded only on the "See it at real size" page, after the photograph. |
| three.js | bundled inside model-viewer 4.4.0 | MIT | inside the file above | model-viewer's renderer; it also writes the USDZ for iPhone on the device. |

No other library is shipped. The calculator, floor planner, match, sample box and pour test are plain JavaScript, SVG and CSS written for this site.

## Design system pieces reused

From `/v/ds/` (see its own credits): Atkinson Hyperlegible Next and Barlow Semi Condensed (SIL Open Font Licence 1.1), the icon sheet `icons.svg` (Tabler outline icons, MIT, plus our own drawn icons on the same grid), tokens, components and `motion.js` (ours).

## Our own material

- **Photographs** in `img/`: SupAbsorb Tech product photographs from the Goose Images Planner originals (clean files, no logo), resized to WebP. Two small pad photographs and the sock photograph come from the May 2025 Drive library and the store's clean image. Sources per file are in `sorbents/data/photos.json`.
- **Textures** (`img/*-tex.webp`, and inside the `.glb` files): crops of the same photographs, edges cross-faded so they tile.
- **3D models** in `real-size/models/*.glb`: made by `tools/toolroom/make-rolls.mjs` (ours, no dependencies). Width and the six feet rolled out are true to size; roll thickness is approximate.
- **Product figures** in `shared/data.js`: the Sorbents base snapshot (`sorbents/data/products.json`, `facts.json`); each capacity carries its Facts record id and appears only at the size its spec sheet states.

## Built by

`tools/toolroom/build-pages.mjs` writes the seven pages from one shell. `tools/toolroom/make-rolls.mjs` writes the models.
