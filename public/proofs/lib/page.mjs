// Shared page shell and palette for the proof pages (build time only; each page comes out self-contained).
export const palette = `
:root{color-scheme:light dark;--paper:#f6f4ef;--ink:#1b1d1f;--soft:#e7e3da;--line:#8a8f94;
--mat:#d4500f;--mat-t:#ee7a3e;--mat-s:#a83d08;
--steel:#7d8792;--steel-t:#a3acb6;--steel-s:#5d6670;--timber:#a27a52;--timber-t:#c39b70;--timber-s:#7c5a39;
--ground:#c9c1b3;--stone:#a59c8d;--floor:#e9e5dc;--wall:#3a3f44;--machine:#a9b1ba;--rack:#d3cec4;
--shell:#dcd8cf;--shell-s:#bdb8ad;--tyre:#2e3236;--pin:#1b1d1f;--oil:#2a1d12;--water:#2f7fd0}
@media (prefers-color-scheme:dark){:root{--paper:#141617;--ink:#eceae4;--soft:#23272a;--line:#7d848b;
--mat:#f06a28;--mat-t:#ff9257;--mat-s:#c24d12;
--steel:#6c7681;--steel-t:#8c96a1;--steel-s:#4f5862;--timber:#8d6844;--timber-t:#a9805a;--timber-s:#6b4d31;
--ground:#4c4740;--stone:#5f584e;--floor:#2a2d30;--wall:#c9ccd0;--machine:#59626c;--rack:#3a3e42;
--shell:#33373b;--shell-s:#272a2d;--tyre:#0c0d0e;--pin:#eceae4;--oil:#0d0905;--water:#5aa2ea}}
*{box-sizing:border-box}
body{margin:0;background:var(--paper);color:var(--ink);font:1.1875rem/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
main{width:min(42rem,100%);margin:0 auto;padding:1.5rem 1rem 5rem}
h1{font-size:1.6rem;line-height:1.2;margin:0 0 1rem}
h2{font-size:1.25rem;line-height:1.25;margin:2.5rem 0 .75rem}
a{color:inherit}
.back{display:inline-flex;align-items:center;min-height:44px;font-weight:600}
/* inked scenes */
.inked{display:block;width:100%;height:auto}
.inked .k{fill:none;stroke:var(--ink);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.inked .k.heavy{stroke-width:2.6}.inked .k.light{stroke-width:1.4}.inked .k.hair{stroke-width:1}
.inked .k.dash{stroke-dasharray:6 5}
.inked .mat{fill:var(--mat)}.inked .mat.t{fill:var(--mat-t)}.inked .mat.s{fill:var(--mat-s)}
.inked .steel{fill:var(--steel)}.inked .steel.t{fill:var(--steel-t)}.inked .steel.s{fill:var(--steel-s)}
.inked .timber{fill:var(--timber)}.inked .timber.t{fill:var(--timber-t)}.inked .timber.s{fill:var(--timber-s)}
.inked .ground{fill:var(--ground)}.inked .stone{fill:var(--stone)}.inked .floor{fill:var(--floor)}
.inked .wall{fill:var(--wall)}.inked .machine{fill:var(--machine)}.inked .rack{fill:var(--rack)}
.inked .shell{fill:var(--shell)}.inked .shell.s{fill:var(--shell-s)}.inked .tyre{fill:var(--tyre)}
.inked .pin{fill:var(--pin)}.inked .paper{fill:var(--paper)}
.inked .oil{fill:var(--oil)}.inked .water{fill:var(--water)}
.scene{margin:0 0 1rem}
.pic{position:relative}
.mk{position:absolute;transform:translate(-50%,-50%);width:1.75rem;height:1.75rem;border-radius:50%;
background:var(--ink);color:var(--paper);font-weight:700;font-size:1rem;line-height:1.75rem;text-align:center;
box-shadow:0 0 0 2px var(--paper);font-variant-numeric:tabular-nums}
.labels{margin:.75rem 0 0;padding:0;list-style:none;display:grid;gap:.35rem}
.labels li{display:flex;gap:.6rem;align-items:baseline}
.labels .n{flex:none;width:1.75rem;height:1.75rem;border-radius:50%;background:var(--ink);color:var(--paper);
font-weight:700;font-size:1rem;line-height:1.75rem;text-align:center}
.swatch{display:inline-block;width:1.1em;height:.8em;background:var(--mat);border:2px solid var(--ink);vertical-align:-.05em;border-radius:2px}
`;

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function shell({ title, css = '', body, head = '', scripts = '' }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${esc(title)}</title>
${head}<style>${palette}${css}</style>
</head>
<body>
<main>
<a class="back" href="/proofs/">All proofs</a>
${body}
</main>
${scripts}</body>
</html>
`;
}

// One scene as a figure: the SVG, numbered markers over it (aria-hidden; the list carries the words), the list.
export function figure(r, { cls = '', extraPic = '' } = {}) {
  const mk = r.markers.map((m) => `<span class="mk${m.pin ? ' on-pin' : ''}" style="left:${m.left}%;top:${m.top}%${m.i !== undefined ? `;--i:${m.i}` : ''}" aria-hidden="true">${m.n}</span>`).join('');
  const li = r.markers.map((m) => `<li><span class="n" aria-hidden="true">${m.n}</span><span>${esc(m.label)}</span></li>`).join('');
  return `<figure class="scene ${cls}"><div class="pic">${r.svg}${mk}${extraPic}</div><figcaption><ol class="labels">${li}</ol></figcaption></figure>`;
}
