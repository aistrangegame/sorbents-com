// Proof 5: type and router. (a) type specimen, (b) "what spilled, where" router on CSS :has(), (c) scripts-off quote block.
// Also writes the proofs index.
import { readFileSync } from 'node:fs';

const TABLER = '/home/claude/sorbents/open-walk/clones/tabler-icons/icons/outline/';
const ICONS = ['barrel', 'droplet', 'train', 'cloud-rain', 'building-factory-2', 'hospital']; // the reader's exact Tabler names

function sprite() {
  // build-time read of Tabler's own files (tabler-icons 3.59.0, e38c1c2, MIT: LICENSE-tabler-icons.txt beside this page)
  const sym = ICONS.map((n) => {
    let src;
    try { src = readFileSync(TABLER + n + '.svg', 'utf8'); } catch { return ''; }
    const inner = src.slice(src.indexOf('>', src.indexOf('<svg')) + 1, src.lastIndexOf('</svg>')).replace(/\s*\n\s*/g, '').replace(/ \/>/g, '/>');
    return `<symbol id="i-${n}" viewBox="0 0 24 24">${inner}</symbol>`;
  }).join('');
  return `<!-- Icons: Tabler Icons 3.59.0, MIT License, Copyright (c) 2020-2026 Pawel Kuna. See LICENSE-tabler-icons.txt --><svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">${sym}</svg>`;
}
const icon = (n) => `<svg class="ic" aria-hidden="true" focusable="false"><use href="#i-${n}"/></svg>`;

// Placeholder mapping from the checked facts handed to this proof; the real one comes from the Products table.
const SPILLS = [{ v: 'oil', label: 'Oil', icon: 'barrel' }, { v: 'fluids', label: 'Water and other fluids', icon: 'droplet' }];
const PLACES = [{ v: 'rail', label: 'Railroad track', icon: 'train' }, { v: 'outdoor', label: 'Outdoors', icon: 'cloud-rain' },
  { v: 'plant', label: 'Plant floor', icon: 'building-factory-2' }, { v: 'clinic', label: 'Clinic floor', icon: 'hospital' }];
const PRODUCTS = [
  { code: 'W-281', name: 'Ultra Heavy Duty mat', spills: ['oil'], places: ['rail', 'outdoor'], facts: ['Rolls 19, 29 or 58&nbsp;in × 80&nbsp;ft', 'Made in USA'] },
  { code: 'W-401', name: 'Surgical mat', spills: ['fluids'], places: ['clinic'], facts: ['Leakproof: a spill is held on the mat', 'Made in USA'] },
  { code: 'Socks', name: 'Absorbent socks', spills: ['oil', 'fluids'], places: ['outdoor', 'plant'], facts: ['3 × 42&nbsp;in, to ring a spill', 'Made in USA'] },
];

const QUOTE_BODY = ['What spills, and where:', 'Product or part number you use now:', 'How much:', 'Name:', 'Company:', 'Phone:', 'Country:', 'Zip or postal code:']
  .map((l) => l + '\r\n\r\n').join('');
const mailto = `mailto:info@supabsorb.com?subject=${encodeURIComponent('Quote request')}&body=${encodeURIComponent(QUOTE_BODY)}`;

function routerCss() {
  let css = '@supports selector(:has(*)) {\n';
  for (const s of SPILLS) css += ` .router:has([name=spill][value=${s.v}]:checked) .card:not(.ask):not([data-spills~=${s.v}]){display:none}\n`;
  for (const p of PLACES) css += ` .router:has([name=place][value=${p.v}]:checked) .card:not(.ask):not([data-places~=${p.v}]){display:none}\n`;
  // never empty: the quote card is always in the list; for a pair no product serves, it moves to the top and takes the accent
  const empty = [];
  for (const s of SPILLS) for (const p of PLACES) if (!PRODUCTS.some((x) => x.spills.includes(s.v) && x.places.includes(p.v))) empty.push([s.v, p.v]);
  if (empty.length) css += empty.map(([s, p]) => ` .router:has([value=${s}]:checked):has([value=${p}]:checked) .ask`).join(',\n') + '{order:-1;border-color:var(--mat);box-shadow:inset 0 0 0 2px var(--mat)}\n';
  css += ' .opt:has(input:checked){border-color:var(--ink);background:var(--soft)}\n .opt:has(input:focus-visible){outline:3px solid var(--ink);outline-offset:2px}\n}\n';
  return { css, empty };
}

function proof5({ write, shell }) {
  const { css: rcss, empty } = routerCss();
  const fontCss = `
@font-face{font-family:"Atkinson Next";src:url(fonts/atkinson-next-var-sub.woff2) format("woff2");font-weight:200 800;font-display:swap}
@font-face{font-family:"Atkinson Fallback";src:local("Arial"),local("ArialMT"),local("Liberation Sans"),local("Helvetica");size-adjust:99.97%;ascent-override:98.43%;descent-override:31.61%;line-gap-override:0%}
@font-face{font-family:"Barlow SC";src:url(fonts/barlow-semicondensed-600-sub.woff2) format("woff2");font-weight:600;font-display:swap}
@font-face{font-family:"Barlow Fallback";src:local("Arial Bold"),local("Arial-BoldMT"),local("Liberation Sans Bold"),local("Helvetica Bold");font-weight:600;size-adjust:81.82%;ascent-override:122.22%;descent-override:24.44%;line-gap-override:0%}
@supports (font: -apple-system-body) and (-webkit-touch-callout: default){html{font:-apple-system-body}}
body{font-family:"Atkinson Next","Atkinson Fallback",system-ui,sans-serif;font-size:1.25rem;line-height:1.5}
h1,h2,h3,.code,th,.spec-h1{font-family:"Barlow SC","Barlow Fallback",system-ui,sans-serif;font-weight:600;font-synthesis:none;letter-spacing:.005em}
h1,.spec-h1{font-size:2.25rem;line-height:1.1}.spec-h1{margin:0}h2{font-size:1.75rem;line-height:1.15;margin-top:3rem}h3{font-size:1.4rem;line-height:1.2;margin:.1rem 0 .5rem}
.sub{font-family:inherit;font-size:1rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;margin:2rem 0 .5rem;color:var(--ink)}
table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}
caption{text-align:left;font-weight:700;padding-bottom:.5rem}
th,td{text-align:left;padding:.55rem .5rem;border-bottom:2px solid var(--soft);vertical-align:top}
th{font-size:1.1rem;border-bottom-color:var(--ink)}
td.num{white-space:nowrap}caption .code{display:inline;font-size:1.3rem}
.tablewrap{overflow-x:auto}
.code{font-size:1.25rem;color:var(--mat-s);margin:0}
@media (prefers-color-scheme:dark){.code{color:var(--mat-t)}}
.card{border:2px solid var(--line);border-radius:12px;padding:1rem 1.1rem 1.1rem;background:var(--paper);display:flex;flex-direction:column}
.card ul{margin:0 0 1rem;padding-left:1.2rem}.card li{margin:.2rem 0}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;min-height:48px;padding:.5rem 1.1rem;border-radius:8px;background:var(--ink);color:var(--paper);font-weight:700;text-decoration:none;margin-top:auto;align-self:flex-start}
.btn:focus-visible,.opt:focus-within{outline:3px solid var(--ink);outline-offset:2px}
fieldset{border:0;margin:0 0 1.25rem;padding:0;min-width:0}
legend{font-family:"Barlow SC","Barlow Fallback",system-ui,sans-serif;font-weight:600;font-size:1.4rem;margin-bottom:.5rem;padding:0}
.opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:.5rem}
.opt{display:flex;align-items:center;gap:.75rem;min-height:56px;padding:.5rem .9rem;border:2px solid var(--line);border-radius:10px;cursor:pointer}
.opt input{width:1.5rem;height:1.5rem;margin:0;flex:none;accent-color:var(--ink)}
.ic{width:30px;height:30px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.results{display:grid;gap:.75rem;grid-template-columns:repeat(auto-fill,minmax(min(100%,16rem),1fr));margin-top:1rem}
.ask{border-style:dashed}
.quote{border:2px solid var(--ink);border-radius:12px;padding:1.1rem}
.quote p{margin:.25rem 0 .9rem}
.ph-line{font-style:italic}
.mail{word-break:break-word}
`;
  const opt = (name, o, checked) => `<label class="opt"><input type="radio" name="${name}" value="${o.v}"${checked ? ' checked' : ''}>${o.icon ? icon(o.icon) : ''}<span>${o.label}</span></label>`;
  const card = (p) => `<article class="card" data-spills="${p.spills.join(' ')}" data-places="${p.places.join(' ')}"><p class="code">${p.code}</p><h3>${p.name}</h3><ul>${p.facts.map((f) => `<li>${f}</li>`).join('')}</ul><a class="btn" href="#quote">Ask for a quote</a></article>`;
  const body = `${sprite()}
<h1>Proof 5: Type and router</h1>

<h2>5a. Type</h2>
<p class="sub">Heading</p>
<p class="spec-h1">Plants, shops and warehouses</p>
<p class="sub">Paragraph</p>
<p>The outdoor mat has three layers: a UV top, a meltblown centre that holds oil while collected rainwater evaporates, and an impermeable bottom.</p>
<p class="sub">Spec table</p>
<div class="tablewrap" role="region" aria-labelledby="t281" tabindex="0"><table>
<caption id="t281"><span class="code">W-281</span> rolls</caption>
<thead><tr><th scope="col">Width</th><th scope="col">Length</th><th scope="col">Holds</th></tr></thead>
<tbody>
<tr><td class="num">19&nbsp;in</td><td class="num">80&nbsp;ft</td><td>–</td></tr>
<tr><td class="num">29&nbsp;in</td><td class="num">80&nbsp;ft</td><td>–</td></tr>
<tr><td class="num">58&nbsp;in</td><td class="num">80&nbsp;ft</td><td>39&nbsp;gal per 58&nbsp;in × 80&nbsp;ft roll</td></tr>
</tbody></table></div>
<p class="sub">Product card</p>
<div style="max-width:22rem">${card(PRODUCTS[0])}</div>

<h2>5b. What spilled, where</h2>
<div class="router">
<fieldset><legend>What spilled</legend><div class="opts">${opt('spill', { v: 'any', label: 'Any' }, true)}${SPILLS.map((o) => opt('spill', o)).join('')}</div></fieldset>
<fieldset><legend>Where</legend><div class="opts">${opt('place', { v: 'any', label: 'Any' }, true)}${PLACES.map((o) => opt('place', o)).join('')}</div></fieldset>
<div class="results">${PRODUCTS.map(card).join('')}<article class="card ask"><p class="code">Quote</p><h3>Ask for a quote</h3><a class="btn" href="#quote">Ask for a quote</a></article></div>
</div>

<h2 id="quote">5c. Quote, scripts off</h2>
<div class="quote">
<p><a class="btn mail" href="${mailto}">Email info@supabsorb.com</a></p>
<p>Phone: <span class="ph-line">number to come</span></p>
</div>`;
  write('type-router/index.html', shell({
    title: 'Proof 5: Type and router', css: fontCss + rcss,
    head: '<link rel="preload" href="fonts/atkinson-next-var-sub.woff2" as="font" type="font/woff2" crossorigin>\n', body,
  }));
  return { empty };
}

function index({ write, shell }) {
  const items = [
    ['inked/', 'Proof 1: Inked plans'], ['inked/compare.html', 'Proof 1: Roughness and stroke compared'],
    ['take-in/', 'Proof 2: Take-in, outdoor mat'], ['field/', 'Proof 3: Absorption field'],
    ['draw-on/', 'Proof 4: Scroll draw-on and pin drop'], ['type-router/', 'Proof 5: Type and router'],
  ];
  const body = `<h1>Open walk proofs</h1><ul class="list">${items.map(([h, t]) => `<li><a href="/proofs/${h}">${t}</a></li>`).join('')}</ul>`;
  write('index.html', shell({ title: 'Open walk proofs', css: '.list{list-style:none;padding:0;margin:0;display:grid;gap:.5rem}.list a{display:flex;align-items:center;min-height:48px;font-weight:600}', body }).replace('<a class="back" href="/proofs/">All proofs</a>\n', ''));
}

export async function build(ctx) {
  const r = proof5(ctx);
  if (process.argv.includes('--verify')) console.error('router pairs with no product (quote card leads):', r.empty.map((x) => x.join('+')).join(', '));
  index(ctx);
}
