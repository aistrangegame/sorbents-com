// Inked plans: a scene as data (real units) -> one SVG string. Flat fills, rough.js-inked outlines.
// Same module runs in Node (build) and in the browser (the cross-engine check on the proof page).
// Every element gets its own seed = hash(scene.seed + ':' + element id), so a still is repeatable and
// adding one element changes only that element. Text never goes in the SVG: labels are numbered markers
// that the page writes as HTML over the picture, matched to an HTML list.
import rough from '../vendor/rough/rough.esm.js';

const gen = rough.generator();

// FNV-1a 32-bit, mapped to 1..2^31-1 (rough treats seed 0 as "random").
export function seedFor(sceneSeed, id) {
  let h = 0x811c9dc5;
  const s = `${sceneSeed}:${id}`;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return (h % 2147483646) + 1;
}

const r1 = (n) => { const v = Math.round(n * 10) / 10; return Object.is(v, -0) ? 0 : v; };
// rough's generator route skips fixedDecimalPlaceDigits, so round here.
const roundD = (d) => d.replace(/-?\d*\.?\d+(?:e-?\d+)?/g, (m) => String(r1(parseFloat(m))));
export const segments = (d) => (d.match(/[MLCQAZ]/gi) || []).length;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---- cameras: units -> viewBox px --------------------------------------------------------
function camera(scene, frame) {
  const f = frame || scene;
  const s = f.scale, [ox, oy] = f.origin;
  if (scene.view === 'section') return ([x, y]) => [ox + x * s, oy - y * s];      // y up
  if (scene.view === 'plan') return ([x, y]) => [ox + x * s, oy + y * s];         // y down (north at top)
  // axon: cabinet oblique, depth z goes up-right at 30 deg, half scale
  const k = 0.5, c = Math.cos(Math.PI / 6) * k, sn = Math.sin(Math.PI / 6) * k;
  return ([x, y, z = 0]) => [ox + (x + z * c) * s, oy - (y + z * sn) * s];
}

const polyD = (pts) => 'M' + pts.map((p) => `${r1(p[0])} ${r1(p[1])}`).join('L') + 'Z';
const circleD = (cx, cy, r) => `M${r1(cx - r)} ${r1(cy)}a${r1(r)} ${r1(r)} 0 1 0 ${r1(2 * r)} 0a${r1(r)} ${r1(r)} 0 1 0 ${r1(-2 * r)} 0Z`;

function inkOpts(scene, el) {
  const ink = { ...(scene.ink || {}), ...(el.inkOpts || {}) };
  const weight = { heavy: 2.6, light: 1.4, hair: 1 }[el.ink] || ink.strokeWidth || 2;
  return {
    seed: seedFor(scene.seed, el.id),
    roughness: ink.roughness ?? 0.8,
    bowing: ink.bowing ?? 0.8,
    disableMultiStroke: !(ink.multiStroke ?? true),
    preserveVertices: true,
    strokeWidth: weight,
    stroke: 'k', fill: undefined,
  };
}

const roughD = (drawable) => gen.toPaths(drawable).map((p) => roundD(p.d)).join('');

// ---- element kinds -> {fills:[{cls,d}], ink:d} -----------------------------------------------
function draw(scene, el, P) {
  const o = inkOpts(scene, el);
  const fills = [];
  let ink = '';
  const k = el.kind;
  if (k === 'rect' || k === 'poly') {
    const pts = k === 'rect'
      ? (() => { const [x, y] = el.at, [w, h] = el.size; return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; })()
      : (el.profile ? scene.profiles[el.profile] : el.pts);
    const [ox, oy] = el.offset || [0, 0];
    const sp = pts.map((p) => P([p[0] + ox, p[1] + oy, ...p.slice(2)]));
    if (el.fill) fills.push({ cls: el.fill, d: polyD(sp) });
    if (el.ink !== 'none') ink = roughD(gen.polygon(sp, o));
  } else if (k === 'line') {
    const [a, b] = [P(el.from), P(el.to)];
    ink = roughD(gen.line(a[0], a[1], b[0], b[1], o));
  } else if (k === 'polyline') {
    const sp = el.pts.map(P);
    ink = roughD(gen.linearPath(sp, o));
  } else if (k === 'circle') {
    const [cx, cy] = P(el.at), r = el.r * (el.frameScale || scene.scale);
    if (el.fill) fills.push({ cls: el.fill, d: circleD(cx, cy, r) });
    if (el.ink !== 'none') ink = roughD(gen.circle(cx, cy, 2 * r, o));
  } else if (k === 'box') {
    // axon box: faces front (z = z0), top, right side. at = [x, y, z] of the front-bottom-left corner.
    const [x, y, z] = el.at, [w, h, d] = el.size;
    const front = [[x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z]].map(P);
    const top = [[x, y + h, z], [x + w, y + h, z], [x + w, y + h, z + d], [x, y + h, z + d]].map(P);
    const side = [[x + w, y, z], [x + w, y, z + d], [x + w, y + h, z + d], [x + w, y + h, z]].map(P);
    const f = el.fill;
    if (f) { fills.push({ cls: f + ' t', d: polyD(top) }, { cls: f + ' s', d: polyD(side) }, { cls: f, d: polyD(front) }); }
    if (el.ink !== 'none') {
      // outline once: silhouette + the two inner edges, each its own seeded stroke so the box wobbles as one object
      const sil = [front[0], front[1], side[1], side[2], top[3], front[3]];
      ink = roughD(gen.polygon(sil, o)) +
        roughD(gen.linearPath([front[3], front[2], front[1]], { ...o, seed: o.seed + 1 })) +
        roughD(gen.line(front[2][0], front[2][1], side[2][0], side[2][1], { ...o, seed: o.seed + 2 }));
    }
  } else if (k === 'roll') {
    // axon roll lying on its side, axis along depth z. at = [cx, cy, z0] centre of the front end.
    const s = el.frameScale || scene.scale;
    const [cx, cy, z] = el.at, r = el.r * s;
    const F = P([cx, cy, z]), B = P([cx, cy, z + el.len]);
    const dx = B[0] - F[0], dy = B[1] - F[1], L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L * r, ny = dx / L * r;
    const a1 = [F[0] + nx, F[1] + ny], a2 = [F[0] - nx, F[1] - ny], b1 = [B[0] + nx, B[1] + ny], b2 = [B[0] - nx, B[1] - ny];
    const body = `M${r1(a1[0])} ${r1(a1[1])}L${r1(b1[0])} ${r1(b1[1])}A${r1(r)} ${r1(r)} 0 0 0 ${r1(b2[0])} ${r1(b2[1])}L${r1(a2[0])} ${r1(a2[1])}Z`;
    fills.push({ cls: (el.fill || 'mat') + ' s', d: body }, { cls: el.fill || 'mat', d: circleD(F[0], F[1], r) });
    if (el.ink !== 'none') {
      ink = roughD(gen.path(`M${r1(a1[0])} ${r1(a1[1])}L${r1(b1[0])} ${r1(b1[1])}A${r1(r)} ${r1(r)} 0 0 0 ${r1(b2[0])} ${r1(b2[1])}L${r1(a2[0])} ${r1(a2[1])}`, o)) +
        roughD(gen.circle(F[0], F[1], 2 * r, { ...o, seed: o.seed + 1 }));
      const turns = el.turns ?? 3;
      if (!turns && r > 5) ink += roughD(gen.circle(F[0], F[1], r * 0.55, { ...o, seed: o.seed + 2, strokeWidth: 1 })); // the core
      if (turns && r > 6) { // the wound end: a spiral, light
        const pts = [];
        for (let i = 0; i <= turns * 16; i++) { const t = i / 16 * Math.PI * 2, rr = r * (0.22 + 0.7 * i / (turns * 16)); pts.push([F[0] + Math.cos(t) * rr, F[1] + Math.sin(t) * rr]); }
        ink += roughD(gen.curve(pts, { ...o, seed: o.seed + 2, strokeWidth: 1.2, roughness: (o.roughness || 0) * 0.5 }));
      }
    }
  } else if (k === 'pin') {
    // a map pin whose point sits on `at`. Drawn at its origin; the page wraps it so CSS can drop it
    // without touching a transform attribute (Safari replaces it, the part jumps).
    const r = el.r || 10, hgt = el.h || 36;
    const d = `M0 0C${r1(-r * 0.4)} ${r1(-hgt * 0.45)} ${r1(-r)} ${r1(-hgt + r * 1.2)} ${r1(-r)} ${r1(-hgt + r)}A${r} ${r} 0 1 1 ${r} ${r1(-hgt + r)}C${r} ${r1(-hgt + r * 1.2)} ${r1(r * 0.4)} ${r1(-hgt * 0.45)} 0 0Z`;
    fills.push({ cls: el.fill || 'pin', d }, { cls: 'paper', d: circleD(0, -hgt + r, r * 0.42) });
    if (el.ink !== 'none') ink = roughD(gen.path(d, { ...o, roughness: (o.roughness || 0) * 0.6 }));
    return { fills, ink, pinAt: P(el.at) };
  } else {
    throw new Error(`unknown kind ${k} on ${el.id}`);
  }
  return { fills, ink };
}

// repeat: expand {kind:'repeat', id, of:{...}, n:[a,b,c], step:[dx,dy,dz]} into children with ids id-i-j-k
export function expand(elements) {
  const out = [];
  for (const el of elements) {
    if (el.kind !== 'repeat') { out.push(el); continue; }
    const [na, nb, nc = 1] = el.n, [sa, sb, sc = 0] = el.step;
    const kids = [];
    for (let c = 0; c < nc; c++) for (let b = 0; b < nb; b++) for (let a = 0; a < na; a++) {
      const at = el.of.at.slice();
      at[0] += a * sa; at[1] += b * sb; if (at.length > 2) at[2] += c * sc; else at[1] += 0;
      kids.push({ ...el.of, id: `${el.id}-${a}-${b}-${c}`, at, frame: el.frame ?? el.of.frame, _z: c, _x: a, _y: b });
    }
    // back to front for axon: far z first, then left to right, bottom up
    if (el.order !== 'as-is') kids.sort((p, q) => (q._z - p._z) || (p._x - q._x) || (p._y - q._y));
    out.push(...kids);
  }
  return out;
}

// ---- the scene ---------------------------------------------------------------------------
export function render(scene, opts = {}) {
  const [W, H] = scene.viewBox;
  const els = expand(scene.elements);
  const parts = [];
  const stats = { elements: els.length, maxSegments: 0, maxSegmentsId: '' };
  const pins = [];
  for (const el of els) {
    const frame = el.frame ? scene.frames[el.frame] : null;
    const P = camera(scene, frame);
    const e = frame ? { ...el, frameScale: frame.scale } : el;
    const { fills, ink, pinAt } = draw(scene, e, P);
    const seg = segments(ink);
    if (seg > stats.maxSegments) { stats.maxSegments = seg; stats.maxSegmentsId = el.id; }
    const gid = `${scene.id}-${el.id}`;
    const body = fills.map((f) => `<path class="${f.cls}" d="${f.d}"/>`).join('') +
      (ink ? `<path class="k${el.ink && el.ink !== 'none' ? ' ' + el.ink : ''}${el.dash ? ' dash' : ''}" d="${ink}"/>` : '');
    if (pinAt) {
      pins.push({ id: el.id, at: pinAt, i: el.i ?? pins.length });
      parts.push({ id: el.id, markup: `<g id="${gid}" transform="translate(${r1(pinAt[0])} ${r1(pinAt[1])})"><g class="pin" style="--i:${el.i ?? pins.length - 1}">${body}</g></g>` });
    } else {
      parts.push({ id: el.id, markup: `<g id="${gid}"${el.cls ? ` class="${el.cls}"` : ''}>${body}</g>` });
    }
  }
  const t = `${scene.id}-t`, d = `${scene.id}-d`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${t} ${d}" class="inked ${scene.view}">` +
    `<title id="${t}">${esc(scene.alt)}</title><desc id="${d}">${esc(scene.long)}</desc>` +
    parts.map((p) => p.markup).join('') + (opts.extra || '') + `</svg>`;
  // markers: positions as % of the picture, for HTML overlays
  const markers = (scene.markers || []).map((m) => {
    const P = camera(scene, m.frame ? scene.frames[m.frame] : null);
    let [x, y] = P(m.at);
    if (m.pin) y -= 26; // sits on the pin's head (pin h 36, r 10)
    return { n: m.n, label: m.label, pin: !!m.pin, i: m.pin ? m.n - 1 : undefined, left: r1(x / W * 100), top: r1(y / H * 100) };
  });
  return { svg, parts, markers, stats, pins };
}
