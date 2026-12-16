// Sorbents V3: the only script. Everything works without it; it adds play-once, the router's
// spoken answer and remembered spill, the layers part and the size in the product name.
(() => {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

  // play once on entering view (threshold 0, bottom margin -20%: the tall-block lesson)
  const replay = (el) => { el.classList.add('go'); el.getAnimations({ subtree: true }).forEach((a) => { a.cancel(); a.play(); }); };
  const onView = (els, fn) => {
    if (!('IntersectionObserver' in window)) { els.forEach(fn); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { fn(e.target); io.unobserve(e.target); } }), { threshold: 0, rootMargin: '0px 0px -20% 0px' });
    els.forEach((e) => io.observe(e));
  };
  onView(document.querySelectorAll('.play:not(.manual)'), (el) => el.classList.add('go'));
  document.querySelectorAll('[data-replay]').forEach((b) => b.addEventListener('click', () => replay(document.querySelector(b.dataset.replay))));

  // the router: the chosen liquid recolours the take-in above it and plays it again; the answer is spoken
  const router = document.querySelector('.router');
  if (router) {
    const stage = document.querySelector('#stage');
    const status = router.querySelector('#rstatus');
    let busy = false;
    const answer = () => {
      const s = router.querySelector('[name=spill]:checked'), p = router.querySelector('[name=place]:checked');
      if (!s || !p) return;
      const panel = router.querySelector(`#a-${s.value}-${p.value}`);
      if (panel && status) status.textContent = panel.dataset.say || '';
    };
    router.addEventListener('change', (e) => {
      if (e.target.name === 'spill') {
        store.set('v3-spill', e.target.value);
        if (stage) { stage.dataset.liq = e.target.value; if (motion.matches && !busy) { busy = true; replay(stage); setTimeout(() => (busy = false), 250); } }
      }
      answer();
    });
    const last = store.get('v3-spill');
    const r = last && router.querySelector(`[name=spill][value="${last}"]`);
    if (r) { r.checked = true; if (stage) stage.dataset.liq = last; }
  }

  // the layers part: parts once on view; the toggle closes and parts it again
  document.querySelectorAll('.layers').forEach((fig) => {
    const btn = document.querySelector(`[data-layers="#${fig.id}"]`);
    const set = (open) => { fig.classList.toggle('shut', !open); if (btn) btn.setAttribute('aria-pressed', String(open)); };
    if (motion.matches) { set(false); onView([fig], () => setTimeout(() => set(true), 250)); }
    if (btn) btn.addEventListener('click', () => set(fig.classList.contains('shut')));
  });

  // the chosen size, into the product's name and the buy line
  document.querySelectorAll('[data-size-group]').forEach((g) => g.addEventListener('change', (e) => {
    document.querySelectorAll('[data-size-out]').forEach((o) => { o.textContent = e.target.dataset.label; });
  }));
})();
