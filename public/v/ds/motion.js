/* Sorbents design system · motion (16 Dec 2026)
   Plain Web Animations API and CSS. No library.
   Rules this file keeps:
   - transform and opacity only, on HTML-level elements (whole drawings move; SVG parts never carry a transform attribute);
   - play once when a piece comes into view: IntersectionObserver, threshold 0, bottom rootMargin -20%. Never scroll-driven CSS;
   - the finished still is the default style. Reduced motion or no script shows it as is;
   - two tempos: the hand is fast (90-240 ms), the liquid is slow (600-1,500 ms). */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var canAnimate = 'animate' in Element.prototype;
  function motionOK() { return canAnimate && !reduce.matches; }
  root.classList.add('js');
  root.classList.toggle('motion', motionOK());

  var E = { out: 'cubic-bezier(.16,1,.3,1)', inn: 'cubic-bezier(.4,0,1,1)', move: 'cubic-bezier(.4,0,.2,1)', fall: 'cubic-bezier(.55,0,1,.45)', spread: 'cubic-bezier(.05,.7,.1,1)' };
  var observers = []; // kept, so no browser collects a live observer

  function onView(el, fn) {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (es) {
      for (var i = 0; i < es.length; i++) if (es[i].isIntersecting) { io.disconnect(); fn(); break; }
    }, { threshold: 0, rootMargin: '0px 0px -20% 0px' });
    io.observe(el); observers.push(io);
  }
  function $$(scope, sel) { return Array.prototype.slice.call(scope.querySelectorAll(sel)); }

  /* A timeline is a list of [selector, keyframes, {at, dur, ease, each}] built paused at 0,
     so each part holds its first frame until play, and its last frame (the default style) after. */
  function timeline(scope, steps) {
    var anims = [];
    steps.forEach(function (s) {
      $$(scope, s[0]).forEach(function (el, i) {
        var o = s[2] || {};
        var a = el.animate(s[1], { duration: o.dur || 400, delay: (o.at || 0) + (o.each ? o.each(el, i) : 0), easing: o.ease || E.out, fill: 'both' });
        a.pause(); anims.push(a);
      });
    });
    return {
      play: function () {
        anims.forEach(function (a) { a.currentTime = 0; a.play(); });
        return Promise.all(anims.map(function (a) { return a.finished.catch(function () {}); }));
      },
      finish: function () { anims.forEach(function (a) { try { a.finish(); } catch (e) {} }); },
      cancel: function () { anims.forEach(function (a) { a.cancel(); }); }
    };
  }

  /* ---------- the graphics ---------- */
  var DROP = [
    { transform: 'translateY(-460%)', opacity: 0, easing: E.fall },
    { transform: 'translateY(-400%)', opacity: 1, offset: .12, easing: E.fall },
    { transform: 'translateY(0)', opacity: 1, offset: .9 },
    { transform: 'translateY(8%) scale(1.6,.35)', opacity: 0 }
  ];
  var RING = [{ transform: 'scale(.15)', opacity: .8 }, { transform: 'scale(1.5)', opacity: 0 }];

  var GRAPHICS = {
    'take-in': function (el) {
      var t = 1700; // the mat's turn starts after the floor has spread
      return timeline(el, [
        ['.ti--floor [data-p="drop"]', DROP, { dur: 520, ease: 'linear' }],
        ['.ti--floor [data-p="ring"]', RING, { at: 480, dur: 650 }],
        ['.ti--floor [data-p="puddle"]', [{ transform: 'scale(.05)', opacity: 0 }, { opacity: 1, offset: .08 }, { transform: 'scale(1)', opacity: 1 }], { at: 470, dur: 1500, ease: E.spread }],
        ['.ti--floor [data-p="run"]', [{ transform: 'scale(0)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { at: 1100, dur: 1100, ease: E.spread }],
        ['.ti--mat [data-p="drop"]', DROP, { at: t, dur: 520, ease: 'linear' }],
        ['.ti--mat [data-p="ring"]', RING, { at: t + 480, dur: 500 }],
        ['.ti--mat [data-p="bead"]', [
          { transform: 'scale(0)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: .16 }, { transform: 'scale(1.04)', opacity: 1, offset: .38 },
          { transform: 'scale(1.2,.5)', opacity: .85, offset: .74 }, { transform: 'scale(1.25,.2)', opacity: 0 }
        ], { at: t + 470, dur: 1800, ease: E.move }],
        ['.ti--mat [data-p="stain"]', [{ transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { at: t + 800, dur: 1500, ease: E.spread }],
        ['.ti--mat [data-p="wick"]', [{ opacity: 0 }, { opacity: 1 }], { at: t + 1400, dur: 900, ease: E.move }],
        ['.ti--floor .cap', [{ opacity: .35 }, { opacity: 1 }], { at: 900, dur: 500 }],
        ['.ti--mat .cap', [{ opacity: .35 }, { opacity: 1 }], { at: t + 900, dur: 500 }]
      ]);
    },
    'layers': function (el) {
      return timeline(el, [
        ['[data-p="top"]', [{ transform: 'translateY(25.6cqw)' }, { transform: 'translateY(0)' }], { at: 250, dur: 1150 }],
        ['[data-p="base"]', [{ transform: 'translateY(-26.4cqw)' }, { transform: 'translateY(0)' }], { at: 250, dur: 1150 }],
        ['.ly__tag', [{ opacity: 0, transform: 'translateX(-10px)' }, { opacity: 1, transform: 'translateX(0)' }], { at: 950, dur: 420, each: function (e, i) { return i * 130; } }],
        ['[data-p="drop"]', [
          { transform: 'translateY(-1200%)', opacity: 0, easing: E.fall }, { opacity: 1, offset: .1, easing: E.fall },
          { transform: 'translateY(-640%)', opacity: 1, offset: .42, easing: E.move }, { transform: 'translateY(-420%)', opacity: .75, offset: .62, easing: E.move },
          { transform: 'translateY(0) scale(.9)', opacity: .9, offset: .92 }, { transform: 'translateY(0) scale(.3)', opacity: 0 }
        ], { at: 1700, dur: 1700, ease: 'linear' }],
        ['[data-p="core"] .stain', [{ opacity: 0 }, { opacity: 1 }], { at: 3000, dur: 1000, ease: E.spread }],
        ['[data-p="stop"]', [{ opacity: 0, transform: 'scaleX(.3)' }, { opacity: 1, transform: 'scaleX(1)' }], { at: 3600, dur: 520 }]
      ]);
    },
    'fibre': function (el) {
      return timeline(el, [
        ['.fb__drop', [
          { transform: 'translateY(-150%)', opacity: 0, easing: E.fall }, { transform: 'translateY(0)', opacity: 1, offset: .16, easing: E.move },
          { transform: 'scale(1.06,.94)', opacity: 1, offset: .3, easing: E.move }, { transform: 'scale(.12)', opacity: 0 }
        ], { dur: 3000, ease: 'linear' }],
        ['.fb__pool', [{ transform: 'scale(.08)', opacity: 0 }, { opacity: 1, offset: .2 }, { transform: 'scale(1)', opacity: 1 }], { at: 480, dur: 2600, ease: E.spread }],
        ['.fb__wet', [{ opacity: 0 }, { opacity: 1 }], { dur: 1000, ease: E.move, each: function (e) { return 600 + (+e.dataset.ring || 0) * 520; } }],
        ['.fb__blob', [{ transform: 'scale(0)', opacity: 0 }, { transform: 'scale(1)', opacity: .94 }], { dur: 800, ease: E.spread, each: function (e) { return 520 + (+e.dataset.d || 0) * 1700; } }]
      ]);
    },
    'rain': function (el) {
      var step = function (e, i) { return 700 + i * 240; };
      return timeline(el, [
        ['.rn__sun', [{ transform: 'translateY(70%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { dur: 1300 }],
        ['.rn__warm', [{ opacity: 0 }, { opacity: 1 }], { dur: 1800, ease: E.move }],
        ['.rn__bead', [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.2)', opacity: 0 }], { dur: 1200, ease: E.inn, each: step }],
        ['.rn__wisp', [{ transform: 'translateY(0) scale(.6)', opacity: 0 }, { opacity: .85, offset: .3 }, { transform: 'translateY(-170%) scale(1.5)', opacity: 0 }], { dur: 1500, ease: E.move, each: step }],
        ['.rn__ghost', [{ opacity: 0 }, { opacity: 1 }], { dur: 600, each: function (e, i) { return 1300 + i * 240; } }],
        ['.rn__halo', [{ transform: 'scale(1.35)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { at: 3500, dur: 650 }]
      ]);
    }
  };

  var live = new WeakMap();
  function arm(el) {
    if (!motionOK()) return null;
    var make = GRAPHICS[el.dataset.mg]; if (!make) return null;
    var tl = make(el); live.set(el, tl); return tl;
  }
  function play(el) {
    var tl = live.get(el) || arm(el);
    if (!tl) { el.classList.add('is-done'); return Promise.resolve(); }
    el.classList.remove('is-done');
    return tl.play().then(function () { el.classList.add('is-done'); });
  }

  function initGraphics() {
    $$(d, '[data-mg]').forEach(function (el) {
      var tl = arm(el);
      if (!tl) { el.classList.add('is-done'); return; }
      if (el.dataset.play !== 'ask') onView(el, function () { play(el); });
      $$(el, '[data-replay]').forEach(function (b) { b.addEventListener('click', function () { play(el); }); });
      $$(el, '[data-predict]').forEach(function (b) {
        b.addEventListener('click', function () {
          el.dataset.predicted = b.dataset.predict;
          $$(el, '[data-predict]').forEach(function (x) { x.disabled = true; });
          play(el).then(function () { var r = el.querySelector('.result'); if (r) { r.setAttribute('tabindex', '-1'); r.focus({ preventScroll: true }); } });
        });
      });
      // a liquid choice recolours the drawing and plays it again
      $$(el, 'input[data-liq]').forEach(function (r) {
        r.addEventListener('change', function () {
          el.classList.remove('l-oil', 'l-water'); el.classList.add('l-' + r.dataset.liq); play(el);
        });
      });
    });
  }

  /* ---------- figures: the true value is always on screen ----------
     The HTML carries the real number and no script ever rewrites it (a count from zero put "0 %",
     "14 products" and "8 of 13 Berry compliant" on screen mid-scroll). On arrival a figure only
     settles: a light lift and fade from 60% opacity, 320 ms. Reduced motion: nothing moves. */
  function initCounts() {
    $$(d, '[data-count]').forEach(function (el) {
      if (!motionOK()) return;
      if (getComputedStyle(el).display === 'inline') el.style.display = 'inline-block';
      onView(el, function () {
        el.animate([{ opacity: .6, transform: 'translateY(.12em) scale(.97)' }, { opacity: 1, transform: 'none' }],
          { duration: 320, easing: E.out });
      });
    });
  }

  /* ---------- cards fly in (the router's answer) ---------- */
  var flying = [];
  function flyIn(container) {
    flying.forEach(function (a) { try { a.finish(); } catch (e) {} }); flying = [];
    if (!motionOK()) return;
    Array.prototype.forEach.call(container.children, function (c, i) {
      flying.push(c.animate(
        [{ transform: 'translateY(34px) scale(.94)', opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: 460, delay: i * 90, easing: E.out, fill: 'backwards' }));
    });
  }

  /* ---------- icons: inline the sprite so parts can act their gesture ---------- */
  function act(svg) {
    if (!motionOK() || !svg) return;
    svg.classList.remove('is-acting'); void svg.getBoundingClientRect(); svg.classList.add('is-acting');
    clearTimeout(svg._t); svg._t = setTimeout(function () { svg.classList.remove('is-acting'); }, 1300);
  }
  function initIcons() {
    var uses = $$(d, 'svg.icon > use'); if (!uses.length || !window.fetch) return;
    var href = uses[0].getAttribute('href') || ''; var file = href.split('#')[0]; if (!file) return;
    fetch(file).then(function (r) { return r.ok ? r.text() : Promise.reject(); }).then(function (txt) {
      var doc = new DOMParser().parseFromString(txt, 'image/svg+xml');
      uses.forEach(function (u) {
        var id = (u.getAttribute('href') || '').split('#')[1], sym = id && doc.getElementById(id); if (!sym) return;
        var svg = u.parentNode; svg.setAttribute('viewBox', sym.getAttribute('viewBox') || '0 0 24 24');
        svg.innerHTML = sym.innerHTML;
      });
    }).catch(function () {});
    function host(e) { var t = e.target; return t && t.closest ? t.closest('a,button,label,[data-acts]') : null; }
    function fire(e) { var h = host(e); if (h) $$(h, 'svg.icon').forEach(act); }
    d.addEventListener('focusin', fire);
    d.addEventListener('change', fire);
    d.addEventListener('pointerdown', fire, { passive: true });
    if (window.matchMedia('(hover:hover)').matches) d.addEventListener('pointerover', function (e) {
      var h = host(e); if (h && !h.contains(e.relatedTarget)) $$(h, 'svg.icon').forEach(act);
    }, { passive: true });
  }

  /* ---------- touch: a card dips under the finger ---------- */
  function initPress() {
    function set(e, on) { var c = e.target.closest && e.target.closest('.pcard,.pic'); if (c) c.classList.toggle('is-pressed', on); }
    d.addEventListener('pointerdown', function (e) { set(e, true); }, { passive: true });
    ['pointerup', 'pointercancel', 'pointerleave', 'pointerout'].forEach(function (n) { d.addEventListener(n, function (e) { set(e, false); }, { passive: true }); });
  }

  /* ---------- header and thumb bar ----------
     The header is tinted glass over the opening picture and turns solid ground after 8 px, so no text
     ever runs legibly under the logo. Call, Email and Quote stand in the thumb bar from the first frame;
     the bar steps aside only while a block marked [data-bar-hide] (the quote form itself) is on screen. */
  function initBars() {
    var top = d.querySelector('.top'), bar = d.querySelector('.bar'), hide = false, ticking = false;
    function apply() {
      ticking = false; var y = window.scrollY || 0;
      if (top) top.classList.toggle('is-solid', y > 8);
      if (bar) bar.classList.toggle('is-aside', hide);
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(apply); } }, { passive: true });
    apply();
    if (bar && 'IntersectionObserver' in window) {
      var seen = new Set();
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
        hide = seen.size > 0; apply();
      }, { threshold: 0, rootMargin: '0px 0px -30% 0px' });
      $$(d, '[data-bar-hide]').forEach(function (el) { io.observe(el); }); observers.push(io);
    }
  }

  /* ---------- film: poster first, muted, a pause control; never autoplays under reduced motion ---------- */
  function initFilm() {
    $$(d, '[data-film]').forEach(function (box) {
      var v = box.querySelector('video'), b = box.querySelector('[data-film-toggle]'); if (!v) return;
      v.muted = true; v.playsInline = true;
      function paint() {
        if (!b) return; var on = !v.paused;
        b.setAttribute('aria-label', on ? 'Pause the film' : 'Play the film');
        var u = b.querySelector('use'), s = b.querySelector('svg');
        if (u) u.setAttribute('href', u.getAttribute('href').split('#')[0] + (on ? '#i-pause' : '#i-play'));
        else if (s) s.innerHTML = on ? '<path d="M8.500 5.500v13M15.500 5.500v13"/>' : '<path d="M8 5.500v13l10.500-6.500z"/>';
      }
      if (b) b.addEventListener('click', function () { if (v.paused) v.play().catch(function () {}); else v.pause(); });
      v.addEventListener('play', paint); v.addEventListener('pause', paint); paint();
      // plays only while on screen, and never again once the reader has paused it
      var userPaused = false;
      if (b) b.addEventListener('click', function () { userPaused = v.paused; });
      if (motionOK() && 'IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es) {
          es.forEach(function (e) { if (e.isIntersecting) { if (!userPaused) v.play().catch(function () {}); } else v.pause(); });
        }, { threshold: 0, rootMargin: '0px 0px -20% 0px' });
        io.observe(box); observers.push(io);
      }
    });
  }

  /* ---------- Sid's reply day settles when a buyer starts a quote ---------- */
  function initSid() {
    $$(d, '[data-quote]').forEach(function (form) {
      var done = false;
      form.addEventListener('focusin', function () {
        if (done) return; done = true;
        var day = d.querySelector('.sid__day'); if (!day || !motionOK()) return;
        day.animate([{ transform: 'scale(.94)', backgroundColor: 'rgba(255,255,255,.34)' }, { transform: 'none', backgroundColor: 'rgba(255,255,255,.1)' }], { duration: 700, easing: E.out });
        $$(day, 'svg.icon').forEach(act);
      });
    });
  }

  /* ---------- light and dark by hand (the phone decides until then) ---------- */
  function initTheme() {
    try { var saved = localStorage.getItem('ds-theme'); if (saved) root.dataset.theme = saved; } catch (e) {}
    $$(d, '[data-theme-toggle]').forEach(function (b) {
      b.addEventListener('click', function () {
        var dark = root.dataset.theme ? root.dataset.theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
        root.dataset.theme = dark ? 'light' : 'dark';
        try { localStorage.setItem('ds-theme', root.dataset.theme); } catch (e) {}
      });
    });
  }

  function init() { initTheme(); initIcons(); initGraphics(); initCounts(); initPress(); initBars(); initFilm(); initSid(); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
  reduce.addEventListener && reduce.addEventListener('change', function () { root.classList.toggle('motion', motionOK()); });

  window.DS = { flyIn: flyIn, play: play, onView: onView, act: act, motionOK: motionOK };
})();
