// Proof 3 page, proof 4 (scroll draw-on + pin drop) and the proofs index. Called by build-rest.mjs.
import { existsSync } from 'node:fs';

function proof3({ write, shell }) {
  const alt = {
    floor: 'The same spill on a bare floor has spread into a wide, thin, irregular film.',
    mat: 'The same spill on the mat is held where it landed, as a small dark patch in the mat.',
  };
  const fig = (kind, label) => `<figure><canvas data-kind="${kind}" width="384" height="384"><picture><source type="image/webp" srcset="still-${kind}.webp"><img src="still-${kind}.png" width="384" height="384" alt="${alt[kind]}"></picture></canvas><figcaption>${label}</figcaption></figure>`;
  const css = `
.panels{display:grid;grid-template-columns:1fr 1fr;gap:.75rem}
.panels figure{margin:0}
.panels canvas,.panels img{display:block;width:100%;height:auto;aspect-ratio:1;border:2px solid var(--ink);border-radius:6px;background:var(--soft)}
.panels canvas img{border:0;border-radius:4px}
.panels figcaption{font-weight:600;margin-top:.4rem}
.replay{display:none;min-height:48px;font:inherit;font-weight:600;border:0;border-radius:8px;background:var(--ink);color:var(--paper);padding:0 1.25rem;margin-top:1rem}
@media (prefers-reduced-motion:no-preference){.field-ready .replay{display:inline-block}}`;
  const body = `<h1>Proof 3: Absorption field</h1>
<div class="field">
<div class="panels">${fig('floor', 'Bare floor')}${fig('mat', 'On the mat')}</div>
<button class="replay" type="button" data-replay>Play again</button>
</div>`;
  write('field/index.html', shell({ title: 'Proof 3: Absorption field', css, body, scripts: '<script src="field.js" defer></script>\n' }));
}

export async function build(ctx, helpers) {
  proof3(ctx);
  const m = await import('./build-p45.mjs').catch((e) => (e.code === 'ERR_MODULE_NOT_FOUND' ? null : Promise.reject(e)));
  if (m) await m.build(ctx, helpers);
}
