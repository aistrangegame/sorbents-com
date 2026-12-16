// Builds the proof pages from the scene files.   node public/proofs/build.mjs [--verify]
// Build-time only: the pages it writes are static and need no script to show their pictures.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { render, segments } from './lib/inked.mjs';
import { shell, figure, esc } from './lib/page.mjs';

const here = new URL('.', import.meta.url);
const read = (p) => JSON.parse(readFileSync(new URL(p, here), 'utf8'));
const write = (p, s) => writeFileSync(new URL(p, here), s);
const sha = (s) => createHash('sha256').update(s).digest('hex');
const gz = (s) => gzipSync(Buffer.from(s), { level: 9 }).length;

const scenes = { rail: read('scenes/rail-section.json'), plant: read('scenes/plant-plan.json'), scale: read('scenes/scale-ladder.json') };
const withInk = (sc, ink) => ({ ...sc, ink: { ...sc.ink, ...ink } });

// ---------- Proof 1: inked plans ----------
function proof1() {
  const r = Object.fromEntries(Object.entries(scenes).map(([k, sc]) => [k, render(sc)]));
  const hashes = Object.fromEntries(Object.entries(r).map(([k, x]) => [k, sha(x.svg)]));
  const body = `<h1>Proof 1: Inked plans</h1>
<p><span class="swatch" aria-hidden="true"></span> Mat</p>
<h2>Rail track, cross-section</h2>${figure(r.rail)}
<h2>Plant floor, plan</h2>${figure(r.plant)}
<h2>Roll, pallet, trailer</h2>${figure(r.scale)}
<h2>Render check</h2>
<p><a href="compare.html">Roughness and stroke compared</a></p>
<p id="check" role="status">Browser render: not run</p>`;
  // The same module re-renders in the browser and compares hashes with the build's: proves the seed is engine-independent.
  const script = `<script type="module">
const want = ${JSON.stringify(hashes)};
const files = {rail:'rail-section',plant:'plant-plan',scale:'scale-ladder'};
const out = document.getElementById('check');
try {
  const { render } = await import('../lib/inked.mjs');
  const hex = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
  const res = [];
  for (const [k, f] of Object.entries(files)) {
    const sc = await (await fetch('../scenes/' + f + '.json')).json();
    res.push((await hex(render(sc).svg)) === want[k]);
  }
  out.textContent = 'Browser render matches build: ' + (res.every(Boolean) ? 'yes, 3 of 3' : 'no, ' + res.filter(Boolean).length + ' of 3');
  out.dataset.ok = String(res.every(Boolean));
} catch (e) { out.textContent = 'Browser render: failed (' + e.message + ')'; out.dataset.ok = 'false'; }
</script>
`;
  write('inked/index.html', shell({ title: 'Proof 1: Inked plans', body, scripts: script }));

  // compare page: the rail scene at three roughness levels, double stroke and single stroke
  let cmp = '<h1>Proof 1: Roughness and stroke</h1>';
  for (const ms of [true, false]) for (const rough of [0.4, 0.8, 1.2]) {
    const sc = { ...withInk(scenes.rail, { roughness: rough, multiStroke: ms }), id: `rail-${ms ? 'd' : 's'}-${String(rough).replace('.', '')}` };
    cmp += `<h2>Roughness ${rough}, ${ms ? 'double stroke' : 'single stroke'}</h2>${figure(render(sc))}`;
  }
  write('inked/compare.html', shell({ title: 'Proof 1: Roughness and stroke', body: cmp }));
  return { r, hashes };
}

// ---------- verify: determinism, locality, bytes ----------
function verify() {
  const out = {};
  for (const [k, sc] of Object.entries(scenes)) {
    const a = render(sc).svg, b = render(JSON.parse(JSON.stringify(sc))).svg;
    const row = { same_seed_identical: a === b, sha: sha(a).slice(0, 16) };
    // add one element in the middle of the list: every other element's markup must be unchanged
    const added = JSON.parse(JSON.stringify(sc));
    const mid = Math.floor(added.elements.length / 2);
    added.elements.splice(mid, 0, { id: 'added-probe', kind: 'rect', at: added.view === 'axon' ? [10, 10, 0] : [1, 1], size: added.view === 'axon' ? [5, 5, 5] : [2, 2], fill: 'mat', ink: 'light', ...(added.frames ? { frame: Object.keys(added.frames)[0] } : {}) });
    const p0 = new Map(render(sc).parts.map((p) => [p.id, p.markup]));
    const p1 = render(added).parts;
    const changed = p1.filter((p) => p.id !== 'added-probe' && p0.get(p.id) !== p.markup).map((p) => p.id);
    row.add_one_changed_others = changed.length; row.elements = p0.size;
    // bytes: multiStroke on/off x roughness
    row.bytes = {};
    for (const ms of [true, false]) for (const rough of [0.4, 0.8, 1.2]) {
      const s = render(withInk(sc, { multiStroke: ms, roughness: rough }));
      row.bytes[`${ms ? 'double' : 'single'} r${rough}`] = { raw: s.svg.length, gz: gz(s.svg), maxSegments: s.stats.maxSegments };
    }
    // flat-only reference (no ink at all), to show what the ink costs
    const flat = render({ ...sc, elements: sc.elements.map((e) => ({ ...e, ink: 'none', of: e.of ? { ...e.of, ink: 'none' } : undefined })) });
    row.bytes['fills only'] = { raw: flat.svg.length, gz: gz(flat.svg) };
    out[k] = row;
  }
  return out;
}

const p1 = proof1();
const mod = await import('./build-rest.mjs').catch((e) => { if (e.code === 'ERR_MODULE_NOT_FOUND') return null; throw e; });
if (mod) await mod.build({ scenes, render, read, write, shell, figure, esc, sha, gz, withInk });
if (process.argv.includes('--verify')) console.log(JSON.stringify({ hashes: p1.hashes, verify: verify() }, null, 1));
else console.log('built', Object.keys(p1.hashes).map((k) => `${k} ${p1.r[k].svg.length} B`).join(', '));
