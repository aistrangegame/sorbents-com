// Proofs 2 and 4 (built from scenes) and the proofs index. Called by build.mjs.
import { seedFor } from './lib/inked.mjs';

// a seeded irregular blob around (cx, cy): the oil stain. Deterministic, no runtime randomness.
function blob(cx, cy, rx, ry, seed, n = 14) {
  let s = seed;
  const rnd = () => ((s = Math.imul(48271, s) % 2147483647) & 2147483647) / 2147483647;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, k = 0.82 + rnd() * 0.3;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  // closed Catmull-Rom -> cubic Bezier
  const f = (v) => Math.round(v * 10) / 10;
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + 'Z';
}

const DROP = 'M0 -31C-3 -22 -12 -13 -12 -5A12 12 0 0 0 12 -5C12 -13 3 -22 0 -31Z';
const RAIN = 'M0 -22C-2 -15 -8 -9 -8 -4A8 8 0 0 0 8 -4C8 -9 2 -15 0 -22Z';
const WISP = 'M0 0c-6 -7 6 -12 0 -19s6 -12 0 -19';

// the one tiny observer every motion proof uses: adds .go once when the piece is on screen
export const observer = `<script>document.documentElement.classList.add('js');</script>`;
export const goOnView = (sel) => `<script>
(() => {
  const els = document.querySelectorAll('${sel}');
  if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('go')); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('go'); io.unobserve(e.target); } }),
    { threshold: 0, rootMargin: '0px 0px -25% 0px' });
  els.forEach((e) => io.observe(e));
  document.querySelectorAll('[data-replay]').forEach((b) => b.addEventListener('click', () => {
    const t = document.querySelector(b.dataset.replay);
    t.classList.add('go');
    t.getAnimations({ subtree: true }).forEach((a) => { a.cancel(); a.play(); });
  }));
})();
</script>`;

function proof2({ scenes, render, read, write, shell, figure }) {
  const sc = read('scenes/outdoor-mat-section.json');
  const id = sc.id, oilSeed = seedFor(sc.seed, 'oil-stain');
  // svg y = 300 - section y. Top surface 172, top layer 172-184, centre 184-218, bottom 218-228.
  const extra = `
<defs>
 <pattern id="${id}-fibre" width="9" height="7" patternUnits="userSpaceOnUse"><path d="M0 2l6 1.5M4 5.5l5 -1.2" class="fibre"/></pattern>
 <clipPath id="${id}-cc"><rect x="18" y="163.5" width="324" height="43"/></clipPath>
 <clipPath id="${id}-tc"><rect x="18" y="138" width="324" height="23.5"/></clipPath>
 <mask id="${id}-om" maskUnits="userSpaceOnUse" x="0" y="0" width="360" height="300"><ellipse class="a grow-oil" cx="130" cy="185" rx="78" ry="22" fill="#fff"/></mask>
 <mask id="${id}-wm" maskUnits="userSpaceOnUse" x="0" y="0" width="360" height="300"><ellipse class="a grow-water" cx="256" cy="150" rx="84" ry="22" fill="#fff"/></mask>
</defs>
<rect x="18" y="163.5" width="324" height="43" fill="url(#${id}-fibre)"/>
<g clip-path="url(#${id}-cc)"><g mask="url(#${id}-om)"><path class="oil stain" d="${blob(130, 185, 62, 16, oilSeed)}"/></g></g>
<path class="oil a trace" d="M124 147h12l-2 14h-8z"/>
<g class="a water-all"><g mask="url(#${id}-wm)">
 <g clip-path="url(#${id}-tc)"><rect class="water soak" x="184" y="146" width="144" height="16"/></g>
 <path class="water film" d="M186 146.5C216 135 296 135 326 146.5Z"/>
</g></g>
<g transform="translate(228 136)"><path class="a wisp" style="--t:2.7s" d="${WISP}"/></g>
<g transform="translate(256 130)"><path class="a wisp" style="--t:3s" d="${WISP}"/></g>
<g transform="translate(284 136)"><path class="a wisp" style="--t:3.3s" d="${WISP}"/></g>
<g transform="translate(130 149)"><path class="a drop oil" style="--t:0s;--d:.85s" d="${DROP}"/></g>
<g transform="translate(222 149)"><path class="a drop water" style="--t:.25s" d="${RAIN}"/></g>
<g transform="translate(256 149)"><path class="a drop water" style="--t:.45s" d="${RAIN}"/></g>
<g transform="translate(290 149)"><path class="a drop water" style="--t:.65s" d="${RAIN}"/></g>`;
  const r = render(sc, { extra });
  const css = `
.inked .fibre{fill:none;stroke:var(--mat-s);stroke-width:1.1;stroke-linecap:round;opacity:.7}
.inked .stain{opacity:.92}
.inked .trace{opacity:.6}
.inked .water-all{opacity:0}
.inked .water.soak{opacity:.8}.inked .water.film{opacity:.9}
.inked .wisp{fill:none;stroke:var(--water);stroke-width:2.8;stroke-linecap:round;opacity:0}
.inked .drop{opacity:0}
.inked .a{transform-box:fill-box}
.replay{display:none;min-height:48px;font:inherit;font-weight:600;border:0;border-radius:8px;background:var(--ink);color:var(--paper);padding:0 1.25rem;margin-top:.5rem}
@media (prefers-reduced-motion:no-preference){
 .js .replay{display:inline-block}
 .js .take .a{animation:var(--k) var(--d,1s) var(--e,ease) var(--t,0s) 1 both;animation-play-state:paused}
 .js .take.go .a{animation-play-state:running}
 .js .take .drop{--k:fall;--d:.75s;--e:cubic-bezier(.55,0,1,.45);transform-origin:50% 100%}
 .js .take .grow-oil{--k:grow;--d:1.5s;--t:.8s;--e:cubic-bezier(.16,1,.3,1);transform-origin:center}
 .js .take .trace{--k:appear;--d:.3s;--t:.7s}
 .js .take .grow-water{--k:grow;--d:.7s;--t:.95s;--e:cubic-bezier(.16,1,.3,1);transform-origin:center}
 .js .take .water-all{--k:evaporate;--d:4s;--t:.95s;--e:linear}
 .js .take .wisp{--k:rise;--d:1.9s;--e:cubic-bezier(.22,.61,.36,1)}
}
@keyframes fall{0%{transform:translateY(-112px);opacity:1}86%{transform:translateY(0);opacity:1}100%{transform:translateY(0) scale(1.6,.35);opacity:0}}
@keyframes grow{from{transform:scale(.04)}}
@keyframes appear{from{opacity:0}}
@keyframes evaporate{0%{opacity:0}12%{opacity:1}40%{opacity:1}100%{opacity:0}}
@keyframes rise{0%{opacity:0;transform:translateY(0)}35%{opacity:.85}100%{opacity:0;transform:translateY(-30px)}}
`;
  const body = `<h1>Proof 2: Take-in, outdoor mat</h1>
<p><span class="swatch" aria-hidden="true"></span> Mat</p>
<div class="spacer" aria-hidden="true"></div>
<div class="take" id="take">${figure(r)}<button class="replay" type="button" data-replay="#take">Play again</button></div>`;
  write('take-in/index.html', shell({ title: 'Proof 2: Take-in, outdoor mat', css: css + '.spacer{height:0}', head: observer, body, scripts: goOnView('.take') }));
  return r;
}

export async function build(ctx) {
  proof2(ctx);
  const m4 = await import('./build-p4.mjs').catch((e) => (e.code === 'ERR_MODULE_NOT_FOUND' ? null : Promise.reject(e)));
  if (m4) await m4.build(ctx, { observer, goOnView });
}
