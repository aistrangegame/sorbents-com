// Proof 4 (scroll draw-on timeline + CSS-only pin drop), proof 5 (type and router) and the proofs index.
import rough from './vendor/rough/rough.esm.js';
import { seedFor, segments } from './lib/inked.mjs';

const gen = rough.generator();
const r1 = (n) => Math.round(n * 10) / 10;
const roundD = (d) => d.replace(/-?\d*\.?\d+(?:e-?\d+)?/g, (m) => String(r1(parseFloat(m))));

function proof4({ scenes, render, write, shell, figure }) {
  const seed = 1401, segs = [];
  // one segment per gap between dots: a single-stroke wobbly line in a 24 x 1000 box, stretched to the gap
  const seg = (k) => {
    const pts = [];
    for (let i = 0; i <= 8; i++) pts.push([12 + Math.sin(i * 1.7 + k) * 1.3, i * 125]);
    const d = gen.toPaths(gen.curve(pts, { seed: seedFor(seed, 'seg-' + k), roughness: 0.6, disableMultiStroke: true, strokeWidth: 3 })).map((p) => roundD(p.d)).join('');
    segs.push(segments(d));
    return `<svg class="seg" viewBox="0 0 24 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength="1" d="${d}"/></svg>`;
  };
  const dot = (k) => {
    const d = gen.toPaths(gen.circle(22, 22, 30, { seed: seedFor(seed, 'dot-' + k), roughness: 0.7, strokeWidth: 2.6 })).map((p) => roundD(p.d)).join('');
    return `<svg class="dot" viewBox="0 0 44 44" aria-hidden="true" focusable="false"><circle cx="22" cy="22" r="14"/><path d="${d}"/></svg>`;
  };
  const items = [1, 2, 3, 4].map((k) => `<li>${dot(k)}${k < 4 ? seg(k) : ''}<h3>Step ${k}</h3><span class="ph" aria-hidden="true"></span><span class="ph short" aria-hidden="true"></span></li>`).join('');

  const plan = render({ ...scenes.plant, id: 'plant4' });
  const css = `
.tl{list-style:none;margin:0;padding:0}
.tl li{position:relative;padding:0 0 0 3.75rem;min-height:clamp(14rem,42vh,22rem)}
.tl h3{font-size:1.25rem;margin:0;padding-top:.55rem}
.tl .ph{display:block;height:.75rem;border-radius:4px;background:var(--soft);margin:.7rem 0 0;max-width:22rem}.tl .ph.short{max-width:14rem}
.tl .dot{position:absolute;left:0;top:0;width:2.75rem;height:2.75rem;overflow:visible}
.tl .dot circle{fill:var(--mat)}
.tl .dot path{fill:none;stroke:var(--ink);stroke-width:2.6;stroke-linecap:round}
.tl .seg{position:absolute;left:calc(1.375rem - 12px);top:2.75rem;bottom:0;width:24px;height:calc(100% - 2.75rem)}
.tl .seg path{fill:none;stroke:var(--ink);stroke-width:3;stroke-linecap:butt;stroke-dasharray:1 1;stroke-dashoffset:0}
.pindrop{view-timeline:--plan block}
.lead{height:40vh}
@supports (animation-timeline: view()) {
 @media (prefers-reduced-motion:no-preference) {
  .tl .seg path{animation:draw linear both;animation-timeline:--seg;animation-range:cover 50vh cover calc(100% - 50vh)}
  .tl .seg{view-timeline:--seg block}
  .tl .dot{animation:pop linear both;animation-timeline:view();animation-range:cover 30% cover 50%}
  .pindrop .pin{animation:drop linear both;animation-timeline:--plan;animation-range:cover calc(12% + var(--i) * 4%) cover calc(20% + var(--i) * 4%)}
  .pindrop .mk.on-pin{animation:dropmk linear both;animation-timeline:--plan;animation-range:cover calc(12% + var(--i) * 4%) cover calc(20% + var(--i) * 4%)}
 }
}
@keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes pop{from{opacity:.25;scale:.55}to{opacity:1;scale:1}}
@keyframes drop{from{transform:translateY(-46px);opacity:0}to{transform:translateY(0);opacity:1}}
@keyframes dropmk{from{translate:0 -46px;opacity:0}to{translate:0 0;opacity:1}}
`;
  const body = `<h1>Proof 4: Scroll draw-on</h1>
<h2>Timeline</h2>
<div class="lead" aria-hidden="true"></div>
<ol class="tl">${items}</ol>
<h2>Pins drop on the plan</h2>
<div class="lead" aria-hidden="true"></div>
${figure(plan, { cls: 'pindrop' })}
<div class="lead" aria-hidden="true"></div>`;
  write('draw-on/index.html', shell({ title: 'Proof 4: Scroll draw-on', css, body }));
  return { segs };
}

export async function build(ctx, helpers) {
  const p4 = proof4(ctx);
  if (process.argv.includes('--verify')) console.error('proof 4 segments per drawn path:', p4.segs.join(', '));
  const m = await import('./build-p5.mjs').catch((e) => (e.code === 'ERR_MODULE_NOT_FOUND' ? null : Promise.reject(e)));
  if (m) await m.build(ctx, helpers);
}
