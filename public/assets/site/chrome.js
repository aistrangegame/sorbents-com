/* Sorbents site chrome · the full menu and the footer folds are <details>, so they open with scripts off.
   This only adds: lock the page behind the open sheet, Escape to close, close on an in-page link,
   open the footer folds into columns on a wide screen, and settle any waiting reveal a fast scroll passed. */
(function () {
  var d = document, root = d.documentElement;

  var m = d.querySelector('details.sc-menu');
  if (m) {
    var s = m.querySelector('summary');
    var sync = function () {
      root.classList.toggle('sc-open', m.open);
      s.setAttribute('aria-expanded', m.open ? 'true' : 'false');
    };
    sync();
    m.addEventListener('toggle', sync);
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && m.open) { m.open = false; s.focus(); }
    });
    m.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a');
      if (!a) return;
      var h = a.getAttribute('href') || '';
      if (h.charAt(0) === '#' || (a.pathname === location.pathname && a.hash)) m.open = false;
    });
  }

  // footer: folded on a phone, open columns from 900 px
  var folds = Array.prototype.slice.call(d.querySelectorAll('details[data-fold]'));
  if (folds.length && window.matchMedia) {
    var wide = window.matchMedia('(min-width:900px)');
    var lay = function () {
      folds.forEach(function (f) {
        f.open = wide.matches;
        var sm = f.querySelector('summary');
        if (wide.matches) sm.setAttribute('tabindex', '-1'); else sm.removeAttribute('tabindex');
      });
    };
    lay();
    wide.addEventListener ? wide.addEventListener('change', lay) : wide.addListener(lay);
  }

  // reveals: anything above the screen's bottom edge is settled, however fast the reader scrolled
  var waiting = function () { return d.querySelectorAll('[data-rise]:not(.is-in),.reveal:not(.is-in)'); };
  var tick = false;
  var sweep = function () {
    tick = false;
    var els = waiting(), h = window.innerHeight;
    for (var i = 0; i < els.length; i++) if (els[i].getBoundingClientRect().top < h) els[i].classList.add('is-in');
  };
  var ask = function () { if (!tick) { tick = true; requestAnimationFrame(sweep); } };
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask, { passive: true });
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', ask); else ask();
})();
