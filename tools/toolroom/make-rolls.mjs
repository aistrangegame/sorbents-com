// Procedural glTF (GLB) rolls for /v/tools/real-size/. No dependencies.
// node make-rolls.mjs <textureDir> <outDir>
// A roll lying on the floor with six feet rolled out toward the viewer, in metres (1 unit = 1 m),
// so AR places it at true size. Width and the rolled-out length are real; the roll's thickness is approximate.
import fs from 'node:fs';
import path from 'node:path';
const [texDir, outDir] = process.argv.slice(2);
const IN = 0.0254, FT = 0.3048;

// width: a stated roll width (Products table). dia: approximate (worked from caliper x length where the spec gives a caliper, else read off the photo).
const ROLLS = [
  { id: 'w278-36', tex: 'w278', back: 'tex', width: 36, dia: 22, thick: 0.007, edge: [0.62, 0.62, 0.63] },                       // Rag Rug 36 in x 150 ft (recoOv1UC8HZXs9Iy)
  { id: 'w282-36', tex: 'w282', back: [0.035, 0.035, 0.04], backRough: 0.35, width: 36, dia: 12.5, thick: 0.003, edge: [0.2, 0.2, 0.21] }, // BSM 36 in x 100 ft (recAymExHeVvF2nbh)
  { id: 'w280-36', tex: 'w280', back: [0.16, 0.16, 0.17], backRough: 0.3, width: 36, dia: 12.5, thick: 0.003, edge: [0.25, 0.25, 0.26] }, // StickyBack 36 in x 100 ft (recIejFJkP19HzhNs)
  { id: 'w281-58', tex: 'w281', back: 'w281b', width: 58, dia: 12, thick: 0.004, edge: [0.55, 0.55, 0.55] },                     // outdoor and track mat 58 in x 80 ft (recSrauz5cIj5WhEu)
  { id: 'w281-19', tex: 'w281', back: 'w281b', width: 19, dia: 12, thick: 0.004, edge: [0.55, 0.55, 0.55] },                     // 19 in x 80 ft
  { id: 'w393-30', tex: 'w393', back: 'tex', width: 30, dia: 16, thick: 0.003, edge: [0.5, 0.5, 0.5] },                          // universal 30 in x 150 ft (recHBMxoHxfsaPEbG)
  { id: 'w401-31', tex: 'w401', back: [0.72, 0.73, 0.74], backRough: 0.25, backMetal: 0.6, width: 31, dia: 7, thick: 0.003, edge: [0.5, 0.5, 0.5] }, // surgical mat 31 in x 50 ft (recJJP6nT8MLuO9Ll)
];
const TILE = 0.42; // metres of mat one texture tile covers

function build(r) {
  const W = r.width * IN, R = (r.dia * IN) / 2, r0 = 1.5 * IN, t = r.thick, Ls = 6 * FT, N = 56;
  const prims = { top: g(), back: g(), edge: g(), core: g() };
  function g() { return { p: [], n: [], uv: [], i: [] }; }
  const v = (m, p, n, uv) => { m.p.push(...p); m.n.push(...n); m.uv.push(...uv); return m.p.length / 3 - 1; };
  const quad = (m, a, b, c, d) => m.i.push(a, b, c, a, c, d);
  const cy = R + t, cz = -R; // roll centre; it rests on the sheet's plane
  // outer surface of the roll: the mat's back faces out
  for (let k = 0; k <= N; k++) {
    const a = (k / N) * Math.PI * 2, y = cy + Math.cos(a) * R, z = cz + Math.sin(a) * R, n = [0, Math.cos(a), Math.sin(a)];
    v(prims.back, [-W / 2, y, z], n, [0, (a * R) / TILE]); v(prims.back, [W / 2, y, z], n, [W / TILE, (a * R) / TILE]);
    if (k) { const b = k * 2; quad(prims.back, b - 2, b, b + 1, b - 1); }
  }
  // end faces (annulus) and the cardboard core
  for (const s of [-1, 1]) {
    const m = prims.edge, base = m.p.length / 3;
    for (let k = 0; k <= N; k++) {
      const a = (k / N) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a);
      v(m, [(s * W) / 2, cy + c * r0, cz + sn * r0], [s, 0, 0], [(c * r0) / TILE, (sn * r0) / TILE]);
      v(m, [(s * W) / 2, cy + c * R, cz + sn * R], [s, 0, 0], [(c * R) / TILE, (sn * R) / TILE]);
      if (k) { const b = base + k * 2; s > 0 ? quad(m, b - 2, b - 1, b + 1, b) : quad(m, b - 2, b, b + 1, b - 1); }
    }
  }
  for (let k = 0; k <= N; k++) {
    const a = (k / N) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a), m = prims.core;
    v(m, [-W / 2, cy + c * r0, cz + sn * r0], [0, -c, -sn], [0, 0]); v(m, [W / 2, cy + c * r0, cz + sn * r0], [0, -c, -sn], [1, 0]);
    if (k) { const b = k * 2; quad(m, b - 2, b, b + 1, b - 1); }
  }
  // the rolled-out sheet: top face, then its three visible edges
  const z0 = cz, z1 = Ls;
  { const m = prims.top, S = 12;
    for (let k = 0; k <= S; k++) { const z = z0 + ((z1 - z0) * k) / S;
      v(m, [-W / 2, t, z], [0, 1, 0], [0, z / TILE]); v(m, [W / 2, t, z], [0, 1, 0], [W / TILE, z / TILE]);
      if (k) { const b = k * 2; quad(m, b - 2, b, b + 1, b - 1); } } }
  { const m = prims.edge; let b;
    b = m.p.length / 3; v(m, [-W / 2, 0, z1], [0, 0, 1], [0, 0]); v(m, [W / 2, 0, z1], [0, 0, 1], [1, 0]); v(m, [W / 2, t, z1], [0, 0, 1], [1, .02]); v(m, [-W / 2, t, z1], [0, 0, 1], [0, .02]); quad(m, b, b + 1, b + 2, b + 3);
    for (const s of [-1, 1]) { b = m.p.length / 3; const x = (s * W) / 2;
      v(m, [x, 0, z0], [s, 0, 0], [0, 0]); v(m, [x, 0, z1], [s, 0, 0], [1, 0]); v(m, [x, t, z1], [s, 0, 0], [1, .02]); v(m, [x, t, z0], [s, 0, 0], [0, .02]);
      s > 0 ? quad(m, b, b + 3, b + 2, b + 1) : quad(m, b, b + 1, b + 2, b + 3); } }
  return { prims, W, R, Ls };
}

function glb(r) {
  const { prims } = build(r);
  const chunks = []; let off = 0; const views = [], accessors = [];
  const push = (buf, target) => { const pad = (4 - (buf.length % 4)) % 4; views.push({ buffer: 0, byteOffset: off, byteLength: buf.length, ...(target ? { target } : {}) }); chunks.push(buf, Buffer.alloc(pad)); off += buf.length + pad; return views.length - 1; };
  const f32 = (arr, type) => { const a = new Float32Array(arr), n = type === 'VEC3' ? 3 : 2; const acc = { bufferView: push(Buffer.from(a.buffer), 34962), componentType: 5126, count: a.length / n, type };
    if (type === 'VEC3') { const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9]; for (let i = 0; i < a.length; i += 3) for (let j = 0; j < 3; j++) { mn[j] = Math.min(mn[j], a[i + j]); mx[j] = Math.max(mx[j], a[i + j]); } acc.min = mn; acc.max = mx; }
    accessors.push(acc); return accessors.length - 1; };
  const u16 = (arr) => { const a = new Uint16Array(arr); accessors.push({ bufferView: push(Buffer.from(a.buffer), 34963), componentType: 5123, count: a.length, type: 'SCALAR' }); return accessors.length - 1; };
  const images = [], textures = [];
  const texIndex = (name) => { const bv = push(fs.readFileSync(path.join(texDir, name + '.jpg'))); images.push({ bufferView: bv, mimeType: 'image/jpeg' }); textures.push({ source: images.length - 1, sampler: 0 }); return textures.length - 1; };
  const tTop = texIndex(r.tex);
  const pbr = (o) => ({ metallicFactor: 0, roughnessFactor: 0.95, ...o });
  const backMat = r.back === 'tex' ? { name: 'back', pbrMetallicRoughness: pbr({ baseColorTexture: { index: tTop }, baseColorFactor: [.92, .92, .92, 1] }) }
    : Array.isArray(r.back) ? { name: 'back', pbrMetallicRoughness: pbr({ baseColorFactor: [...r.back, 1], roughnessFactor: r.backRough ?? 0.9, metallicFactor: r.backMetal ?? 0 }) }
    : { name: 'back', pbrMetallicRoughness: pbr({ baseColorTexture: { index: texIndex(r.back) } }) };
  const materials = [
    { name: 'top', pbrMetallicRoughness: pbr({ baseColorTexture: { index: tTop } }) }, backMat,
    { name: 'edge', doubleSided: true, pbrMetallicRoughness: pbr({ baseColorFactor: [...r.edge, 1] }) },
    { name: 'core', doubleSided: true, pbrMetallicRoughness: pbr({ baseColorFactor: [0.55, 0.42, 0.28, 1] }) },
  ];
  const primitives = ['top', 'back', 'edge', 'core'].map((k, mi) => ({ attributes: { POSITION: f32(prims[k].p, 'VEC3'), NORMAL: f32(prims[k].n, 'VEC3'), TEXCOORD_0: f32(prims[k].uv, 'VEC2') }, indices: u16(prims[k].i), material: mi }));
  const json = { asset: { version: '2.0', generator: 'sorbents toolroom make-rolls.mjs' }, scene: 0, scenes: [{ nodes: [0] }], nodes: [{ mesh: 0, name: r.id }], meshes: [{ primitives }],
    materials, textures, images, samplers: [{ magFilter: 9729, minFilter: 9987, wrapS: 10497, wrapT: 10497 }], accessors, bufferViews: views, buffers: [{ byteLength: off }] };
  let jb = Buffer.from(JSON.stringify(json)); jb = Buffer.concat([jb, Buffer.alloc((4 - (jb.length % 4)) % 4, 0x20)]);
  const bin = Buffer.concat(chunks), head = Buffer.alloc(12), jh = Buffer.alloc(8), bh = Buffer.alloc(8);
  head.writeUInt32LE(0x46546c67, 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(12 + 8 + jb.length + 8 + bin.length, 8);
  jh.writeUInt32LE(jb.length, 0); jh.writeUInt32LE(0x4e4f534a, 4); bh.writeUInt32LE(bin.length, 0); bh.writeUInt32LE(0x004e4942, 4);
  return Buffer.concat([head, jh, jb, bh, bin]);
}
for (const r of ROLLS) { const b = glb(r); fs.writeFileSync(path.join(outDir, r.id + '.glb'), b); console.log(r.id, b.length); }
