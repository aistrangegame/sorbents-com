// V2 · The datasheet come alive — builds Home, Rag Rug (W-278) and Railroad from the Sorbents base snapshot.
// node public/v/v2/_build/build.mjs
// Truth by construction: every number on a page comes through F() (a Facts row whose Verdict is Holds) or a
// Products field, with the record id written beside it as an HTML comment. A Facts row that is not Holds
// stops the build, and so does a quoted reason that is not inside its Facts claim. Words: only Facts,
// Products, Industries, map.md, the Recognition Document and the score's labels; anything else is an honest
// slot "[words to come: ...]".
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { render } from './inked.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(HERE, '..');
const DATA = '/home/claude/sorbents/data';
const TABLER = '/home/claude/sorbents/open-walk/clones/tabler-icons/icons/outline';
const J = (f) => JSON.parse(fs.readFileSync(path.join(DATA, f), 'utf8'));
const products = J('products.json'), facts = J('facts.json'), industries = J('industries.json'), room = J('data-room.json');
const FX = Object.fromEntries(facts.map((r) => [r.id, r.fields]));
const PX = Object.fromEntries(products.map((r) => [r.fields['W-number'], { id: r.id, ...r.fields }]));
const IX = Object.fromEntries(industries.map((r) => [r.fields.Industry, { id: r.id, ...r.fields }]));
const used = { facts: new Set(), products: new Set(), industries: new Set(), room: new Set() };

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function F(id) {
  const f = FX[id];
  if (!f) throw new Error(`Facts ${id} missing`);
  if (f.Verdict !== 'Holds') throw new Error(`Facts ${id} is "${f.Verdict}", not Holds: build stopped`);
  used.facts.add(id); return f;
}
const cf = (id) => { F(id); return `<!-- Facts ${id} -->`; };
const cp = (w, field) => { const p = PX[w]; if (!p) throw new Error(w); used.products.add(p.id); return `<!-- Products ${p.id} ${w} · ${field} -->`; };
const PR = (w, field) => { const p = PX[w]; used.products.add(p.id); const v = p[field]; if (v == null) throw new Error(`${w} has no ${field}`); return v; };
const ci = (name) => { const i = IX[name]; used.industries.add(i.id); return `<!-- Industries ${i.id} ${name} -->`; };
const quote = (id, part) => { const c = F(id).Claim; if (!c.includes(part)) throw new Error(`"${part}" not in Facts ${id}`); return part; };
const slot = (what) => `<span class="slot">[words to come: ${esc(what)}]</span>`;
const pslot = (what) => `<p class="slot">[words to come: ${esc(what)}]</p>`;
const nb = (s) => esc(s).replace(/ (in|ft|gal|L|oz|mm|m|cm|%|lb|mil|weeks)\b/g, '&nbsp;$1').replace(/ × /g, '&nbsp;×&nbsp;');
const inch = (n) => `${Math.round(n * 25.4)} mm`;
const feet = (n) => `${(n * 0.3048).toFixed(1)} m`;
const gal = (n) => `${(n * 3.78541).toFixed(1).replace(/\.0$/, '')} L`;

// ---------------------------------------------------------------------------------- icons
const TAB = ['phone', 'mail', 'file-text', 'download', 'arrow-up-right', 'message-circle', 'clock', 'train', 'cloud-rain', 'building-factory-2', 'hospital', 'walk', 'printer', 'flag'];
const sym = TAB.map((n) => {
  const s = fs.readFileSync(path.join(TABLER, n + '.svg'), 'utf8');
  const inner = s.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<path stroke="none" d="M0 0h24v24H0z" fill="none"\s*\/>/, '');
  return `<symbol id="i-${n}" viewBox="0 0 24 24">${inner.trim()}</symbol>`;
}).join('');
const LQ = { // our drawn liquids on Tabler's 24 grid; liquid colours on liquids only
  oil: `<svg class="lq" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3c-3 4.6-6 8-6 11.2a6 6 0 0 0 12 0C18 11 15 7.6 12 3z" fill="var(--oil)" stroke="var(--fg)" stroke-width="1.6"/></svg>`,
  water: `<svg class="lq" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3c-3 4.6-6 8-6 11.2a6 6 0 0 0 12 0C18 11 15 7.6 12 3z" fill="var(--water)" stroke="var(--fg)" stroke-width="1.6"/><path d="M9.2 14.5a2.8 2.8 0 0 0 2.4 2.6" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  chemical: `<svg class="lq" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" fill="none" stroke="var(--fg)" stroke-width="1.8" stroke-linejoin="round"/><path d="M7.4 15h9.2l1.9 3.4a1 1 0 0 1-.9 1.6H6.4a1 1 0 0 1-.9-1.6z" fill="#D9B310"/></svg>`,
  fluids: `<svg class="lq" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3c-3 4.6-6 8-6 11.2a6 6 0 0 0 12 0C18 11 15 7.6 12 3z" fill="#7A3B2A" stroke="var(--fg)" stroke-width="1.6"/><path d="M12 11.5v5M9.5 14h5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  universal: `<svg class="lq" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 4c-2 3-4 5.3-4 7.4a4 4 0 0 0 8 0C12 9.3 10 7 8 4z" fill="var(--oil)" stroke="var(--fg)" stroke-width="1.4"/><path d="M16 9c-2 3-4 5.3-4 7.4a4 4 0 0 0 8 0C20 14.3 18 12 16 9z" fill="var(--water)" stroke="var(--fg)" stroke-width="1.4"/></svg>`,
};
const ic = (n, cls = 'ic') => `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#i-${n}"/></svg>`;
const sprite = `<!-- Icons: Tabler Icons (MIT, Copyright (c) 2020-2026 Pawel Kuna; LICENSE-tabler-icons.txt). Liquids drawn on its 24 grid. --><svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><style>symbol *{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}</style></defs>${sym}</svg>`;

// ---------------------------------------------------------------------------------- photos (Goose originals, logo-free; data/photos.json)
const pic = (k, alt, cls = '', sizes = '(min-width:56rem) 40vw, 100vw', eager = false) =>
  `<picture><source type="image/webp" srcset="{R}img/${k}-480.webp 480w, {R}img/${k}-960.webp 960w" sizes="${sizes}"><img class="${cls}" src="{R}img/${k}-960.jpg" alt="${esc(alt)}" width="960" height="960"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"></picture>`;
const PHOTO = { // alt says what the photo proves
  'W-278': ['w278-oil-pour', 'Black oil poured onto the Rag Rug soaks into its grey recycled-fibre top.'],
  'W-281': ['w281-oil-pour', 'Black oil poured onto the dark top of the track mat pools and soaks in.'],
  'W-280': ['w280-oil-pour', 'Black oil poured onto the StickyBack mat soaks into its top.'],
  'W-282': ['w282-oil-pour', 'Black oil poured onto the dark top of the BSM barrier mat soaks in.'],
  'W-393': ['w393-oil-pour', 'Oil poured onto a grey dimpled meltblown pad soaks in.'],
};

// ---------------------------------------------------------------------------------- key numbers and the reason per mat (Facts Holds only)
// cell: [label, value, unit, per, condition, factId, metric]
const KEY = {
  'W-281': { name: 'Ultra Heavy Duty track mat', why: ['recHGKUgOgaoWxwnJ', 'a meltblown centre that holds oil while rainwater evaporates'], cells: [
    ['Holds', '39', 'gal', 'per 58 in × 80 ft roll', null, 'recHGKUgOgaoWxwnJ', gal(39)],
    ['Holds', '20', 'gal', 'per 29 in × 80 ft roll', null, 'recHGKUgOgaoWxwnJ', gal(20)],
    ['Factor', '9', '', 'absorbency factor', null, 'recHGKUgOgaoWxwnJ'],
    ['Layers', '3', '', 'UV top, meltblown centre, impermeable bottom', null, 'recHGKUgOgaoWxwnJ']] },
  'W-490': { name: 'Track mat without barrier', why: ['recObMq35ng2XcHaf', 'a meltblown centre that traps oil and lets rainwater evaporate'], cells: [
    ['Layers', '2', '', 'UV-protected top over a meltblown centre', null, 'recObMq35ng2XcHaf'],
    ['Roll', '58', 'in', '× 80 ft, to fit between the rails', null, 'recObMq35ng2XcHaf', inch(58)],
    ['Holds', null, '', 'its own capacity, held for Sid', null, null]] },
  'W-280': { name: 'StickyBack anti-slip mat', why: ['recGdGyUEAKNPgGSG', 'takes foot and forklift traffic'], cells: [
    ['Holds', '12', 'gal', 'up to, per 36 in × 100 ft roll', null, 'recGdGyUEAKNPgGSG', gal(12)],
    ['Recycled', '80', '%', 'recycled content', null, 'recGdGyUEAKNPgGSG'],
    ['TCOF', '0.80', '', 'tested to NFSI 101-C High Traction (2022)', 'NFSI 101-C (2022)', 'recfVe8voCW0y7pux'],
    ['Lasts', '16', 'weeks', 'designed to last up to', null, 'recGdGyUEAKNPgGSG']] },
  'W-282': { name: 'BSM barrier spill mat', why: ['recFEGeHLWSHpWGap', 'for heavy foot, forklift and vehicle traffic'], cells: [
    ['Holds', '25', 'gal', 'per 36 in × 100 ft roll', 'ASTM F726 protocol', 'recFEGeHLWSHpWGap', gal(25)],
    ['Factor', '8.0', '', 'absorbency factor', 'ASTM F726 protocol', 'recFEGeHLWSHpWGap'],
    ['Recycled', '55', '%', 'recycled content', null, 'recFEGeHLWSHpWGap'],
    ['Backing', '3', 'mil', 'impermeable non-skid barrier', null, 'recFEGeHLWSHpWGap']] },
  'W-393': { name: 'Universal meltblown pads and rolls', why: ['receFmBNdFyU3z2MQ', 'The 15 x 18 in universal pad is our most popular universal sorbent.'], cells: [
    ['Holds', '20.6', 'gal', 'per box of 100 15 × 18 in pads', null, 'recU50c0Fdy33Nwit', gal(20.6)],
    ['Holds', '29.6', 'gal', 'per 15 in × 150 ft roll', null, 'recU50c0Fdy33Nwit', gal(29.6)],
    ['Holds', '50.5', 'gal', 'per 30 in × 150 ft roll', null, 'recU50c0Fdy33Nwit', gal(50.5)]] },
  'W-278': { name: 'Rag Rug', why: ['recDPgHJQIyAb580H', 'densifies under load rather than tearing'], cells: [
    ['Recycled', '90', '%', 'recycled content', null, 'recvX1YtluW3LGLxs'],
    ['Holds', null, '', 'capacity per roll size, held until a test report', null, null],
    ['Origin', 'Canada', '', 'Made in Canada', null, 'rec3BvuOXAatAIaxF']] },
  'W-401': { name: 'StickyBack surgical mat', why: ['recEbwWhChBZemX9E', 'for operating rooms, surgical centers, veterinary clinics, scrub sinks and laboratories'], cells: [
    ['Holds', '95', 'L', 'up to, per roll', null, 'recEbwWhChBZemX9E'],
    ['Holds', '3', 'L', 'per 31 × 40 in pad', null, 'recEbwWhChBZemX9E'],
    ['Recycled', '51', '%', 'or more recycled', null, 'recEbwWhChBZemX9E']] },
  'W-649': { name: 'Non-skid surgical mat', why: ['recHkhzCKdnx5faum', 'held in place by a non-skid backing, no adhesive'], cells: [
    ['Holds', '95', 'L', 'up to, per 31 in × 100 ft roll', null, 'recHkhzCKdnx5faum'],
    ['Holds', '3', 'L', 'up to, per 31 × 40 in pad', null, 'recHkhzCKdnx5faum']] },
  'W-445': { name: 'Oil-only pads', why: ['recobSxWhL3axgWnM', 'soak up oil and repel water, and float even when full'], cells: [
    ['Pad', '15 × 19', 'in', 'medium and heavy weight, pads and rolls', null, 'recobSxWhL3axgWnM'],
    ['Holds', null, '', 'gallons per box, held for Sid', null, null]] },
  'W-446': { name: 'Hazmat pads', why: ['recho6Fs3dXrfxhpv', 'for aggressive chemicals and unknown liquids'], cells: [
    ['Holds', '29.1', 'gal', 'up to, per box of 100 heavyweight 15 × 19 in pads', null, 'recho6Fs3dXrfxhpv', gal(29.1)],
    ['Holds', '24.7', 'gal', 'per box of 100 midweight pads', null, 'recho6Fs3dXrfxhpv', gal(24.7)]] },
  'W-428': { name: 'Universal barrier mat', why: ['recDC8CEP5UA4pdkm', 'soaks up oil and water-based fluids at the same time'], cells: [
    ['Holds', null, '', 'its own numbers, held for Sid', null, null]] },
  'W-618': { name: 'Lite weight universal pads', why: ['rec0Vd1agwdZhzhCr', 'for small leaks and routine maintenance'], cells: [
    ['Pad', '15 x 18', 'in', '100 a box', null, 'rec0Vd1agwdZhzhCr']] },
};
const cellHTML = (c) => {
  const [lab, v, u, per, cond, fid, metric] = c;
  if (v == null) return `<div class="cell"><span class="lab">${esc(lab)}</span><span class="per">${slot(per)}</span></div>`;
  return `<div class="cell">${fid ? cf(fid) : ''}<span class="lab">${esc(lab)}</span><span class="num">${nb(v)}${u ? `<span class="u">${esc(u)}</span>` : ''}</span><span class="per">${nb(per)}${metric ? ` <span class="nb">(${nb(metric)})</span>` : ''}</span>` +
    (cond ? `<span class="cond">${esc(cond)}</span>` : cond === '' ? '' : (lab === 'Holds' || lab === 'Factor' ? `<span class="cond none">test method not on record yet</span>` : '')) + `</div>`;
};
const why = (w) => { const [id, part] = KEY[w].why; return `${cf(id)}${esc(quote(id, part))}`; };

// ---------------------------------------------------------------------------------- the router (20 pairs from Products)
const SPILLS = [['oil', 'Oil', ['Oil', 'Universal']], ['water', 'Water', ['Water', 'Universal']], ['chemical', 'Chemical', ['Aggressive chemicals', 'Non-aggressive chemicals']], ['fluids', 'Fluids', ['Bodily fluids']]];
const PLACES = [['shop', 'Shop floor', ['Shop floor', 'Vehicle traffic'], 'building-factory-2'], ['walkway', 'Walkway', ['Walkway'], 'walk'], ['track', 'Track', ['Track'], 'train'], ['ground', 'Ground', ['Outdoor ground', 'On water'], 'cloud-rain'], ['clinic', 'Clinic', ['Operating room'], 'hospital']];
function answer(s, p) {
  const cat = SPILLS.find((x) => x[0] === s)[2], pl = PLACES.find((x) => x[0] === p)[2];
  const c = products.map((r) => r.fields).filter((f) => (f['What it catches'] || []).some((x) => cat.includes(x)) && (f['Where it goes'] || []).some((x) => pl.includes(x)));
  const score = (f) => (f.Status === 'Live' ? 4 : 0) + ((f['What it catches'] || []).includes(cat[0]) ? 2 : 0) + ((f['Where it goes'] || []).includes(pl[0]) ? 1 : 0) + (KEY[f['W-number']]?.cells.some((x) => x[1] != null && x[0] === 'Holds') ? 1 : 0);
  return c.sort((a, b) => score(b) - score(a)).slice(0, 2).map((f) => f['W-number']);
}
const PAIRS = []; for (const [s] of SPILLS) for (const [p] of PLACES) PAIRS.push([s, p, answer(s, p)]);
const pageFor = { 'W-278': 'rag-rug/', 'W-281': 'railroad/#w-281' };

// ---------------------------------------------------------------------------------- shared chrome
const MAIL = 'info@supabsorb.com'; // recognition-document.md, Content manifest (Mail)
const mailto = (subj) => `mailto:${MAIL}?subject=${encodeURIComponent(subj)}`;
const WAZ = 'https://wazoodle.com/'; // the listing URL per W-number arrives with the launch blocker (map.md)
function head(title, R, extra = '') {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${esc(title)}</title>
<link rel="preload" href="${R}fonts/atkinson-next-var-sub.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${R}tokens.css">
<link rel="stylesheet" href="${R}v2.css">
<script>document.documentElement.classList.add('js')</script>
${extra}</head>
<body data-brand="supabsorb">
<a class="skip" href="#main">Skip to content</a>
${sprite}`;
}
function top(R, sheetLeft, sheetRight) {
  return `<header class="wrap">
<div class="sheet"><span><b>Sorbents</b> · SupAbsorb Tech</span><span>${sheetLeft}</span><span>${sheetRight}</span></div>
<div class="top">
<a class="house" href="${R}"><span><strong>Sorbents</strong><small>SupAbsorb Tech</small></span></a>
<nav aria-label="Main"><ul class="menu"><li><a href="${R}#router">Products</a></li><li><a href="${R}railroad/">Industries</a></li><li><a href="${R}#doors">Buy to resell</a></li><li><a class="go" href="${mailto('Quote request')}" data-ev="quote_submitted">Request a quote</a></li></ul></nav>
</div>
</header>`; // menu words: map.md Site-wide
}
const thumb = (subj) => `<nav class="thumb" aria-label="Reach Sid"><ul>
<li><a href="#sid" data-ev="phone_click">${ic('phone')}<span>Call</span></a></li>
<li><a href="mailto:${MAIL}" data-ev="email_click">${ic('mail')}<span>Email</span></a></li>
<li><a class="go" href="${mailto(subj)}" data-ev="quote_submitted">${ic('message-circle')}<span>Quote</span></a></li>
</ul></nav>`;
function sid(R, subj) {
  return `<section class="sec wrap" id="sid" aria-labelledby="sid-h">
<div class="sec-h"><span class="secno">→</span><h2 id="sid-h">Ask Sid</h2></div>
<div class="sid">
<div class="slot-media">[photo coming: Sid, at the mill]</div>
<div>
<p class="promise">${ic('clock')}Sid answers within one business day</p>${cf('recjue6rn1BLmgEon')}
<p>${esc(F('rec3Hwsx6vdIWnQED').Claim)} ${esc(F('recFso5CfxkgqOvNz').Claim)}</p>${cf('rec3Hwsx6vdIWnQED')}${cf('recFso5CfxkgqOvNz')}
<p>${esc(F('recHalAMtrv8Az5E1').Claim)} ${esc(F('recXCrcKxJlPltv5A').Claim)}</p>${cf('recHalAMtrv8Az5E1')}${cf('recXCrcKxJlPltv5A')}
<div class="row"><a class="act" href="${mailto(subj)}" data-ev="quote_submitted">${ic('message-circle')}Request a quote</a><a class="quiet" href="mailto:${MAIL}" data-ev="email_click">${ic('mail')}${MAIL}</a></div>
<p class="small" style="margin-top:.8rem">${slot('phone number as a tap-to-call link, and opening hours')}</p>
</div></div></section>`;
}
function foot(R) {
  return `<footer class="foot wrap">
<div class="cols">
<div><p><b>Sorbents</b> · SupAbsorb Tech</p><p>We take care of the spill, so you can take care of the work.</p><!-- map.md headline --><p><span class="origin">${ic('flag')}${esc(F('recps3wME6NS2lBGp').Claim)}</span></p>${cf('recps3wME6NS2lBGp')}</div>
<div><ul><li><a href="${R}#router">Products</a></li><li><a href="${R}railroad/">Industries</a></li><li><a href="${R}#doors">Buy to resell</a></li><li><a href="${mailto('Quote request')}">Request a quote</a></li></ul></div>
<div><p>AKAS Tex the maker, founded 2007; Wazoodle the sister store where rolls are sold.</p><!-- map.md page 14 -->${cf('recgo7RiCE8yLEduw')}<p>${slot('address, in contact details and footer only')}</p></div>
</div></footer>`;
}
const scripts = (R) => `<script src="${R}v2.js" defer></script></body></html>`;
const fix = (html, R) => html.replaceAll('{R}', R);

// ---------------------------------------------------------------------------------- drawings
const sceneMarkers = (r) => r.markers.map((m) => `<span class="mk" style="left:${m.left}%;top:${m.top}%" aria-hidden="true">${m.n}</span>`).join('');
const labelsList = (r) => `<ol class="labels">${r.markers.map((m) => `<li><span class="n" aria-hidden="true">${m.n}</span><span>${esc(m.label)}</span></li>`).join('')}</ol>`;
const INK = { roughness: 0.8, bowing: 0.6, strokeWidth: 2, multiStroke: false };

function takeHome() { // the same drop: on bare floor it spreads, on the mat it is taken in
  const sc = { id: 'tk', view: 'section', seed: 7311, viewBox: [360, 190], scale: 1, origin: [0, 190], ink: INK,
    alt: 'A drop on bare floor spreads; the same drop on a mat is taken in and held.',
    long: 'A section through a floor. On the left, bare floor: a drop lands and spreads into a wide, thin film. On the right, a mat lies on the floor: the same drop lands and is taken into the mat, where it stays as a stain inside the mat. Mat thickness is drawn larger than true.',
    elements: [
      { id: 'floor', kind: 'rect', at: [0, 0], size: [360, 60], fill: 'floor', ink: 'none' },
      { id: 'floor-line', kind: 'line', from: [0, 60], to: [360, 60], ink: 'light' },
      { id: 'mat-bottom', kind: 'rect', at: [196, 60], size: [150, 8], fill: 'mat s', ink: 'heavy' },
      { id: 'mat-core', kind: 'rect', at: [196, 68], size: [150, 26], fill: 'mat', ink: 'heavy' },
      { id: 'mat-top', kind: 'rect', at: [196, 94], size: [150, 10], fill: 'mat t', ink: 'heavy' },
    ],
    markers: [{ n: 1, at: [86, 84], label: 'Bare floor: the drop spreads' }, { n: 2, at: [300, 128], label: 'On the mat: the drop is taken in and held' }] };
  const extra = `
<clipPath id="tk-cc"><rect x="198" y="96" width="146" height="25"/></clipPath>
<g class="stain"><g clip-path="url(#tk-cc)"><ellipse class="a grow-oil oil" cx="271" cy="104" rx="40" ry="13"/></g></g>
<g><path class="a trace oil" d="M267 86h8v10h-8z"/></g>
<g><ellipse class="a spread oil" cx="86" cy="129" rx="72" ry="3.4"/></g>
<g transform="translate(86 128)"><path class="a drop oil" d="M0 -31C-3 -22 -12 -13 -12 -5A12 12 0 0 0 12 -5C12 -13 3 -22 0 -31Z"/></g>
<g transform="translate(271 85)"><path class="a drop oil" style="--t:.2s" d="M0 -31C-3 -22 -12 -13 -12 -5A12 12 0 0 0 12 -5C12 -13 3 -22 0 -31Z"/></g>`;
  const r = render(sc, { extra });
  return `<div class="take" id="take-home"><figure class="fig"><div class="pic">${r.svg}${sceneMarkers(r)}</div><figcaption>${labelsList(r)}</figcaption></figure><button class="replay quiet" type="button" data-replay="#take-home">Play again</button></div>`;
}

function stackRagRug() { // three drawings, one per layer, each moved whole (Safari rule)
  const layer = (id, fill, n, seed) => render({ id, view: 'axon', seed, viewBox: [360, 92], scale: 1, origin: [20, 82], ink: INK, alt: '', long: '',
    elements: [{ id: 'b', kind: 'box', at: [0, 0, 0], size: [250, n, 120], fill, ink: 'heavy' }] }).svg
    .replace(/ role="img" aria-labelledby="[^"]+"/, ' aria-hidden="true" focusable="false"').replace(/<title[^>]*>.*?<\/title><desc[^>]*>.*?<\/desc>/, '');
  const C = PR('W-278', 'Construction');
  const names = ['Spun-bond PP top (lint-free)', 'High-loft cellulose absorbent core', 'Low-slip base'];
  for (const n of ['spun-bond PP top (lint-free)', 'high-loft cellulose absorbent core', 'low-slip base']) if (!C.includes(n)) throw new Error('layer name not in Products: ' + n);
  return `<figure class="fig stack" id="stack" aria-labelledby="stack-cap">${cp('W-278', 'Construction')}
<div class="layers" role="img" aria-label="The Rag Rug's three layers drawn apart: spun-bond PP top (lint-free), high-loft cellulose absorbent core, low-slip base.">
<div class="layer l1">${layer('rr-top', 'mat t', 10, 4101)}<span class="mk" aria-hidden="true">1</span></div>
<div class="layer l2">${layer('rr-core', 'core', 30, 4102)}<span class="mk" aria-hidden="true">2</span></div>
<div class="layer l3">${layer('rr-base', 'mat s', 8, 4103)}<span class="mk" aria-hidden="true">3</span></div>
</div>
<figcaption id="stack-cap"><ol class="labels">${names.map((n, i) => `<li><span class="n" aria-hidden="true">${i + 1}</span><span>${esc(n)}</span></li>`).join('')}</ol>
<p class="small" style="margin-top:.5rem">Needle-punched 3-layer laminate. Layer thickness drawn larger than true.</p></figcaption>
<div class="stack-ctl"><button class="replay quiet" type="button" data-stack>Part the layers again</button></div>
</figure>`;
}
function railSection() {
  const sc = JSON.parse(fs.readFileSync(path.join(HERE, 'scenes/rail-section.json'), 'utf8'));
  sc.ink = INK;
  const r = render(sc);
  return `<figure class="fig"><div class="pic">${r.svg}${sceneMarkers(r)}</div><figcaption>${labelsList(r)}</figcaption></figure>`;
}
function rainTake() { // proof 2 as built (public/proofs/take-in/), re-inked by our tokens
  const s = fs.readFileSync(path.join(HERE, 'take-in-proof.html'), 'utf8');
  const a = s.indexOf('<div class="take" id="take">'), b = s.indexOf('</div>\n</main>');
  return s.slice(a, b + 6).replace('class="scene "', 'class="fig"').replace(/<button class="replay"/, '<button class="replay quiet"');
}

// ---------------------------------------------------------------------------------- a mat answer card
function matCard(w, R) {
  const k = KEY[w]; const p = PX[w]; used.products.add(p.id);
  const ph = PHOTO[w] ? pic(PHOTO[w][0], PHOTO[w][1], 'ph', '7rem') : `<div class="slot-media">[photo coming]</div>`;
  const href = pageFor[w] ? R + pageFor[w] : null;
  return `<article class="mat">${cp(w, 'Product')}${ph}<div><p class="code">${esc(w)} · SupAbsorb Tech</p><h3>${href ? `<a href="${href}">${esc(p.Product)}</a>` : esc(p.Product)}</h3>
<p class="small" style="margin:0"><b>Why:</b> ${why(w)}</p></div>
<div class="cells">${k.cells.slice(0, 3).map(cellHTML).join('')}</div>
<div class="row"><a class="act" href="${WAZ}" data-ev="wazoodle_click">See price and buy on Wazoodle${ic('arrow-up-right')}</a><a class="quiet" href="${mailto('Pallet quote: ' + w)}" data-ev="quote_submitted">Pallet quote</a>${href ? `<a class="tlink" href="${href}">Spec</a>` : ''}</div>
</article>`;
}

// =================================================================================== HOME
function home() {
  const R = '';
  const strip = `<div class="strip" aria-labelledby="strip-h"><div class="strip-h"><b id="strip-h">The maker, in numbers</b><span>SupAbsorb Tech</span></div><div class="cells">
${cellHTML(['Made in', 'USA', '', 'every product except the Rag Rug', null, 'recps3wME6NS2lBGp'])}
${cellHTML(['Berry', '11', 'products', 'meet the requirements of the Berry Amendment, marked on each spec sheet', null, 'recJX4xrU36ierwTy'])}
${cellHTML(['Recycled', '90', '%', 'up to: Rag Rug 90%, StickyBack 80%, BSM 55%, surgical mat 51% or more', null, 'recvX1YtluW3LGLxs'])}
${cellHTML(['Reply', '1', 'business day', 'Sid answers within one business day', null, 'recjue6rn1BLmgEon'])}
</div></div>`;
  const opts = (name, list, lq) => list.map(([v, lab, , icn]) => `<label class="opt"><input type="radio" name="${name}" value="${v}" id="${name[0]}-${v}"${(name === 'spill' && v === 'oil') || (name === 'place' && v === 'shop') ? ' checked' : ''}>${lq ? LQ[v] : ic(icn)}<span>${lab}</span></label>`).join('');
  const ans = PAIRS.map(([s, p, ws]) => {
    const sl = SPILLS.find((x) => x[0] === s)[1], pl = PLACES.find((x) => x[0] === p)[1];
    const ask = `<div class="ask-card"><h3>Ask Sid</h3><p>${esc(F('recHalAMtrv8Az5E1').Claim)}</p>${cf('recHalAMtrv8Az5E1')}<p class="promise">${ic('clock')}Sid answers within one business day</p><a class="act" href="${mailto(`Quote request: ${sl} on ${pl}`)}" data-ev="quote_submitted">Request a quote</a></div>`;
    return `<div class="answer" id="pair-${s}-${p}" data-pair="${s}-${p}"><div class="answer-h"><span>Answer</span><b>${sl} · ${pl}</b><span>${ws.length ? ws.length + ' of 15 products' : 'Ask Sid'}</span></div>${ws.map((w) => matCard(w, R)).join('')}${ws.length ? '' : ask}</div>`;
  }).join('');
  const show = PAIRS.map(([s, p]) => `.router:has(#s-${s}:checked):has(#p-${p}:checked) [data-pair="${s}-${p}"]{display:block}\n.router:has(#s-${s}:checked):has(#p-${p}:checked) td[data-cell="${s}-${p}"]{background:var(--panel);box-shadow:inset 0 0 0 3px var(--mark)}`).join('\n');
  const matrix = `<div class="matrix-wrap"><table class="matrix"><caption>All 20 answers at a glance</caption><thead><tr><th scope="col"><span class="vh">What spilled</span></th>${PLACES.map(([, l]) => `<th scope="col">${l}</th>`).join('')}</tr></thead><tbody>
${SPILLS.map(([s, sl]) => `<tr><th scope="row">${sl}</th>${PLACES.map(([p, pl]) => { const ws = PAIRS.find((x) => x[0] === s && x[1] === p)[2]; return `<td data-cell="${s}-${p}" data-place="${pl}">${ws.length ? ws.map((w) => `<a href="#pair-${s}-${p}" data-s="${s}" data-p="${p}" aria-label="${sl} on ${pl}: ${w}">${w}</a>`).join(' ') : `<a class="askl" href="#pair-${s}-${p}" data-s="${s}" data-p="${p}" aria-label="${sl} on ${pl}: ask Sid">Ask Sid</a>`}</td>`; }).join('')}</tr>`).join('\n')}
</tbody></table></div>`;
  const proofRows = [
    ['Made in USA', 'every product except the Rag Rug', 'recps3wME6NS2lBGp', 'the origin line on each product'],
    ['Berry compliant', '11 of our 13 mats and pads', 'recJX4xrU36ierwTy', "marked on each product's spec sheet"],
    ['Recycled content', 'up to 90%: Rag Rug 90%, StickyBack anti-slip mat 80%, BSM 55%, surgical mat 51% or more', 'recvX1YtluW3LGLxs', 'each product spec sheet'],
    ['Tested to NFSI 101-C High Traction (2022)', 'StickyBack anti-slip mat (W-280), TCOF 0.80', 'recfVe8voCW0y7pux', 'the 2022 test result'],
    ['Forever-Chemicals-Free', 'Rag Rug, BSM, outdoor mat, universal pads, StickyBack anti-slip and surgical mats: no PFAS, PFOA, BPA, phthalates, lead, formaldehyde or heavy metals', 'rec8GfwetPQRxHqln', 'as scoped in the Facts register'],
    ['No heavy metals', 'stated on every mat and pad spec sheet we publish', 'rec0tLBkGrJGK4dsl', 'the spec sheets'],
  ];
  const proof = `<table class="tbl stack"><thead><tr><th scope="col">Line</th><th scope="col">What it covers</th><th scope="col">Basis</th></tr></thead><tbody>
${proofRows.map(([a, b, id, basis]) => `<tr>${cf(id)}<th scope="row">${esc(a)}</th><td>${nb(b)}</td><td class="basis">${esc(basis)}</td></tr>`).join('\n')}
</tbody></table>`;

  return head('Sorbents · SupAbsorb Tech — V2 Home (the datasheet come alive)', R, `<style>@supports selector(:has(*)){\n${show}\n}</style>\n`) + top(R, 'Sheet 01 · Home', 'SOR-001') + `
<main id="main">
<section class="wrap maker" aria-labelledby="h1">
<div>
<p class="eyebrow"><span class="origin">${ic('flag')}Made in USA</span></p>${cf('recps3wME6NS2lBGp')}
<h1 id="h1">We take care of the spill, so you can take care of the work.</h1><!-- map.md headline; Recognition Document seed -->
<p class="sub">Absorbent mats, rolls and pads. Made in USA: by the roll, by the pallet, or under your own label.</p><!-- map.md subline -->${cf('recol7r5YypxF2Q5G')}
<div class="row"><a class="act" href="#router">What spilled?</a><a class="quiet" href="#doors">Buy to resell</a></div>
</div>
${strip}
</section>

<section class="sec wrap" id="router" aria-labelledby="router-h">
<div class="sec-h"><span class="secno">01</span><h2 id="router-h">The spill finds its mat</h2><span class="aside">4 spills × 5 places</span></div><!-- Recognition Document: structural metaphor -->
<div class="router">
<div class="q">
<fieldset><legend>What spilled?</legend><div class="opts two-up">${opts('spill', SPILLS, true)}</div></fieldset>
<fieldset><legend>Where?</legend><div class="opts">${opts('place', PLACES, false)}</div></fieldset>
</div>
<div class="answers" aria-live="polite">${ans}</div>
${matrix}
</div>
</section>

<section class="sec wrap" aria-labelledby="take-h">
<div class="sec-h"><span class="secno">02</span><h2 id="take-h">The drop meets the mat</h2><span class="aside">figure 1</span></div>
<div class="two wide-l">${takeHome()}
<div class="panel"><div class="strip-h"><b>Floor vs mat</b><span>BSM · W-282</span></div>
<div class="cells">${KEY['W-282'].cells.slice(0, 2).map(cellHTML).join('')}</div>
${pslot('one line tying the drawing to the held number beside it')}
</div></div>
</section>

<section class="sec wrap" id="doors" aria-labelledby="doors-h">
<div class="sec-h"><span class="secno">03</span><h2 id="doors-h">Two doors</h2></div>
<div class="doors">
<div class="door"><h3>Mats for my site</h3>
<ul><li>${esc(F('recFso5CfxkgqOvNz').Claim)}</li><li>${esc(F('recSOBcejVHtk1Q2m').Claim)}</li><li>${esc(F('recE4nlKTIG7n0qE1').Claim)}</li></ul>${cf('recFso5CfxkgqOvNz')}${cf('recSOBcejVHtk1Q2m')}${cf('recE4nlKTIG7n0qE1')}
<div class="choice"><a class="act" href="#router">What spilled?</a></div></div>
<div class="door"><h3>Buy to resell</h3>
<ul><li>${esc(F('recjOE75PhItztlsB').Claim)}</li><li>${esc(F('recHZeJQctcQ7hCFq').Claim)}</li><li>${esc(F('recHalAMtrv8Az5E1').Claim)}</li></ul>${cf('recjOE75PhItztlsB')}${cf('recHZeJQctcQ7hCFq')}${cf('recHalAMtrv8Az5E1')}
<div class="choice"><a class="quiet" href="${mailto('Distributors')}">Distributors</a><a class="quiet" href="${mailto('Private label')}">Private label</a></div></div>
</div>
</section>

<section class="sec wrap" aria-labelledby="proof-h">
<div class="sec-h"><span class="secno">04</span><h2 id="proof-h">The proof sheet</h2><span class="aside">6 lines</span></div>
${proof}
</section>
${sid(R, 'Quote request')}
</main>
${foot(R)}${thumb('Quote request')}${scripts(R)}`;
}

// =================================================================================== RAG RUG
function ragRug() {
  const R = '../', w = 'W-278', p = PX[w];
  F('rec3BvuOXAatAIaxF');
  const formats = PR(w, 'Formats');
  if (!formats.includes('18, 24, 27, 36, 54 in × 150 ft') || !formats.includes('41×82')) throw new Error('Rag Rug formats changed');
  const rolls = [18, 24, 27, 36, 54].map((x) => [x, 150]).concat([[18, 50]]);
  const pads = [[18, 18], [18, 55], [36, 36], [41, 82]];
  const sizeOpts = rolls.map(([a, b], i) => `<label class="size"><input type="radio" name="size" value="${a} in × ${b} ft roll"${i === 3 ? ' checked' : ''}><span>${a}&nbsp;in × ${b}&nbsp;ft<span class="m">${inch(a)} × ${feet(b)} · roll</span></span></label>`).join('') +
    pads.map(([a, b]) => `<label class="size"><input type="radio" name="size" value="${a} × ${b} in pad"><span>${a} × ${b}&nbsp;in<span class="m">${inch(a)} × ${inch(b)} · pad</span></span></label>`).join('');
  const specRows = [
    ['Construction', 'Needle-punched 3-layer laminate', 'spun-bond PP top (lint-free), high-loft cellulose absorbent core, low-slip base', cp(w, 'Construction')],
    ['Weight', '14.5 oz/sq yd ±10%', '492 g/m²', cp(w, 'Weight')],
    ['Caliper', '277 mils', '7.0 mm', cp(w, 'Weight')],
    ['Capacity', null, 'capacity per roll size, held until a test report', '<!-- Facts recDPgHJQIyAb580H notes: the oil and water factors were removed -->'],
    ['Recycled content', '90%', 'post-industrial textile waste; its polypropylene is 100% reprocessed post-industrial textile waste', cf('recvX1YtluW3LGLxs') + cf('recOakLKkRAVn61ck')],
    ['Durability', 'Moderate', 'densifies under load rather than tearing', cf('recDPgHJQIyAb580H')],
    ['Top', 'Lint-free', 'spun-bond polypropylene', cf('recDPgHJQIyAb580H')],
    ['Meets the requirements of', 'California TB 117 · FMVSS 302 · Prop 65', 'as its spec sheet states', cf('recrHDhqw9VOoUiT5')],
    ['Chemistry', 'Forever-Chemicals-Free', 'no PFAS, PFOA, BPA, phthalates, lead, formaldehyde or heavy metals', cf('rec8GfwetPQRxHqln')],
    ['Heavy metals', 'None', 'stated on every mat and pad spec sheet we publish', cf('rec0tLBkGrJGK4dsl')],
    ['NAFTA', 'Compliant', 'marked on each spec sheet', cf('recm8sokaFhWGrIa2')],
    ['Origin', 'Made in Canada', "on this product's own card, spec sheet and Wazoodle listing", cf('rec3BvuOXAatAIaxF')],
    ['Test method', 'Not on record yet', 'for the capacity or any number above', ''],
  ];
  const spec = `<table class="spec"><caption>Spec · ${w} · <span id="spec-size">36 in × 150 ft roll</span></caption><thead><tr><th scope="col">Attribute</th><th scope="col">Value</th></tr></thead><tbody>
${specRows.map(([a, v, m, c]) => `<tr>${c}<th scope="row">${esc(a)}</th><td>${v ? `<b>${nb(v)}</b><span class="m">${esc(m)}</span>` : slot(m)}</td></tr>`).join('\n')}
</tbody></table>`;

  const cmpCols = ['W-278', 'W-282', 'W-280'];
  const join = (x) => PR(x, 'What it catches').join(', ');
  const cmpRows = [
    ['What it catches', { 'W-278': [join('W-278'), cp('W-278', 'What it catches')], 'W-282': [join('W-282'), cp('W-282', 'What it catches')], 'W-280': [join('W-280'), cp('W-280', 'What it catches')] }],
    ['Where it goes', Object.fromEntries(cmpCols.map((c) => [c, [PR(c, 'Where it goes').join(', '), cp(c, 'Where it goes')]]))],
    ['Holds', { 'W-278': [null, 'capacity per roll size, held until a test report'], 'W-282': ['25 gal per 36 in × 100 ft roll', cf('recFEGeHLWSHpWGap'), 'ASTM F726 protocol'], 'W-280': ['up to 12 gal per 36 in × 100 ft roll', cf('recGdGyUEAKNPgGSG'), 'test method not on record yet'] }],
    ['Recycled', { 'W-278': ['90%', cf('recvX1YtluW3LGLxs')], 'W-282': ['55%', cf('recvX1YtluW3LGLxs')], 'W-280': ['80%', cf('recvX1YtluW3LGLxs')] }],
    ['Traffic', { 'W-278': ['densifies under load rather than tearing', cf('recDPgHJQIyAb580H')], 'W-282': ['heavy foot, forklift and vehicle traffic', cf('recFEGeHLWSHpWGap')], 'W-280': ['foot and forklift traffic', cf('recGdGyUEAKNPgGSG')] }],
    ['Underneath', { 'W-278': ['low-slip base', cp('W-278', 'Construction')], 'W-282': ['3-mil impermeable non-skid barrier backing', cf('recFEGeHLWSHpWGap')], 'W-280': ['semi-permanent, repositionable adhesive that comes off easily and cleanly', cf('recGdGyUEAKNPgGSG')] }],
    ['Tested to', { 'W-278': ['not on record yet', ''], 'W-282': ['ASTM F726 protocol', cf('recFEGeHLWSHpWGap')], 'W-280': ['NFSI 101-C High Traction (2022), TCOF 0.80', cf('recfVe8voCW0y7pux')] }],
    ['Origin', { 'W-278': ['Made in Canada', cf('rec3BvuOXAatAIaxF')], 'W-282': ['Made in USA', cf('recps3wME6NS2lBGp')], 'W-280': ['Made in USA', cf('recps3wME6NS2lBGp')] }],
  ];
  const cmp = `<div class="cmp-wrap" role="region" aria-labelledby="cmp-cap" tabindex="0"><table class="cmp"><caption class="vh" id="cmp-cap">Compare three floor mats: Rag Rug, BSM and StickyBack</caption><thead><tr><td></td>${cmpCols.map((c) => `<th scope="col"${c === w ? ' class="here"' : ''}>${pic(PHOTO[c][0], PHOTO[c][1], '', '5rem')}<span class="code">${c}${c === w ? ' · this mat' : ''}</span>${esc(KEY[c].name)}</th>`).join('')}</tr></thead><tbody>
${cmpRows.map(([lab, m]) => `<tr><th scope="row">${esc(lab)}</th>${cmpCols.map((c) => { const [v, cmt, cond] = m[c]; return `<td${c === w ? ' class="here"' : ''}>${v == null ? slot(cmt) : `${cmt}<span class="v">${nb(v)}</span>${cond ? `<span class="cond${cond.startsWith('test') ? ' none' : ''}">${esc(cond)}</span>` : ''}`}</td>`; }).join('')}</tr>`).join('\n')}
</tbody></table></div>`;

  const docRows = room.filter((r) => r.fields['Faces out'] === 'Yes' && (r.fields.Products || []).includes(p.id));
  docRows.forEach((r) => used.room.add(r.id));
  const docs = `<ul class="docs">${docRows.map((r) => { const f = r.fields; const date = (f.Notes.match(/modified (\d{4}-\d{2}-\d{2})/) || [])[1]; return `<li><!-- Data Room ${r.id} Faces out = Yes --><span class="ty">${esc(f.Kind)}</span><span><b>${esc(f.Document.replace(/\.docx$/, ''))}</b><br><span class="small">${date ? 'dated ' + date + ' · ' : ''}${slot('file type and size, at upload')}</span></span><span class="small">${ic('download')} at upload</span></li>`; }).join('')}</ul>
${pslot('one line: the Rag Rug spec sheet and SDS join this list once their open questions are settled')}
<div class="row" style="margin-top:.75rem"><button class="quiet" type="button" data-print data-ev="spec_download">${ic('printer')}Print the spec card for the chosen size</button></div>`;

  return head('Rag Rug Industrial Absorbent Mats (W-278) — V2 product (the datasheet come alive)', R) + top(R, 'Sheet 02 · Products · Floor mats', 'W-278') + `
<main id="main">
<div class="wrap"><p class="crumb"><a href="${R}">Home</a> / <a href="${R}#router">Products</a> / Floor mats</p></div>
<section class="wrap pdp-top" aria-labelledby="h1">
<div>
<p class="eyebrow">SupAbsorb Tech</p>
<h1 id="h1">${esc(p.Product)} <span style="color:var(--eyebrow)">${w}</span><span class="size-in-name">Rolls 18 to 54&nbsp;in × 150&nbsp;ft · 18&nbsp;in × 50&nbsp;ft · pads</span></h1>${cp(w, 'Product, Formats')}
<div class="label-roll" aria-label="Roll label"><span>House</span><span>Sorbents</span><span>Brand</span><span>SupAbsorb Tech</span><span>Code</span><span>${w}</span><span>Origin</span><span>Made in Canada</span></div>${cf('rec3BvuOXAatAIaxF')}
<h2 class="vh">What it catches</h2>
<ul class="chips" aria-label="What it catches">${cp(w, 'What it catches')}<li>${LQ.oil}Oil</li><li>${LQ.water}Water</li><li>${LQ.universal}Universal</li></ul>
<ul class="chips" aria-label="Where it goes">${cp(w, 'Where it goes')}<li>${ic('building-factory-2', 'lq')}Shop floor</li><li>${ic('walk', 'lq')}Walkway</li></ul>
<div class="cells">
${cellHTML(['Recycled', '90', '%', 'post-industrial textile waste', null, 'recvX1YtluW3LGLxs'])}
<div class="cell">${cp(w, 'Weight')}<span class="lab">Weight</span><span class="num">14.5<span class="u">oz/sq yd</span></span><span class="per">±10% (492&nbsp;g/m²)</span></div>
${cellHTML(['Holds', null, '', 'capacity per roll size, held until a test report', null, null])}
</div>
<div class="buybox">
<div class="lane"><h3>By the roll</h3><a class="act" href="${WAZ}" data-ev="wazoodle_click">See price and buy on Wazoodle${ic('arrow-up-right')}</a><p class="crossing">${esc(F('recE4nlKTIG7n0qE1').Claim)} Wazoodle is our sister store.</p>${cf('recE4nlKTIG7n0qE1')}<!-- map.md page 14 --><a class="tlink" href="${WAZ}" data-ev="wazoodle_click">Sample on Wazoodle</a></div>
<div class="lane"><h3>By the pallet or trailer</h3><a class="quiet" href="${mailto('Pallet quote: W-278 Rag Rug')}" data-ev="quote_submitted">Pallet quote</a><p class="crossing">${slot('delivered cost: Wazoodle checkout for single rolls; freight for pallets and trailers comes in the reply')}</p><p class="crossing"><b>Sid answers within one business day</b></p>${cf('recjue6rn1BLmgEon')}</div>
</div>
</div>
<div>
<figure class="proofphoto">${pic('w278-oil-pour', PHOTO[w][1], '', '(min-width:56rem) 40vw, 100vw', true)}<figcaption>Proof: oil poured on the Rag Rug, photographed on our studio set.</figcaption></figure>
<div class="thumbs">${pic('w278-foldover', 'A Rag Rug corner folded over, showing its back side and the depth of its layers.', '', '30vw')}${pic('w278-unrolled', 'A 36 in × 150 ft Rag Rug roll partly unrolled.', '', '30vw')}${pic('w278-pads', 'A stack of 18 × 18 in Rag Rug pads.', '', '30vw')}</div>
</div>
</section>

<section class="sec wrap" aria-labelledby="spec-h">
<div class="sec-h"><span class="secno">01</span><h2 id="spec-h">Spec and the layers</h2><span class="aside">13 rows · 3 layers</span></div>
<div class="two">
<div class="panel" id="speccard">${spec}</div>
<div>${stackRagRug()}
<h3 style="margin-top:1.5rem" id="sizes-h">Sizes</h3><fieldset aria-labelledby="sizes-h"><legend class="vh">Choose a size for the printable spec card</legend><div class="sizes">${sizeOpts}</div></fieldset>${cp(w, 'Formats')}
</div>
</div>
</section>

<section class="sec wrap" aria-labelledby="cmp-h">
<div class="sec-h"><span class="secno">02</span><h2 id="cmp-h">Compare</h2><span class="aside">3 floor mats</span></div>
${cmp}
</section>

<section class="sec wrap" aria-labelledby="docs-h">
<div class="sec-h"><span class="secno">03</span><h2 id="docs-h">Documents</h2><span class="aside">${docRows.length} facing out</span></div>
<div class="panel">${docs}</div>
</section>

<section class="sec wrap" aria-labelledby="pl-h">
<div class="sec-h"><span class="secno">04</span><h2 id="pl-h">Under your own label</h2></div>
<div class="cells">
<div class="cell">${cf('recHZeJQctcQ7hCFq')}<span class="lab">Private label</span><span class="per">${esc(F('recHZeJQctcQ7hCFq').Claim)}</span></div>
<div class="cell">${cf('recSOBcejVHtk1Q2m')}<span class="lab">Cut</span><span class="per">${esc(F('recSOBcejVHtk1Q2m').Claim)}</span></div>
<div class="cell">${cf('receB4yMjUJT0YNh2')}<span class="lab">Finished mats</span><span class="per">${esc(F('receB4yMjUJT0YNh2').Claim)}</span></div>
<div class="cell">${cf('recjOE75PhItztlsB')}<span class="lab">Scale</span><span class="per">${esc(F('recjOE75PhItztlsB').Claim)}</span></div>
</div>
<div class="row" style="margin-top:1rem"><a class="quiet" href="${mailto('Private label: W-278')}">Private label</a><a class="tlink" href="${R}#router">Different spill?</a></div>
</section>
${sid(R, 'Quote request: W-278 Rag Rug')}
</main>
${foot(R)}${thumb('Quote request: W-278 Rag Rug')}${scripts(R)}`;
}

// =================================================================================== RAILROAD
function railroad() {
  const R = '../', ind = IX['Railroad'];
  const fac = [
    ['Between the rails', 'W-281', '39 gal per 58 in × 80 ft roll', 'recHGKUgOgaoWxwnJ', 'test method not on record yet'],
    ['Outside the rails', 'W-281', '26 gal per bag of two 19 in × 80 ft rolls', 'recHGKUgOgaoWxwnJ', 'test method not on record yet'],
    ['Track, no barrier underneath', 'W-490', 'two layers; 58 in × 80 ft rolls to fit between the rails; custom sizes', 'recObMq35ng2XcHaf', 'its own capacity held for Sid'],
    ['Walkways', 'W-280', 'up to 12 gal per 36 in × 100 ft roll', 'recGdGyUEAKNPgGSG', 'test method not on record yet'],
    ['Shops', 'W-282', '25 gal per 36 in × 100 ft roll', 'recFEGeHLWSHpWGap', 'ASTM F726 protocol'],
    ['Spill kits', 'W-393', '20.6 gal per box of 100 15 × 18 in pads', 'recU50c0Fdy33Nwit', 'test method not on record yet'],
  ];
  const facHTML = `<ul class="fac">${fac.map(([where, wn, num, fid, cond], i) => { used.products.add(PX[wn].id); return `<li${i === 0 ? ' id="w-281"' : ''}>${cf(fid)}${cp(wn, 'Product')}${PHOTO[wn] ? pic(PHOTO[wn][0], PHOTO[wn][1], 'ph', '7rem') : '<div class="slot-media">[photo coming]</div>'}
<div><p class="where">${esc(where)}</p><h3>${esc(KEY[wn].name)} <span class="code">${wn}</span></h3><p style="margin:0"><b>${nb(num)}</b></p><span class="cond${cond.startsWith('ASTM') ? '' : ' none'}">${esc(cond)}</span><p class="small" style="margin:.35rem 0 0"><b>Why:</b> ${why(wn)}</p></div>
<div class="row"><a class="act" href="${WAZ}" data-ev="wazoodle_click">See price and buy on Wazoodle${ic('arrow-up-right')}</a><a class="quiet" href="${mailto('Pallet quote: ' + wn)}" data-ev="quote_submitted">Pallet quote</a></div></li>`; }).join('')}</ul>`;
  const w281 = KEY['W-281'].cells.slice(0, 3).map((c) => cellHTML([...c.slice(0, 4), '', ...c.slice(5)])).join('') + cellHTML(['Holds', '26', 'gal', 'per bag of two 19 in × 80 ft rolls', '', 'recHGKUgOgaoWxwnJ', gal(26)]) + `<p class="small" style="grid-column:1/-1;margin:.5rem 0 0"><span class="cond none">test method not on record yet</span></p>`;
  const docRows = room.filter((r) => r.fields['Faces out'] === 'Yes' && (r.fields.Products || []).length === 1 && r.fields.Products[0] === PX['W-281'].id);
  docRows.forEach((r) => used.room.add(r.id));
  return head('Oil absorbent mats for railroad track — V2 industry (the datasheet come alive)', R) + top(R, 'Sheet 03 · Industries · Railroad', 'SOR-007') + `
<main id="main">
<div class="wrap"><p class="crumb"><a href="${R}">Home</a> / Industries / Railroad</p></div>
<section class="wrap" aria-labelledby="h1">
<p class="eyebrow">Industries · Short-line railroads and yards</p><!-- map.md page 8 -->
<h1 id="h1">Railroad</h1>${ci('Railroad')}
<div class="two wide-l">
<div>${railSection()}</div>
<div class="panel"><div class="strip-h"><b>Spills met there</b><span>the whole facility</span></div>
<p style="margin-top:.6rem">${esc(ind['Spills met there'])}</p>
<div class="cells">
${cellHTML(['Between', '58', 'in', 'mat between the rails, × 80 ft roll', null, 'recHGKUgOgaoWxwnJ', inch(58)])}
${cellHTML(['Outside', '19', 'in', 'mat outside each rail, × 80 ft roll', null, 'recHGKUgOgaoWxwnJ', inch(19)])}
</div>
<p style="margin-top:.8rem"><b>${esc(F('recBlH6RFFPGxKENA').Claim)}</b></p>${cf('recBlH6RFFPGxKENA')}
<div class="row"><a class="act" href="#mats">The mats for each spill</a><a class="tlink" href="${R}#router">Different spill?</a></div>
</div>
</div>
</section>

<section class="sec wrap" aria-labelledby="rain-h">
<div class="sec-h"><span class="secno">01</span><h2 id="rain-h">Rain fades, oil stays</h2><span class="aside">W-281</span></div>
<div class="two wide-l">
<div>${rainTake()}</div>
<div class="panel"><div class="strip-h"><b>W-281 in numbers</b><span>Ultra Heavy Duty</span></div>
<p style="margin-top:.6rem">${esc(quote('recHGKUgOgaoWxwnJ', 'three layers, a UV-resistant needle-punched top, a meltblown centre that holds oil while rainwater evaporates, and an impermeable bottom'))}.</p>${cf('recHGKUgOgaoWxwnJ')}
<div class="cells">${w281}</div>
<p class="small" style="margin-top:.6rem">What happens to rain on this mat? ${slot('the predict-first choice, once Sid confirms where the rainwater sits')}</p><!-- map.md page 6: predict first -->
</div>
</div>
</section>

<section class="sec wrap" id="mats" aria-labelledby="mats-h">
<div class="sec-h"><span class="secno">02</span><h2 id="mats-h">The whole facility</h2><span class="aside">6 places · 5 mats</span></div><!-- map.md page 8 -->
${facHTML}
<p class="small" style="margin-top:.75rem">${esc(F('recobSxWhL3axgWnM').Claim)}</p>${cf('recobSxWhL3axgWnM')}
</section>

<section class="sec wrap" aria-labelledby="proof-h">
<div class="sec-h"><span class="secno">03</span><h2 id="proof-h">Proof</h2><span class="aside">4 lines · 1 document</span></div>
<table class="tbl stack"><thead><tr><th scope="col">Line</th><th scope="col">Basis</th></tr></thead><tbody>
<tr>${cf('recBlH6RFFPGxKENA')}<th scope="row">${esc(F('recBlH6RFFPGxKENA').Claim)}</th><td class="basis">store orders; no railroad named without its yes</td></tr>
<tr>${cf('recJX4xrU36ierwTy')}<th scope="row">${esc(F('recJX4xrU36ierwTy').Claim)}</th><td class="basis">each spec sheet</td></tr>
<tr>${cf('recHGKUgOgaoWxwnJ')}<th scope="row">W-281: ${esc(quote('recHGKUgOgaoWxwnJ', 'meets the requirements of California TB 117, FMVSS 302 and Prop 65'))}</th><td class="basis">the W-281 spec sheet</td></tr>
<tr>${cf('recMakF8a7vzmRujo')}<th scope="row">${esc(F('recMakF8a7vzmRujo').Claim)}</th><td class="basis">the railroad track mat document</td></tr>
</tbody></table>
<div class="panel" style="margin-top:1.25rem"><ul class="docs">${docRows.map((r) => { const f = r.fields; const date = (f.Notes.match(/modified (\d{4}-\d{2}-\d{2})/) || [])[1]; return `<li><!-- Data Room ${r.id} Faces out = Yes --><span class="ty">${esc(f.Kind)}</span><span><b>${esc(f.Document.replace(/\.docx$/, ''))}</b><br><span class="small">${date ? 'dated ' + date + ' · ' : ''}${slot('file type and size, at upload')}</span></span><span class="small">${ic('download')} at upload</span></li>`; }).join('')}</ul></div>
</section>

<section class="sec wrap" aria-labelledby="pl-h">
<div class="sec-h"><span class="secno">04</span><h2 id="pl-h">Under your own label</h2></div>
<p>${esc(F('recHZeJQctcQ7hCFq').Claim)} ${esc(F('recAn1rxy8DY8Ik7d').Claim)}</p>${cf('recHZeJQctcQ7hCFq')}${cf('recAn1rxy8DY8Ik7d')}
</section>
${sid(R, 'Quote request: railroad')}
</main>
${foot(R)}${thumb('Quote request: railroad')}${scripts(R)}`;
}

// ---------------------------------------------------------------------------------- write + guards
const write = (rel, s) => { fs.mkdirSync(path.dirname(path.join(OUT, rel)), { recursive: true }); fs.writeFileSync(path.join(OUT, rel), s); };
write('index.html', fix(home(), ''));
write('rag-rug/index.html', fix(ragRug(), '../'));
write('railroad/index.html', fix(railroad(), '../'));
const banned = [/certified/i, /certification/i, /biodegrad/i, /bio-based/i, /Bensalem/, /Pennsylvania/, /\$\s?\d/, /in stock/i];
for (const f of ['index.html', 'rag-rug/index.html', 'railroad/index.html']) {
  const s = fs.readFileSync(path.join(OUT, f), 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
  for (const b of banned) if (b.test(s)) throw new Error(`${f}: banned ${b}`);
  const txt = s.replace(/<[^>]+>/g, ' ');
  for (const m of txt.matchAll(/NFSI/g)) { const ctx = txt.slice(Math.max(0, m.index - 12), m.index + 40); if (!/tested to NFSI|NFSI 101-C( High Traction)? \(2022\)/i.test(ctx)) throw new Error(`${f}: NFSI without "tested to": ${ctx}`); }
}
const rr = fs.readFileSync(path.join(OUT, 'rag-rug/index.html'), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
const rrTop = rr.slice(rr.indexOf('<main'), rr.indexOf('id="cmp-h"'));
if (/Made in USA/.test(rrTop)) throw new Error('Made in USA beside the Rag Rug');
if (/Berry/.test(rrTop)) throw new Error('Berry beside the Rag Rug');
fs.writeFileSync(path.join(HERE, 'sources.json'), JSON.stringify({ facts: [...used.facts], products: [...used.products], industries: [...used.industries], dataRoom: [...used.room], pairs: PAIRS }, null, 1));
console.log('built; facts', used.facts.size, 'products', used.products.size, 'data room', used.room.size);
console.log(PAIRS.map(([s, p, w]) => `${s}/${p}: ${w.join(',') || 'ask Sid'}`).join('\n'));
