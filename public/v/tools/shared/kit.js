/* Sorbents toolroom · kit (16 Dec 2026). Needs data.js before it.
   What every tool shares: icons, the buyer's list (kept on this device only), the ready-to-send email to Sid,
   the reply day, and the tray that follows the buyer from tool to tool.
   Embed any tool on any page of the site:
     <link rel="stylesheet" href="/v/ds/tokens.css"><link rel="stylesheet" href="/v/ds/components.css">
     <link rel="stylesheet" href="/v/tools/shared/tools.css">
     <section data-sorb-tool="calculator"> ...the no-script fallback from the tool's own page... </section>
     <script src="/v/tools/shared/data.js"></script><script src="/v/tools/shared/kit.js"></script>
     <script src="/v/tools/calculator/calc.js"></script>
   Options ride on the section: data-liquid="oil" data-place="shop" data-mat="W-282" preset a tool for the page it sits on. */
(function (w, d) {
  'use strict';
  var S = w.SORB = w.SORB || {}, D = S.data, KEY = 'sorb-list-v1';
  var me = d.currentScript && d.currentScript.src ? d.currentScript.src : '';
  S.base = me ? me.replace(/shared\/kit\.js.*$/, '') : '/v/tools/';
  S.ds = S.base.replace(/tools\/$/, 'ds/');
  d.documentElement.classList.add('js');

  S.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  S.icon = function (name, cls) { return '<svg class="icon ' + (cls || '') + '" aria-hidden="true" focusable="false"><use href="' + S.ds + 'icons.svg#i-' + name + '"/></svg>'; };
  S.img = function (name, alt, sizes, cls) {
    var b = S.base + 'img/' + name;
    return '<img src="' + b + '-480.webp" srcset="' + b + '-480.webp 480w, ' + b + '-960.webp 960w" sizes="' + (sizes || '(min-width:900px) 22rem, 90vw') + '" width="480" height="480" alt="' + S.esc(alt || '') + '" loading="lazy" decoding="async"' + (cls ? ' class="' + cls + '"' : '') + '>';
  };
  S.imgSmall = function (name, alt) { return '<img src="' + S.base + 'img/' + name + '-480.webp" width="300" height="300" alt="' + S.esc(alt || '') + '" loading="lazy" decoding="async">'; };
  /* a mat's picture: its photograph, or a drawn roll or pad in the mat's own tone where no clean photo is on file */
  S.well = function (p, sizes) {
    if (p.img) return '<div class="pwell">' + (p.small ? S.imgSmall(p.img, p.alt) : S.img(p.img, p.alt, sizes)) + '</div>';
    return '<div class="pwell pwell--drawn" style="--tone:' + p.tone + '">' + S.icon(p.form === 'pad' ? 'pad' : p.form === 'sock' ? 'sock' : 'roll') + '<span class="vh">Drawing: no photograph of this mat is on file yet</span></div>';
  };
  S.fmt = function (n, dp) { var k = Math.pow(10, dp == null ? 1 : dp); return String(Math.round(n * k) / k); };
  S.motionOK = function () { return !(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches); };
  S.say = function (text) { var l = d.getElementById('sorb-live'); if (!l) { l = d.createElement('div'); l.id = 'sorb-live'; l.className = 'vh'; l.setAttribute('aria-live', 'polite'); d.body.appendChild(l); } l.textContent = ''; setTimeout(function () { l.textContent = text; }, 60); };
  S.mount = function (name, fn) {
    function go() { Array.prototype.forEach.call(d.querySelectorAll('[data-sorb-tool="' + name + '"]'), function (el) { if (el._sorb) return; el._sorb = 1; try { fn(el); el.classList.add('is-live'); } catch (e) { if (w.console) console.error(e); } }); }
    if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', go); else go();
  };

  /* ---------- the reply day: the next business day, US Eastern (Facts recjue6rn1BLmgEon) ---------- */
  function holidays(y) {
    function nth(m, wd, n) { var x = new Date(Date.UTC(y, m, 1)), c = 0; while (true) { if (x.getUTCDay() === wd && ++c === n) return x; x.setUTCDate(x.getUTCDate() + 1); } }
    function last(m, wd) { var x = new Date(Date.UTC(y, m + 1, 0)); while (x.getUTCDay() !== wd) x.setUTCDate(x.getUTCDate() - 1); return x; }
    function fix(m, dd) { var x = new Date(Date.UTC(y, m, dd)), g = x.getUTCDay(); if (g === 6) x.setUTCDate(dd - 1); if (g === 0) x.setUTCDate(dd + 1); return x; }
    return [fix(0, 1), nth(0, 1, 3), nth(1, 1, 3), last(4, 1), fix(5, 19), fix(6, 4), nth(8, 1, 1), nth(9, 1, 2), fix(10, 11), nth(10, 4, 4), fix(11, 25)].map(function (x) { return x.toISOString().slice(0, 10); });
  }
  S.replyDay = function (now) {
    try {
      var parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now || new Date()).split('-');
      var x = new Date(Date.UTC(+parts[0], +parts[1] - 1, +parts[2]));
      for (var i = 0; i < 10; i++) { x.setUTCDate(x.getUTCDate() + 1); var g = x.getUTCDay(), iso = x.toISOString().slice(0, 10); if (g !== 0 && g !== 6 && holidays(x.getUTCFullYear()).indexOf(iso) < 0) break; }
      return new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric' }).format(x);
    } catch (e) { return ''; }
  };
  S.replyLine = function () { var day = S.replyDay(); return day ? 'Sid or the team replies by ' + day + '.' : 'Sid or the team replies within one business day.'; };

  /* ---------- the buyer's list: this device only ---------- */
  var mem = [];
  function read() { try { var v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return mem; } }
  function write(v) { mem = v; try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} d.dispatchEvent(new CustomEvent('sorb:list')); }
  S.list = {
    all: read,
    add: function (item) { /* {w, name, size, qty, unit, note} */
      var v = read(), k = item.w + '|' + item.size + '|' + (item.note || '');
      for (var i = 0; i < v.length; i++) if (v[i].k === k) { v[i].qty = item.qty; v[i].unit = item.unit; write(v); return; }
      item.k = k; v.push(item); write(v);
    },
    remove: function (k) { write(read().filter(function (x) { return x.k !== k; })); },
    clear: function () { write([]); },
    lines: function (items) { return (items || read()).map(function (x) { return (x.qty ? x.qty + ' × ' : '') + x.name + ' (' + x.w + ')' + (x.size ? ', ' + x.size : '') + (x.note ? ' · ' + x.note : ''); }); }
  };

  /* ---------- the ready-to-send email: the buyer opens it themselves; nothing typed here leaves the page any other way ---------- */
  S.mailto = function (o) {
    var b = [o.intro || 'Quote request for Sid', ''];
    if (o.spill) b.push('What spills, and where: ' + o.spill, '');
    if (o.current) b.push('Product or part number I use now: ' + o.current, '');
    if (o.lines && o.lines.length) { b.push(o.listTitle || 'My list:'); o.lines.forEach(function (l) { b.push('- ' + l); }); b.push(''); }
    if (o.extra) b.push(o.extra, '');
    b.push('Your name:', 'Company (or "Myself"):', 'Phone (optional):', 'Ship to country (for freight):', 'Zip or postal code (for freight):');
    if (o.attach) b.push('', o.attach);
    var body = b.join('\n'); if (body.length > 1700) body = body.slice(0, 1700) + '\n…';
    return 'mailto:' + D.contact.email + '?subject=' + encodeURIComponent(o.subject || 'Quote request') + '&body=' + encodeURIComponent(body);
  };

  /* ---------- the tray: the list follows the buyer; one tap sends it ---------- */
  function tray() {
    if (d.querySelector('.tray') || d.documentElement.hasAttribute('data-sorb-no-tray')) return;
    var bar = d.createElement('aside'); bar.className = 'tray'; bar.setAttribute('aria-label', 'Your list for Sid'); bar.hidden = true;
    bar.innerHTML = '<button class="tray__open" type="button" aria-haspopup="dialog">' + S.icon('quote') + '<span class="tray__t"><b></b><small>Tap to see it</small></span></button><a class="btn btn--act tray__send" href="#">Send to Sid</a>';
    var dlg = d.createElement('dialog'); dlg.className = 'sheet'; dlg.setAttribute('aria-labelledby', 'sorb-sheet-h');
    dlg.innerHTML = '<div class="sheet__in"><div class="sheet__head"><h2 class="t-h3" id="sorb-sheet-h">Your list for Sid</h2><button class="round sheet__x" type="button" aria-label="Close the list">' + '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' + '</button></div><ul class="sheet__list"></ul><p class="promise">' + S.icon('reply-clock') + '<span class="sheet__day"></span></p><div class="acts sheet__acts"><a class="btn btn--act btn--block sheet__send" href="#">' + S.icon('email') + 'Send to Sid</a><a class="btn btn--line" href="' + D.wazoodle + '" rel="noopener">Buy single rolls on Wazoodle' + S.icon('out') + '</a><a class="btn btn--line" href="tel:' + D.contact.tel + '">' + S.icon('call') + 'Call ' + D.contact.phone + '</a></div><p class="t-small t-2">Your list stays on this device until you send it. <button class="btn btn--quiet sheet__clear" type="button">Empty the list</button></p></div>';
    d.body.appendChild(bar); d.body.appendChild(dlg);
    function paint() {
      var v = read(), n = v.length; bar.hidden = !n; d.documentElement.classList.toggle('has-tray', !!n);
      bar.querySelector('b').textContent = n + (n === 1 ? ' line on your list' : ' lines on your list');
      var href = S.mailto({ subject: 'Quote request: ' + n + (n === 1 ? ' item' : ' items'), lines: S.list.lines(v) });
      bar.querySelector('.tray__send').href = href; dlg.querySelector('.sheet__send').href = href;
      dlg.querySelector('.sheet__day').textContent = S.replyLine();
      dlg.querySelector('.sheet__list').innerHTML = v.map(function (x) {
        var p = D.get(x.w) || { tone: '#777', form: 'roll' };
        return '<li><span class="sheet__sw" style="--tone:' + p.tone + '">' + (p.img ? '<img src="' + S.base + 'img/' + p.img + '-480.webp" alt="" width="56" height="56">' : S.icon(p.form === 'pad' ? 'pad' : 'roll')) + '</span><span class="sheet__what"><b>' + (x.qty ? x.qty + ' × ' : '') + S.esc(x.name) + '</b><small>' + S.esc(x.w + (x.size ? ' · ' + x.size : '') + (x.note ? ' · ' + x.note : '')) + '</small></span><button class="round sheet__rm" type="button" data-k="' + S.esc(x.k) + '" aria-label="Remove ' + S.esc(x.name) + ' from the list"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></li>';
      }).join('') || '<li class="t-2">Nothing on the list yet.</li>';
      if (!n && dlg.open) dlg.close();
    }
    bar.querySelector('.tray__open').addEventListener('click', function () { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); });
    dlg.addEventListener('click', function (e) {
      var t = e.target; if (t === dlg || t.closest('.sheet__x')) dlg.close();
      var rm = t.closest('.sheet__rm'); if (rm) { S.list.remove(rm.getAttribute('data-k')); S.say('Removed from your list.'); }
      if (t.closest('.sheet__clear')) { S.list.clear(); S.say('Your list is empty.'); }
    });
    d.addEventListener('sorb:list', paint); w.addEventListener('storage', paint); paint();
  }
  S.added = function (btn, text) {
    S.say(text || 'Added to your list.');
    if (!btn) return; var old = btn.innerHTML; btn.innerHTML = S.icon('check') + 'On your list'; btn.classList.add('is-done');
    if (S.motionOK() && btn.animate) btn.animate([{ transform: 'scale(.94)' }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.16,1,.3,1)' });
    setTimeout(function () { btn.innerHTML = old; btn.classList.remove('is-done'); }, 2200);
  };
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', tray); else tray();
})(window, document);
