/* Sorbents site chrome · the full menu is a <details>, so it opens with scripts off.
   This only adds: lock the page behind the open sheet, Escape to close, close on an in-page link. */
(function () {
  var d = document, root = d.documentElement, m = d.querySelector('details.sc-menu');
  if (!m) return;
  var s = m.querySelector('summary');
  function sync() {
    root.classList.toggle('sc-open', m.open);
    s.setAttribute('aria-expanded', m.open ? 'true' : 'false');
  }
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
})();
