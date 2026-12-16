/* B4 pages (quote, distributors, private label, data room) · shared behaviour, 16 Dec 2026.
   Needs /v/ds/motion.js (window.DS). Everything here is enhancement: with scripts off each page works as links,
   the menu is a <details>, the quote is a mailto, every drawing shows its finished still. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  function $$(s, sc) { return Array.prototype.slice.call((sc || d).querySelectorAll(s)); }
  function ok() { return window.DS ? DS.motionOK() : !matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function onView(el, fn) { if (window.DS) DS.onView(el, fn); else fn(); }

  /* ---------- the reply day: next business day after today, US Eastern, federal holidays skipped ---------- */
  function eastern(now) {
    var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23', weekday: 'short' })
      .formatToParts(now).forEach(function (x) { p[x.type] = x.value; });
    return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour, min: +p.minute, wd: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday) };
  }
  function nth(y, m, wd, n) { var f = new Date(Date.UTC(y, m - 1, 1)).getUTCDay(); return 1 + ((wd - f + 7) % 7) + (n - 1) * 7; }
  function last(y, m, wd) { var l = new Date(Date.UTC(y, m, 0)); return l.getUTCDate() - ((l.getUTCDay() - wd + 7) % 7); }
  function holidays(y) {
    var fixed = [[1, 1], [6, 19], [7, 4], [11, 11], [12, 25]], out = {};
    fixed.forEach(function (f) { var t = new Date(Date.UTC(y, f[0] - 1, f[1])), w = t.getUTCDay(); if (w === 6) t.setUTCDate(t.getUTCDate() - 1); if (w === 0) t.setUTCDate(t.getUTCDate() + 1); out[t.toISOString().slice(0, 10)] = 1; });
    [[1, nth(y, 1, 1, 3)], [2, nth(y, 2, 1, 3)], [5, last(y, 5, 1)], [9, nth(y, 9, 1, 1)], [10, nth(y, 10, 1, 2)], [11, nth(y, 11, 4, 4)]]
      .forEach(function (f) { out[new Date(Date.UTC(y, f[0] - 1, f[1])).toISOString().slice(0, 10)] = 1; });
    // next year's New Year observed on 31 Dec
    var ny = new Date(Date.UTC(y + 1, 0, 1)); if (ny.getUTCDay() === 6) out[y + '-12-31'] = 1;
    return out;
  }
  function replyDay(now) {
    var e = eastern(now || new Date()), t = new Date(Date.UTC(e.y, e.m - 1, e.d));
    for (var i = 0; i < 20; i++) {
      t.setUTCDate(t.getUTCDate() + 1);
      var w = t.getUTCDay(), key = t.toISOString().slice(0, 10);
      if (w > 0 && w < 6 && !holidays(t.getUTCFullYear())[key]) break;
    }
    return t.toLocaleDateString('en-US', { timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric' });
  }
  function outsideHours(now) { var e = eastern(now || new Date()), mins = e.h * 60 + e.min; return e.wd === 0 || e.wd === 6 || mins < 510 || mins >= 1020; }
  var RD = '';
  try { RD = replyDay(); } catch (x) { RD = ''; }
  window.B4 = { replyDay: replyDay, outsideHours: outsideHours, RD: RD };
  if (RD) {
    $$('[data-rd]').forEach(function (el) { el.textContent = (el.dataset.rd === 'by' ? 'by ' : '') + RD; });
    $$('[data-rd-date]').forEach(function (el) { el.textContent = RD; });
  }

  /* ---------- the menu: a details sheet; scripts add escape, outside tap and focus return ---------- */
  $$('[data-menu]').forEach(function (m) {
    var sum = m.querySelector('summary');
    m.addEventListener('toggle', function () {
      root.classList.toggle('menu-open', m.open);
      sum.setAttribute('aria-label', m.open ? 'Close the menu' : 'Menu');
      if (m.open) { var f = m.querySelector('.menu__sheet a'); if (f) setTimeout(function () { f.focus({ preventScroll: true }); }, 30); }
    });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && m.open) { m.open = false; sum.focus(); } });
    d.addEventListener('click', function (e) { if (m.open && !m.contains(e.target)) m.open = false; });
  });

  /* ---------- pieces that draw in once as they come into view (finished still is the default style) ---------- */
  if (ok()) {
    $$('[data-in]').forEach(function (el) { el.classList.add('is-wait'); onView(el, function () { requestAnimationFrame(function () { el.classList.remove('is-wait'); el.classList.add('is-in'); }); }); });
  }

  /* ---------- the scale stage: roll → pallet → trailer steps up as each step is read ---------- */
  $$('[data-scale]').forEach(function (box) {
    var stage = box.querySelector('.scale__stage'), steps = $$('[data-step]', box);
    if (!stage || !steps.length || !('IntersectionObserver' in window) || !ok()) return;
    box.classList.add('is-live');
    var svg = stage.querySelector('svg[data-views]'), views = svg ? svg.dataset.views.split('|').map(function (v) { return v.split(' ').map(Number); }) : [], cur = null, raf = 0;
    function view(to) {
      if (!svg || !to) return;
      if (!cur || !ok()) { cur = to.slice(); svg.setAttribute('viewBox', cur.join(' ')); return; }
      var from = cur.slice(), t0 = null; cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function tick(t) { if (t0 === null) t0 = t; var p = Math.min(1, (t - t0) / 1100), e = 1 - Math.pow(1 - p, 4); cur = from.map(function (f, i) { return f + (to[i] - f) * e; }); svg.setAttribute('viewBox', cur.map(function (x) { return x.toFixed(2); }).join(' ')); if (p < 1) raf = requestAnimationFrame(tick); });
    }
    function set(n) { stage.dataset.at = n; view(views[n - 1]); steps.forEach(function (s) { s.classList.toggle('is-on', +s.dataset.step <= n); s.classList.toggle('is-now', +s.dataset.step === n); }); }
    set(1);
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) set(+e.target.dataset.step); });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
    steps.forEach(function (s) { io.observe(s); });
    window.__b4io = (window.__b4io || []).concat(io);
  });

  /* ---------- data room: filter chips (scripts off: anchors to each product) ---------- */
  $$('[data-filters]').forEach(function (f) {
    var shelf = d.getElementById(f.dataset.filters); if (!shelf) return;
    var count = d.querySelector('[data-shown]');
    function apply() {
      var p = (f.querySelector('input[name=fp]:checked') || {}).value || 'all', k = (f.querySelector('input[name=fk]:checked') || {}).value || 'all', n = 0;
      $$('.shelf__grp', shelf).forEach(function (g) {
        var gm = p === 'all' || g.dataset.prod === p, any = 0;
        $$('.sheet', g).forEach(function (s) { var on = gm && (k === 'all' || s.dataset.kind === k); s.hidden = !on; if (on) { any++; n++; } });
        g.hidden = !any;
      });
      if (count) count.textContent = n === 42 ? 'Showing all 42 documents' : 'Showing ' + n + ' of 42 documents';
      if (window.DS && ok()) $$('.shelf__grp:not([hidden]) .sheet:not([hidden])', shelf).slice(0, 8).forEach(function (s, i) { s.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: i * 40, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }); });
    }
    f.addEventListener('change', apply);
  });

  /* ---------- a sheet slides out of the shelf on tap (hero stacks) ---------- */
  $$('[data-fan]').forEach(function (fan) {
    var cards = $$('.fan__s', fan); var i = cards.length - 1;
    function pull(n) { cards.forEach(function (c, j) { c.classList.toggle('is-out', j === n); }); }
    fan.addEventListener('click', function () { i = (i + 1) % cards.length; pull(i); });
    fan.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); i = (i + 1) % cards.length; pull(i); } });
    pull(i);
  });

  /* ---------- private label: your name on the roll, typed live ---------- */
  $$('[data-label-lab]').forEach(function (lab) {
    var input = lab.querySelector('#brandname'), outs = $$('[data-brand]', lab.ownerDocument), stage = lab.querySelector('.lab__stage');
    var KEY = 'b4-label';
    function state() {
      var base = lab.querySelector('input[name=base]:checked'), fin = lab.querySelector('input[name=finish]:checked');
      return { brand: (input.value || '').trim(), base: base ? base.value : '', baseName: base ? base.dataset.name : '', fig: base ? base.dataset.fig : '', finish: fin ? fin.value : 'roll', finName: fin ? fin.dataset.name : '' };
    }
    function paint() {
      var s = state(), name = s.brand || 'Your name here';
      outs.forEach(function (o) { o.textContent = name; o.classList.toggle('is-blank', !s.brand); });
      $$('[data-base-name]', lab).forEach(function (o) { o.textContent = s.baseName; });
      $$('[data-base-fig]', lab).forEach(function (o) { o.textContent = s.fig; });
      $$('[data-base-code]', lab).forEach(function (o) { o.textContent = s.base; });
      if (stage) stage.dataset.finish = s.finish;
      // fit long names on the label
      $$('.fit', lab).forEach(function (o) { var L = name.length; o.style.setProperty('--fit', L > 22 ? .55 : L > 16 ? .7 : L > 11 ? .85 : 1); });
      try { sessionStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
    }
    try { var saved = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (saved && saved.brand) input.value = saved.brand; } catch (e) {}
    lab.addEventListener('input', paint); lab.addEventListener('change', function () { paint(); if (stage && ok()) stage.animate([{ transform: 'scale(.97)', opacity: .6 }, { transform: 'none', opacity: 1 }], { duration: 360, easing: 'cubic-bezier(.16,1,.3,1)' }); });
    paint();
  });

  /* ---------- private label: the hero roll's label changes once (SupAbsorb Tech → blank → your name here) ---------- */
  $$('[data-relabel]').forEach(function (el) {
    var words = el.querySelector('[data-relabel-text]'); if (!words || !ok()) return;
    var seq = JSON.parse(el.dataset.relabel), finalText = words.textContent;
    words.textContent = seq[0]; el.classList.add('is-first');
    setTimeout(function () {
      words.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' }).finished.then(function () {
        words.textContent = ''; el.classList.add('is-blank');
        setTimeout(function () { words.textContent = finalText; el.classList.remove('is-blank', 'is-first'); words.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' }); }, 700);
      });
    }, 1500);
  });

  /* ---------- private label: the levers change the cross-section ---------- */
  $$('[data-levers]').forEach(function (box) {
    var big = box.querySelector('.xs--big');
    $$('[data-lever]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('[data-lever]', box).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        if (big) { big.dataset.lever = b.dataset.lever; if (ok()) big.animate([{ transform: 'translateY(6px)', opacity: .7 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' }); }
        var cap = box.querySelector('[data-lever-cap]'); if (cap) cap.textContent = b.querySelector('b').textContent + ' ' + b.querySelector('.lev__t').textContent;
      });
    });
  });

  /* ---------- quote links carry their road (from Distributors, Private label) ---------- */
  // handled on /quote/ by quote.js (reads ?road=…&from=…&open=items)
})();
