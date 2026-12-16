/* Inside the mat: the page side. No WebGL here.
   It decides between the moving piece and the stills, runs the chapter steps (IntersectionObserver, state not events),
   wires the tap controls, and loads the engine only when the piece is near the screen.
   Embed: put the section from embed.html in a page, link itm.css, load this file as a module. */
const QS = new URLSearchParams(location.search);

export function mount(root) {
  if (!root || root.__itm) return; root.__itm = {};
  const base = new URL(root.dataset.itmBase || './', import.meta.url.replace(/[^/]*$/, ''));
  const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
  const stage = $('.itm-stage'), canvas = $('.itm-canvas'), steps = $$('.itm-step'), ticks = $$('.itm-progress i'), labels = $$('.itm-label');
  const pauseBtn = $('[data-itm-pause]'), motionBtn = $('[data-itm-motion]');
  const rm = matchMedia('(prefers-reduced-motion: reduce)');
  let hasGL = false; try { const c = document.createElement('canvas'); hasGL = !!c.getContext('webgl2'); } catch (e) {}
  const pref = () => { try { return sessionStorage.getItem('itm-motion'); } catch (e) { return null; } };
  const wantLive = () => QS.get('itm') === 'stills' ? false : hasGL && (QS.get('itm') === 'live' || (pref() ? pref() === 'on' : !rm.matches));

  let engine = null, loading = null, current = -1, live = false, paused = false, near = false, io = null, ioNear = null, ro = null;
  const state = { liquid: 'oil', surface: 'mat', explode: false };

  function setVH() { root.style.setProperty('--itm-vh', window.innerHeight + 'px'); }   // pixel heights: toolbars change vh mid-scroll
  let lastW = 0;
  function onResize() { if (window.innerWidth !== lastW) { lastW = window.innerWidth; setVH(); } if (engine) engine.resize(); }

  function showStep(i) {
    if (i === current) return; current = i;
    steps.forEach((s, k) => s.classList.toggle('is-current', k === i));
    ticks.forEach((t, k) => t.classList.toggle('on', k <= i));
    if (engine) engine.setChapter(i);
  }
  function placeLabels(st) {
    for (let i = 0; i < 3; i++) { const L = st.labels[i], el = labels[i]; if (!el) continue;
      if (L.a < 0.01) { if (el.style.opacity !== '0') el.style.opacity = '0'; continue; }
      const h = el.offsetHeight || 48;
      el.style.opacity = L.a.toFixed(2);
      const x = L.side ? Math.min(L.xr + 18, stage.clientWidth - el.offsetWidth - 10) : Math.max(10, L.x), y = L.side ? L.ym - h / 2 : L.y - h - 8;
      el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; }
  }
  function load() {
    if (loading) return loading;
    loading = import(new URL('itm-engine.js', base)).then((m) => {
      if (!live) return;
      engine = m.createEngine({ canvas, textureUrl: new URL('img/surface-w282.jpg', base).href, coarse: matchMedia('(pointer: coarse)').matches, onFrame: placeLabels,
        forceDpr: +QS.get('dpr') || 0, quality: +QS.get('q') || 0 });
      root.__itm.engine = engine;
      engine.setLiquid(state.liquid); engine.setSurface(state.surface); engine.setExplode(state.explode);
      engine.setChapter(Math.max(0, current), true);
      canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); toStills(); });
      engine.setVisible(near && !document.hidden); if (paused) engine.setPaused(true);
      requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('itm--on')));
    }).catch(() => { hasGL = false; toStills(); });
    return loading;
  }
  function toLive() {
    live = true; root.classList.add('itm--live'); setVH(); lastW = window.innerWidth;
    pauseBtn.hidden = false; motionBtn.hidden = false; motionBtn.textContent = 'Show stills';
    io = new IntersectionObserver((es) => {           // a line 72% down the screen: the step that crosses it is the chapter
      for (const e of es) if (e.isIntersecting) showStep(+e.target.dataset.step);
    }, { rootMargin: '-72% 0px -28% 0px', threshold: 0 });
    steps.forEach((s) => io.observe(s));
    ioNear = new IntersectionObserver((es) => { near = es[0].isIntersecting; if (near) load(); if (engine) engine.setVisible(near && !document.hidden); }, { rootMargin: '60% 0px 60% 0px' });
    ioNear.observe(stage);
    if (current < 0) showStep(0);
    ro = new ResizeObserver(onResize); ro.observe(stage);
  }
  function toStills() {
    live = false; root.classList.remove('itm--live', 'itm--on');
    if (io) io.disconnect(); if (ioNear) ioNear.disconnect(); if (ro) ro.disconnect();
    if (engine) { engine.dispose(); engine = null; root.__itm.engine = null; } loading = null;
    pauseBtn.hidden = true; motionBtn.hidden = !hasGL; motionBtn.textContent = 'Play the moving version';
    steps.forEach((s) => s.classList.remove('is-current')); current = -1;
  }

  /* controls */
  const press = (sel, on) => $$(sel).forEach((b) => b.setAttribute('aria-pressed', String(on(b))));
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || !root.contains(b)) return;
    if (b.dataset.itmLiquid) { state.liquid = b.dataset.itmLiquid; press('[data-itm-liquid]', (x) => x.dataset.itmLiquid === state.liquid); engine && engine.setLiquid(state.liquid); }
    else if (b.dataset.itmSurface) { state.surface = b.dataset.itmSurface; press('[data-itm-surface]', (x) => x.dataset.itmSurface === state.surface); engine && engine.setSurface(state.surface); }
    else if ('itmExplode' in b.dataset) { state.explode = !state.explode; b.setAttribute('aria-pressed', String(state.explode)); engine && engine.setExplode(state.explode); }
    else if ('itmReplay' in b.dataset) { engine && engine.replay(); }
    else if (b.dataset.itmTurn) { engine && engine.turn(+b.dataset.itmTurn); }
    else if ('itmNext' in b.dataset) { const n = steps[+b.closest('.itm-step').dataset.step + 1]; if (n) { window.scrollTo({ top: n.getBoundingClientRect().top + window.scrollY, behavior: rm.matches ? 'auto' : 'smooth' }); const h = n.querySelector('h3'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } } }
    else if ('itmPause' in b.dataset) { paused = !paused; b.setAttribute('aria-pressed', String(paused)); b.querySelector('.itm-sr').textContent = paused ? 'Play the motion' : 'Pause the motion'; engine && engine.setPaused(paused); }
    else if ('itmMotion' in b.dataset) { const y = current; try { sessionStorage.setItem('itm-motion', live ? 'off' : 'on'); } catch (err) {}
      if (live) { toStills(); steps[Math.max(0, y)].scrollIntoView(); } else { toLive(); } }
  });
  /* a control in a card that is not on screen: bring its chapter to the reader */
  root.addEventListener('focusin', (e) => { if (!live) return; const s = e.target.closest('.itm-step'); if (s && !s.classList.contains('is-current')) window.scrollTo({ top: s.getBoundingClientRect().top + window.scrollY }); });
  document.addEventListener('visibilitychange', () => { if (engine) engine.setVisible(near && !document.hidden); });

  if (wantLive()) toLive(); else { motionBtn.hidden = !hasGL; motionBtn.textContent = 'Play the moving version'; }
  root.__itm.toLive = toLive; root.__itm.toStills = toStills; root.__itm.showStep = showStep;
  root.__itm.load = () => { near = true; return load(); };
}

document.querySelectorAll('[data-itm]').forEach(mount);
