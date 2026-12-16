// Writes the standalone pages of /v/tools/ from one shell, with each tool's no-script fallback made from data.js.
// node tools/toolroom/build-pages.mjs   (run from the repo root)
import fs from 'node:fs';
import vm from 'node:vm';
const ROOT = 'public/v/tools/';
const sandbox = { window: {} }; vm.runInNewContext(fs.readFileSync(ROOT + 'shared/data.js', 'utf8'), sandbox);
const D = sandbox.window.SORB.data, C = D.contact;
const icon = (n, up = '../') => `<svg class="icon" aria-hidden="true" focusable="false"><use href="${up}../ds/icons.svg#i-${n}"/></svg>`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const mailto = (subject, body) => `mailto:${C.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const TEMPLATE = 'Your name:\nCompany (or "Myself"):\nPhone (optional):\nShip to country (for freight):\nZip or postal code (for freight):';

const TOOLS = [
  { id: 'calculator', icon: 'test', name: 'How much do I need?', short: 'Mats, rolls and a pallet hint', art: 'w278-pour',
    h1: 'How much do I need?', lede: 'Pick the spill and the place. The count is already on screen, and it changes as you tap.',
    scripts: ['calculator/calc.js'] },
  { id: 'planner', icon: 'shop-floor', name: 'Floor planner', short: 'Lay mats on your floor', art: 'w282-roll',
    h1: 'Lay it out on your floor', lede: 'Pick a floor, drop mats on it, and watch the rolls add up. Save the plan as a picture and send it with your quote.',
    scripts: ['planner/planner.js'] },
  { id: 'real-size', icon: 'expand', name: 'See it at real size', short: 'A roll on your own floor', art: 'w281-wide',
    h1: 'See it at real size', lede: 'Turn a roll in your hand, then set it on your own floor through your phone’s camera, at its true width.',
    scripts: ['real-size/ar.js'] },
  { id: 'match', icon: 'cut', name: 'Match what you use now', short: 'Paste a part number', art: 'w393-pads',
    h1: 'Match what you use now', lede: 'Type or paste the product or part number you buy today. You see our closest mats for the job, and Sid gets the match request in one tap.',
    scripts: ['match/match.js'] },
  { id: 'sample-box', icon: 'sample', name: 'Sample box', short: 'Pick three to try', art: 'w280-face',
    h1: 'Build a sample box', lede: 'Choose up to three mats to hold in your hand before you buy a roll.',
    scripts: ['sample-box/sample.js'] },
  { id: 'pour-test', icon: 'oil', name: 'Guess, then pour', short: 'How much one roll holds', art: 'w282-pour',
    h1: 'Guess, then pour', lede: 'How many 5-gallon pails can one roll take? Make your guess, then tip them out.',
    scripts: ['pour-test/pour.js'] },
];

const capRows = () => D.products.filter((p) => !p.ask).map((p) => {
  const sizes = p.sizes.filter((s) => D.capText(s));
  const fig = sizes.length ? sizes.map((s) => `${D.capText(s)}<!-- ${s.fact} -->`).join('<br>') : 'Counted by floor area; Sid checks the hold';
  return `<tr><td><b>${p.name}</b><br>${p.w} · ${p.origin}</td><td>${p.catches.map((c) => D.liquids.find((l) => l.id === c).short).join(', ')}</td><td>${fig}</td></tr>`;
}).join('\n');

const FALLBACK = {
  calculator: `<div class="fallback">
<p class="t-lede">With scripts off, here is what each spec sheet gives, at the size it gives it. Tell Sid the spill and he counts it for you.</p>
<div style="overflow-x:auto"><table><caption class="vh">What each mat holds, at the size its spec sheet states</caption><thead><tr><th scope="col">Mat</th><th scope="col">Takes</th><th scope="col">Spec sheet figure</th></tr></thead><tbody>
${capRows()}
</tbody></table></div>
<form class="form" action="mailto:${C.email}" method="get">
<input type="hidden" name="subject" value="Quote request: how much do I need?">
<div class="fld"><label for="nb">What spills, where, and how much floor or liquid?</label><small>So Sid can match the mat to the spill and count the rolls.</small>
<textarea class="input" id="nb" name="body" rows="7">What spills, and where:
Floor to cover (length x width), or how much liquid:

${TEMPLATE}</textarea></div>
<div class="acts"><button class="btn btn--act" type="submit">Write to Sid</button><a class="btn btn--line" href="${D.wazoodle}" rel="noopener">Buy on Wazoodle</a><a class="btn btn--line" href="tel:${C.tel}">Call ${C.phone}</a></div>
<p class="hint">Your email app opens with this message ready. Sid or the team replies within one business day.</p>
</form></div>`,
  match: `<div class="fallback">
<form class="form" action="mailto:${C.email}" method="get">
<input type="hidden" name="subject" value="Match request">
<div class="fld"><label for="nb">The product or part number you use now, and the job it does</label><small>Any brand’s part number or a description is fine. We match it like for like: same job, same size.</small>
<textarea class="input" id="nb" name="body" rows="8">Product or part number I use now:
What spills, and where:
How much I buy (a roll or a few / a pallet / a trailer):

${TEMPLATE}</textarea></div>
<div class="acts"><button class="btn btn--act" type="submit">Send the match request to Sid</button><a class="btn btn--line" href="tel:${C.tel}">Call ${C.phone}</a></div>
<p class="hint">Your email app opens with this message ready. Sid or the team replies within one business day.</p>
</form></div>`,
  'sample-box': `<div class="fallback"><p class="t-lede">Samples and single rolls are sold on Wazoodle, our sister store.</p>
<ul class="picks">${D.products.filter((p) => p.face).map((p) => `<li class="pick"><span class="face"><img src="../img/${p.face}-480.webp" width="480" height="480" alt="${esc(p.name)} surface, close up" loading="lazy"></span><b>${p.name}</b><small>${p.w}</small></li>`).join('')}</ul>
<div class="acts"><a class="btn btn--act" href="${D.wazoodle}" rel="noopener">Find samples on Wazoodle</a><a class="btn btn--line" href="${mailto('Sample request', 'The mats I would like to try:\n\n' + TEMPLATE)}">Ask Sid for samples</a></div></div>`,
  planner: `<div class="fallback"><p class="t-lede">The planner needs scripts to draw. Without them, send Sid the floor and he lays it out with you.</p>
<div class="acts"><a class="btn btn--act" href="${mailto('Floor plan request', 'My floor (length x width):\nWhat spills, and where on the floor:\nAnything in the way (machines, lifts, doors):\n\n' + TEMPLATE + '\n\nA sketch or a photo of the floor? Attach it to this email.')}">Send your floor to Sid</a><a class="btn btn--line" href="tel:${C.tel}">Call ${C.phone}</a></div>
<p class="hint">Standard roll widths: ${[...new Set(D.products.flatMap((p) => p.sizes.filter((s) => s.w).map((s) => s.w)))].sort((a, b) => a - b).join(', ')} in. We also cut to your size.</p></div>`,
  'real-size': `<div class="fallback"><p class="t-lede">The 3D view needs scripts. Here is each roll with its true width.</p>
<ul class="picks">${D.products.filter((p) => p.model).map((p) => { const s = p.sizes[0]; return `<li class="pick"><span class="pwell"><img src="../img/${p.img}-480.webp" width="480" height="480" alt="${esc(p.alt)}" loading="lazy"></span><b>${p.name}</b><small>${s.w} in wide (${Math.round(s.w * 2.54)} cm) · ${s.l} ft roll</small></li>`; }).join('')}</ul></div>`,
  'pour-test': `<div class="fallback"><p class="t-lede">With scripts off, here are the answers: what one roll takes, from its spec sheet.</p>
<div style="overflow-x:auto"><table><thead><tr><th scope="col">Mat</th><th scope="col">Takes</th><th scope="col">Spec sheet figure</th></tr></thead><tbody>
${capRows()}
</tbody></table></div></div>`,
};

const page = (t) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#072E16">
<title>${t.name} · Sorbents toolroom</title>
<meta name="description" content="${esc(t.lede)}">
<link rel="stylesheet" href="../../ds/tokens.css">
<link rel="stylesheet" href="../../ds/components.css">
<link rel="stylesheet" href="../shared/tools.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
<a class="skip" href="#tool">Skip to the tool</a>
<header class="top">
<a class="brand" href="../"><span class="brand__mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3c3 4 6 7.2 6 10.5a6 6 0 0 1-12 0C6 10.2 9 7 12 3z" fill="#FFD200"/></svg></span><span><b>Sorbents</b><small>SupAbsorb Tech mats</small></span></a>
<div class="top__acts"><button class="round needs-js" type="button" data-theme-toggle aria-label="Switch between light and dark">${icon('sun')}</button><a class="round" href="../" aria-label="All tools">${icon('menu')}</a></div>
</header>
<main id="main">
<section class="thero field--night" aria-labelledby="h">
<div class="thero__art" aria-hidden="true"><img src="../img/${t.art}-960.webp" alt="" width="960" height="960" fetchpriority="high"></div>
<div class="wrap"><div>
<a class="thero__eyebrow" href="../">${icon(t.icon)}The toolroom</a>
<h1 id="h">${t.h1}</h1>
<p class="t-lede">${t.lede}</p>
</div></div>
</section>
<div class="tbody"><div class="wrap">
<section id="tool" data-sorb-tool="${t.id}" data-url-state aria-label="${esc(t.name)}: the tool">
${FALLBACK[t.id]}
</section>
</div>
<div class="wrap" style="margin-top:var(--section)">
<div class="sec-head"><p class="t-label">${icon('person')}A person, not a ticket</p><h2 class="t-h2">Stuck? Ask Sid.</h2></div>
<div class="split">
<div class="sid"><div class="sid__who"><span class="sid__face" aria-hidden="true">S</span><div><h3 class="t-h3">Sid</h3><p>Makes and matches the mats, with the team behind him.</p></div></div>
<p class="sid__day">${icon('reply-clock')}<span>We reply within one business day.</span></p>
<div class="acts"><a class="btn btn--act" href="${mailto('Quote request', 'What spills, and where:\nProduct or part number I use now (optional):\nHow much:\n\n' + TEMPLATE)}">${icon('email')}Email Sid</a><a class="btn btn--glass" href="tel:${C.tel}">${icon('call')}${C.phone}</a></div>
<p class="t-small">${C.hours}</p></div>
<nav aria-label="More tools"><h2 class="t-h3" style="color:var(--head);margin-bottom:1rem">More in the toolroom</h2><div class="rooms">
${TOOLS.map((x) => `<a class="room" href="../${x.id}/"${x.id === t.id ? ' aria-current="page"' : ''}><span class="tile__ic">${icon(x.icon)}</span><span>${x.name}<small>${x.short}</small></span></a>`).join('\n')}
</div></nav>
</div></div>
</div>
</main>
<footer class="foot"><div class="wrap">
<div class="foot__cols">
<div><p class="rolllabel"><span>House</span>Sorbents<span>Brand</span>SupAbsorb Tech<span>Store</span>wazoodle.com<span>Reply</span>One business day</p></div>
<nav aria-label="Tools"><h2 class="foot-h">Toolroom</h2><ul>${TOOLS.slice(0, 3).map((x) => `<li><a href="../${x.id}/">${x.name}</a></li>`).join('')}</ul></nav>
<nav aria-label="Help"><h2 class="foot-h">Help</h2><ul><li><a href="tel:${C.tel}">${C.phone}</a></li><li><a href="mailto:${C.email}">${C.email}</a></li><li><a href="../CREDITS.md">Credits and licences</a></li></ul></nav>
</div>
<p class="foot__word" aria-hidden="true">Sorbents</p>
</div></footer>
<script src="../../ds/motion.js"></script>
<script src="../shared/data.js"></script>
<script src="../shared/kit.js"></script>
${t.scripts.map((s) => `<script src="../${s}"></script>`).join('\n')}
</body>
</html>
`;
for (const t of TOOLS) { fs.mkdirSync(ROOT + t.id, { recursive: true }); fs.writeFileSync(ROOT + t.id + '/index.html', page(t)); console.log('wrote', t.id); }

// the hub
const hub = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#072E16">
<title>The toolroom · Sorbents</title>
<meta name="description" content="Six working tools for buying absorbent mats: count the rolls, lay out the floor, see a roll at real size, match what you use now, build a sample box, and pour a roll full.">
<link rel="stylesheet" href="../ds/tokens.css">
<link rel="stylesheet" href="../ds/components.css">
<link rel="stylesheet" href="shared/tools.css">
<style>
.hub{display:grid;gap:.75rem}
@media (min-width:700px){.hub{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:1100px){.hub{grid-template-columns:repeat(3,minmax(0,1fr))}.hub .pic:first-child{grid-column:span 2}}
.hub .pic{min-height:21rem}
.hub .pic__n{position:absolute;left:1rem;top:.8rem;font:600 4.5rem/1 var(--f-head);color:rgba(255,255,255,.9);text-shadow:0 4px 24px rgba(0,0,0,.5);font-variant-numeric:tabular-nums}
.hub .pic img{filter:saturate(.9)}
</style>
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
<a class="skip" href="#tools">Skip to the tools</a>
<header class="top">
<a class="brand" href="./"><span class="brand__mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3c3 4 6 7.2 6 10.5a6 6 0 0 1-12 0C6 10.2 9 7 12 3z" fill="#FFD200"/></svg></span><span><b>Sorbents</b><small>SupAbsorb Tech mats</small></span></a>
<div class="top__acts"><button class="round needs-js" type="button" data-theme-toggle aria-label="Switch between light and dark">${icon('sun', '')}</button></div>
</header>
<main id="main">
<section class="thero field--night" aria-labelledby="h">
<div class="thero__art" aria-hidden="true"><img src="img/w278-pour-960.webp" alt="" width="960" height="960" fetchpriority="high"></div>
<div class="wrap"><div>
<p class="thero__eyebrow">${icon('test', '')}Sorbents · SupAbsorb Tech</p>
<h1 id="h">The toolroom</h1>
<p class="t-lede">Six tools that do the working out for you. Each one gives its answer first and asks for nothing.</p>
</div></div>
</section>
<div class="tbody"><div class="wrap">
<div class="hub" id="tools">
${TOOLS.map((x, i) => `<a class="pic" href="${x.id}/"><img src="img/${x.art}-960.webp" alt="" width="960" height="960" loading="${i ? 'lazy' : 'eager'}"><span class="pic__n" aria-hidden="true">${i + 1}</span><span class="glass"><b>${icon(x.icon, '')}${x.name}</b><span>${x.lede}</span></span></a>`).join('\n')}
</div>
</div></div>
</main>
<footer class="foot"><div class="wrap">
<div class="foot__cols">
<div><p class="rolllabel"><span>House</span>Sorbents<span>Brand</span>SupAbsorb Tech<span>Store</span>wazoodle.com<span>Reply</span>One business day</p></div>
<nav aria-label="Tools"><h2 class="foot-h">Toolroom</h2><ul>${TOOLS.slice(0, 3).map((x) => `<li><a href="${x.id}/">${x.name}</a></li>`).join('')}</ul></nav>
<nav aria-label="Help"><h2 class="foot-h">Help</h2><ul><li><a href="tel:${C.tel}">${C.phone}</a></li><li><a href="mailto:${C.email}">${C.email}</a></li><li><a href="CREDITS.md">Credits and licences</a></li></ul></nav>
</div>
<p class="foot__word" aria-hidden="true">Sorbents</p>
</div></footer>
<script src="../ds/motion.js"></script>
<script src="shared/data.js"></script>
<script src="shared/kit.js"></script>
</body>
</html>
`;
fs.writeFileSync(ROOT + 'index.html', hub); console.log('wrote hub');
