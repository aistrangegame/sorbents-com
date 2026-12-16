// V2: the few behaviours that need script. Everything works without it (router by CSS :has and links,
// drawings as finished stills, buttons hidden under html:not(.js)).
(() => {
  const d = document, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // play once on entering view: threshold 0, bottom margin -20% (design-emergence observed limits)
  const playOnce = (els, fn) => {
    if (!('IntersectionObserver' in window)) { els.forEach(fn); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { fn(e.target); io.unobserve(e.target); } }), { threshold: 0, rootMargin: '0px 0px -20% 0px' });
    els.forEach((e) => io.observe(e));
  };
  playOnce(d.querySelectorAll('.take'), (t) => t.classList.add('go'));
  d.querySelectorAll('[data-replay]').forEach((b) => b.addEventListener('click', () => {
    const t = d.querySelector(b.dataset.replay); t.classList.add('go');
    t.getAnimations({ subtree: true }).forEach((a) => { a.cancel(); a.play(); });
  }));
  // the layers part: closed until in view, then parts once; the button closes and parts again
  const st = d.getElementById('stack');
  if (st && !reduce) {
    st.classList.add('closed');
    playOnce([st], (s) => setTimeout(() => s.classList.remove('closed'), 250));
    const b = st.querySelector('[data-stack]');
    b && b.addEventListener('click', () => { st.classList.add('closed'); setTimeout(() => st.classList.remove('closed'), 700); });
  }
  // router: a matrix cell picks both answers; the last spill is remembered on this phone only
  const pick = (s, p) => { const a = d.getElementById('s-' + s), b = d.getElementById('p-' + p); if (a) a.checked = true; if (b) b.checked = true; };
  d.querySelectorAll('.matrix a[data-s]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault(); pick(a.dataset.s, a.dataset.p);
    const ans = d.getElementById('pair-' + a.dataset.s + '-' + a.dataset.p);
    if (ans) ans.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    try { localStorage.setItem('v2-spill', a.dataset.s); } catch (_) {}
  }));
  d.querySelectorAll('input[name=spill]').forEach((r) => r.addEventListener('change', () => { try { localStorage.setItem('v2-spill', r.value); } catch (_) {} }));
  try { const s = localStorage.getItem('v2-spill'); if (s && d.getElementById('s-' + s)) d.getElementById('s-' + s).checked = true; } catch (_) {}
  // printable spec card for the chosen size
  const sz = d.getElementById('spec-size');
  d.querySelectorAll('input[name=size]').forEach((r) => r.addEventListener('change', () => { if (sz) sz.textContent = r.value; }));
  d.querySelectorAll('[data-print]').forEach((b) => b.addEventListener('click', () => window.print()));
})();
