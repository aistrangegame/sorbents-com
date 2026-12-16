// V1 · minimal script. Everything works without it: the router answers by CSS :has(), drawings show their
// finished still, the menu is a native disclosure, the form opens the mail app. This adds: play once in view,
// replay, predict-then-show, the layers toggle, the router's spoken answer and memory, Escape for the menu,
// and the quote receipt preview.
(() => {
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');

  // play once on entering view (threshold 0, bottom margin -20%: the tall-block lesson)
  const onView = (els, fn) => {
    if (!('IntersectionObserver' in window)) { els.forEach(fn); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { fn(e.target); io.unobserve(e.target); } }), { threshold: 0, rootMargin: '0px 0px -20% 0px' });
    els.forEach((e) => io.observe(e));
  };
  const replay = (t) => { t.classList.add('go'); t.getAnimations({ subtree: true }).forEach((a) => { a.cancel(); a.play(); }); };
  onView($$('.play:not(.predict-fig), .spills, .layers'), (t) => t.classList.add('go'));
  $$('[data-replay]').forEach((b) => b.addEventListener('click', () => replay($(b.dataset.replay))));

  // predict, then show: the drawing waits on its first frame until the reader taps
  $$('[data-show]').forEach((b) => b.addEventListener('click', () => {
    const t = $(b.dataset.show); replay(t); b.hidden = true;
    const again = $(`[data-replay="${b.dataset.show}"]`); if (again) { again.hidden = false; again.focus(); }
  }));

  // the layers part: lift apart / lay together
  $$('[data-toggle-layers]').forEach((b) => b.addEventListener('click', () => {
    const t = $(b.dataset.toggleLayers); t.classList.add('go');
    const shut = t.classList.toggle('shut');
    b.setAttribute('aria-pressed', String(!shut));
  }));

  // router: say the answer, colour and replay the take-in, remember the spill on this phone only
  const router = $('#router');
  if (router) {
    const say = $('#router-say'), take = $('#take');
    const read = () => {
      const s = $('[name=spill]:checked', router), p = $('[name=place]:checked', router);
      if (!s || !p) return;
      const ans = $(`.ans[data-pair="${s.value}-${p.value}"]`);
      if (ans && say) say.textContent = [...ans.querySelectorAll('h3, h4')].map((h) => h.textContent.trim()).join('. ');
    };
    router.addEventListener('change', (e) => {
      if (e.target.name === 'spill') {
        try { localStorage.setItem('v1-spill', e.target.value); } catch (_) {}
        if (take && motion.matches) replay(take);
      }
      read();
    });
    try { const k = localStorage.getItem('v1-spill'); const r = k && $(`#s-${k}`); if (r) r.checked = true; } catch (_) {}
  }

  // menu: Escape closes it and returns focus
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const m = $('details.menu[open]'); if (m) { m.open = false; $('summary', m).focus(); }
  });

  // quote: Sid settles in when the buyer starts; the receipt names the reply day
  $$('form.quote').forEach((f) => {
    f.addEventListener('focusin', () => f.classList.add('engaged'), { once: true });
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!f.reportValidity()) return;
      const d = new Date(); do { d.setDate(d.getDate() + 1); } while (d.getDay() === 0 || d.getDay() === 6);
      const rc = f.nextElementSibling; const day = rc.querySelector('[data-replyday]');
      if (day) day.textContent = 'By ' + d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) + '.';
      f.hidden = true; rc.hidden = false; rc.focus();
    });
  });
})();
