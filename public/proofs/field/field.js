// Proof 3: absorption field. One spill, twice: on a bare floor (spreads) and on the mat (held where it lands).
// Each panel is a 96 x 96 grid with two arrays: liquid on the surface and liquid taken into the mat.
// Runs to completion once and stops. The same code paints the still for reduced motion.
// Scripts off: the canvas shows its fallback <img> (the PNG still made from this same code).
(() => {
  const N = 96, NN = N * N;
  const P = {
    floor: { spread: 0.6, film: 0.011, absorb: 0, cap: 0, wick: 0, base: [196, 192, 184], speck: 14 },
    mat: { spread: 0.16, film: 0.004, absorb: 0.35, cap: 0.36, wick: 0.03, base: [212, 80, 15], speck: 26 },
  };
  const LIQ = [42, 29, 18];          // the spill, on the surface
  const HELD = [74, 30, 8];          // the mat's colour where it has taken liquid in
  const POUR_STEPS = 60, VOLUME = 210, MAX_STEPS = 1300, EPS = 0.02;

  function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  // smooth value noise, seeded: fibre (mat) and roughness (floor) so the spread is not a perfect circle
  function noiseMap(seed, cell) {
    const r = rng(seed), g = Math.ceil(N / cell) + 2, grid = new Float32Array(g * g).map(() => r());
    const m = new Float32Array(NN);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const fx = x / cell, fy = y / cell, ix = fx | 0, iy = fy | 0, tx = fx - ix, ty = fy - iy;
      const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
      const a = grid[iy * g + ix], b = grid[iy * g + ix + 1], c = grid[(iy + 1) * g + ix], d = grid[(iy + 1) * g + ix + 1];
      m[y * N + x] = a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
    }
    return m;
  }

  function makePanel(kind, seed) {
    const p = P[kind];
    const tex = noiseMap(seed, 7), tex2 = noiseMap(seed + 1, 2.5), pour = noiseMap(99, 5);
    return { kind, p, surf: new Float32Array(NN), held: new Float32Array(NN), next: new Float32Array(NN), tex, tex2, pour, step: 0, done: false };
  }

  function step(S) {
    const { p, surf, held, next, tex, pour } = S;
    // pour: the same irregular splash into both panels for the first steps
    if (S.step < POUR_STEPS) {
      const c = N / 2, R = 6;
      for (let y = c - R; y <= c + R; y++) for (let x = c - R; x <= c + R; x++) {
        const d = Math.hypot(x - c, y - c); if (d > R) continue;
        surf[y * N + x] += (VOLUME / POUR_STEPS) * (1 - d / R) * (0.6 + pour[y * N + x] * 0.8) / 80;
      }
    }
    next.set(surf);
    let change = 0;
    for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) {
      const i = y * N + x, h = surf[i];
      const film = p.film * (0.35 + tex[i] * 1.5); // rough patches hold a thicker film: an irregular edge
      if (h <= film) continue;
      // flow downhill to the four neighbours, eased by the local texture (fibre or floor roughness)
      const k = p.spread * (0.2 + tex[i] * 0.8);
      const kk = Math.min(0.2, k * 0.5), lim = (h - film) * 0.25;
      let j = i - 1, dh = h - surf[j], f;
      if (dh > 0) { f = Math.min(dh * kk, lim); next[i] -= f; next[j] += f; change += f; }
      j = i + 1; dh = h - surf[j];
      if (dh > 0) { f = Math.min(dh * kk, lim); next[i] -= f; next[j] += f; change += f; }
      j = i - N; dh = h - surf[j];
      if (dh > 0) { f = Math.min(dh * kk, lim); next[i] -= f; next[j] += f; change += f; }
      j = i + N; dh = h - surf[j];
      if (dh > 0) { f = Math.min(dh * kk, lim); next[i] -= f; next[j] += f; change += f; }
    }
    // take-in: a share of the surface liquid goes into the fibre, up to what the cell can hold
    if (p.absorb) {
      for (let i = 0; i < NN; i++) {
        const room = p.cap * (0.7 + tex[i] * 0.6) - held[i];
        if (room <= 0 || next[i] <= 0) continue;
        const a = Math.min(next[i], room, next[i] * p.absorb + 0.004);
        next[i] -= a; held[i] += a; change += a;
      }
      // a little wicking inside the fibre, only from nearly full cells: a soft edge, not a spread
      for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) {
        const i = y * N + x, cap = p.cap * (0.7 + tex[i] * 0.6);
        if (held[i] < cap * 0.8) continue;
        let j = i - 1, d = held[i] - held[j], f;
        if (d > 0) { f = d * p.wick; held[i] -= f; held[j] += f; change += f; }
        j = i + 1; d = held[i] - held[j];
        if (d > 0) { f = d * p.wick; held[i] -= f; held[j] += f; change += f; }
        j = i - N; d = held[i] - held[j];
        if (d > 0) { f = d * p.wick; held[i] -= f; held[j] += f; change += f; }
        j = i + N; d = held[i] - held[j];
        if (d > 0) { f = d * p.wick; held[i] -= f; held[j] += f; change += f; }
      }
    }
    S.surf.set(next);
    S.step++; S.change = change;
    if (S.step > POUR_STEPS && (change < EPS || S.step >= MAX_STEPS)) S.done = true;
    return change;
  }

  function paint(S, ctx, img, small) {
    const { p, surf, held, tex, tex2 } = S, d = img.data;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const i = y * N + x, o = i * 4;
      const t = (tex2[i] - 0.5) * p.speck + (tex[i] - 0.5) * p.speck * 0.5;
      let r = p.base[0] + t, g = p.base[1] + t * 0.8, b = p.base[2] + t * 0.6;
      if (p.cap) { // taken in: the mat darkens
        const w = Math.min(1, held[i] / (p.cap * 0.55));
        r += (HELD[0] - r) * w; g += (HELD[1] - g) * w; b += (HELD[2] - b) * w;
      }
      const h = surf[i];
      if (h > 0.006) { // standing liquid: dark film, a darker rim where it meets dry floor, a soft sheen from its slope
        let a = Math.min(0.95, h * 8 + 0.5);
        if (x > 0 && y > 0 && x < N - 1 && y < N - 1 && (surf[i - 1] < 0.006 || surf[i + 1] < 0.006 || surf[i - N] < 0.006 || surf[i + N] < 0.006)) a = Math.min(1, a + 0.25);
        r += (LIQ[0] - r) * a; g += (LIQ[1] - g) * a; b += (LIQ[2] - b) * a;
        const sl = x > 0 && y > 0 ? (surf[i - 1] - h) + (surf[i - N] - h) : 0;
        const sh = Math.max(0, Math.min(1, sl * 40)) * 70 * (p.cap ? 0 : 1);
        r += sh; g += sh; b += sh;
      }
      d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255;
    }
    small.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(small.canvas, 0, 0, ctx.canvas.width, ctx.canvas.height);
  }

  function setup(canvas) {
    const kind = canvas.dataset.kind;
    const S = makePanel(kind, kind === 'mat' ? 4401 : 4402);
    const px = Math.min(768, Math.round(canvas.clientWidth * Math.min(devicePixelRatio || 1, 3))) || 384;
    canvas.width = canvas.height = px;
    const ctx = canvas.getContext('2d');
    const sc = document.createElement('canvas'); sc.width = sc.height = N;
    const small = sc.getContext('2d');
    return { S, ctx, small, img: small.createImageData(N, N), canvas };
  }

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const panels = [...document.querySelectorAll('canvas[data-kind]')].map(setup);
  const stats = (window.__field = { frames: [], steps: 0, settled: false });
  const finish = () => { for (const q of panels) { while (!q.S.done) step(q.S); paint(q.S, q.ctx, q.img, q.small); } stats.steps = panels[0].S.step; stats.settled = true; };

  // start state: clean floor and clean mat
  panels.forEach((q) => paint(q.S, q.ctx, q.img, q.small));
  document.documentElement.classList.add('field-ready');
  const q = new URLSearchParams(location.search);
  if (reduce || q.has('still')) { finish(); return; }
  if (q.has('hold')) return; // for the start still only

  const SUB = 10; // simulation steps per frame: about 2.5 s to settle at 60 fps
  function frame() {
    const t0 = performance.now();
    let sim = 0;
    const sub = Math.min(SUB, 1 + (stats.frames.length >> 1)); // ramp up while the engine warms the step code
    for (const q of panels) for (let k = 0; k < sub && !q.S.done; k++) step(q.S);
    const t1 = performance.now(); sim = t1 - t0;
    for (const q of panels) paint(q.S, q.ctx, q.img, q.small);
    const t2 = performance.now();
    stats.frames.push([+(sim).toFixed(2), +(t2 - t1).toFixed(2)]);
    if (panels.every((q) => q.S.done)) { stats.steps = panels[0].S.step; stats.settled = true; return; }
    requestAnimationFrame(frame);
  }
  const start = () => { if (stats.running) return; stats.running = true; requestAnimationFrame(frame); };
  const box = document.querySelector('.field');
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); start(); } }, { rootMargin: '0px 0px -25% 0px' });
  io.observe(box);
  document.querySelector('[data-replay]')?.addEventListener('click', () => {
    for (const q of panels) { const f = makePanel(q.S.kind, q.S.kind === 'mat' ? 4401 : 4402); q.S = f; }
    stats.frames = []; stats.settled = false; stats.running = false; start();
  });
})();
