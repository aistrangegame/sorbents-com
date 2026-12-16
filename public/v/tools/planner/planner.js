/* Sorbents toolroom · floor planner. Needs shared/data.js and shared/kit.js.
   A floor drawn to scale in inches. Mats are strips of a stated roll width (Products table); they snap to a 6 in grid and to
   the walls, turn a quarter, and grow a foot at a time. Rolls are counted as laid length over the roll's stated length.
   Touch first: drag a mat, or use the bar under the floor (every drag has a button twin and a key).
   Keys on a mat: arrows move, R turns, + and - change its length, W changes its width, D copies, Delete removes. */
(function (w, d) {
  'use strict';
  var S = w.SORB, D = S.data, KEY = 'sorb-plan-v1', GRID = 6, PAD = 30;
  var ROLLS = D.products.filter(function (p) { return p.face && p.img && p.form === 'roll' && p.sizes.some(function (s) { return s.w >= 15; }); });
  function widths(p) { var o = []; p.sizes.forEach(function (s) { if (s.w >= 15 && o.indexOf(s.w) < 0) o.push(s.w); }); return o.sort(function (a, b) { return a - b; }); }
  function rollLen(p, wid) { var l = 0; p.sizes.forEach(function (s) { if (s.w === wid && s.l > l) l = s.l; }); return l; }
  /* floors, in feet (long side first); fixtures and starter mats in inches from the top-left corner */
  var FLOORS = {
    bay: { name: 'Shop bay', L: 30, W: 14, things: [{ x: 72, y: 39, len: 204, wid: 78, label: 'Vehicle', kind: 'car' }, { x: 150, y: 18, len: 12, wid: 12, label: 'Lift post' }, { x: 150, y: 138, len: 12, wid: 12, label: 'Lift post' }], mats: [{ w: 'W-282', wid: 36, x: 96, y: 60, len: 156, rot: 0 }] },
    walk: { name: 'Walkway', L: 40, W: 6, things: [], mats: [{ w: 'W-280', wid: 36, x: 0, y: 18, len: 240, rot: 0 }] },
    rail: { name: 'Rail track', L: 40, W: 16, things: [{ x: 0, y: 66, len: 480, wid: 3, label: 'Rail', kind: 'rail' }, { x: 0, y: 123, len: 480, wid: 3, label: 'Rail', kind: 'rail' }], mats: [{ w: 'W-281', wid: 58, x: 0, y: 67, len: 480, rot: 0 }, { w: 'W-281', wid: 19, x: 0, y: 46, len: 480, rot: 0 }, { w: 'W-281', wid: 19, x: 0, y: 127, len: 480, rot: 0 }] },
    clinic: { name: 'Operating room', L: 20, W: 20, things: [{ x: 78, y: 105, len: 84, wid: 30, label: 'Table', kind: 'table' }], mats: [{ w: 'W-401', wid: 31, x: 72, y: 72, len: 96, rot: 0 }, { w: 'W-401', wid: 31, x: 72, y: 137, len: 96, rot: 0 }] },
    own: { name: 'My own floor', L: 20, W: 12, things: [], mats: [] }
  };
  var uid = 1;
  S.mount('planner', function (el) {
    var q = new URLSearchParams(location.search), wantMat = el.dataset.mat || q.get('mat');
    var st = null, sel = null, drawMode = false, curMat = (D.get(wantMat) && ROLLS.indexOf(D.get(wantMat)) > -1) ? wantMat : 'W-282', portrait = false;
    try { st = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (st && st.items) st.items.forEach(function (i) { i.id = uid++; }); else st = null;

    el.insertAdjacentHTML('beforeend', '<div class="pl"><div class="pl__main">' +
      '<fieldset class="step"><legend><span class="step__n">1</span>Pick a floor</legend><div class="quick" role="radiogroup" aria-label="Floor">' + Object.keys(FLOORS).map(function (k) { return '<button type="button" class="qbtn" role="radio" data-floor="' + k + '" aria-checked="false">' + FLOORS[k].name + '</button>'; }).join('') + '</div>' +
        '<div class="row" data-own hidden style="margin-top:.8rem;max-width:26rem"><div class="fld"><label for="pl-l">Length, feet</label><div class="num"><button type="button" data-dim="L" data-by="-1" aria-label="Shorter floor">−</button><input id="pl-l" type="number" inputmode="decimal" min="4" max="200"><button type="button" data-dim="L" data-by="1" aria-label="Longer floor">+</button></div></div><div class="fld"><label for="pl-w">Width, feet</label><div class="num"><button type="button" data-dim="W" data-by="-1" aria-label="Narrower floor">−</button><input id="pl-w" type="number" inputmode="decimal" min="3" max="200"><button type="button" data-dim="W" data-by="1" aria-label="Wider floor">+</button></div></div></div></fieldset>' +
      '<fieldset class="step"><legend><span class="step__n">2</span>Drop mats on it</legend><div class="matrail">' + ROLLS.map(function (p) { return '<label><input type="radio" name="plmat" value="' + p.w + '"' + (p.w === curMat ? ' checked' : '') + '><div class="pwell">' + S.img(p.img, '', '8rem') + '</div><b>' + p.name + '</b><small>' + widths(p).join(', ') + ' in</small></label>'; }).join('') + '</div>' +
        '<div class="acts"><button type="button" class="btn btn--solid" data-addmat>Add a strip</button><button type="button" class="btn btn--line" data-draw aria-pressed="false">Draw a strip</button><button type="button" class="btn btn--quiet" data-addthing>Add something in the way</button></div></fieldset>' +
      '<div class="pl__stage"><svg role="group" aria-label="Your floor, drawn to scale"></svg></div>' +
      '<div class="pl__bar" role="toolbar" aria-label="Change the selected piece"><p class="sel" data-sel aria-live="polite"></p>' +
        tb('turn', 'Turn a quarter', '<path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v5h5"/>') + tb('short', 'Shorter by 1 ft', '<path d="M5 12h14"/>', '1 ft') + tb('long', 'Longer by 1 ft', '<path d="M5 12h14M12 5v14"/>', '1 ft') + tb('width', 'Width: next roll width', '<path d="M12 4v16M8 8l4-4 4 4M8 16l4 4 4-4"/>', 'Width') +
        tb('left', 'Move left', '<path d="M15 6l-6 6 6 6"/>') + tb('up', 'Move up', '<path d="M6 15l6-6 6 6"/>') + tb('down', 'Move down', '<path d="M6 9l6 6 6-6"/>') + tb('right', 'Move right', '<path d="M9 6l6 6-6 6"/>') +
        tb('copy', 'Copy it', '<rect x="8" y="8" width="11" height="11" rx="2"/><path d="M5 15V6a1 1 0 0 1 1-1h9"/>') + tb('del', 'Remove it', '<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/>') + '</div>' +
      '<details><summary class="btn btn--quiet">Everything on the floor, as a list</summary><ul class="pl__list" data-list></ul></details></div>' +
      '<aside class="pl__side"><section class="ans" aria-label="What the plan needs"><p class="ans__for">' + S.icon('roll') + '<span>What this plan needs</span></p><p class="ans__big"><span class="t-num" data-rolls>0</span><b data-rollword>rolls</b><span data-sqft></span></p><ul class="bill" data-bill></ul><div class="road" data-road></div>' +
      '<div class="acts"><button type="button" class="btn btn--act" data-send>' + S.icon('email') + 'Send the plan to Sid</button><button type="button" class="btn btn--line" data-save>' + S.icon('down') + 'Save the plan as a picture</button></div><p class="promise" style="color:#DCEBDF">' + S.icon('reply-clock') + '<span>' + S.replyLine() + ' <button type="button" class="btn btn--quiet" data-keep>Keep these rolls on my list</button></span></p><p class="t-small" data-msg style="color:#DCEBDF" role="status"></p></section></aside></div>');
    function tb(act, label, path, text) { return '<button type="button" class="tb" data-act="' + act + '" aria-label="' + label + '" title="' + label + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + path + '</svg>' + (text ? '<span aria-hidden="true">' + text + '</span>' : '') + '</button>'; }
    var svg = el.querySelector('svg'), stage = el.querySelector('.pl__stage');

    function loadFloor(k) {
      var f = FLOORS[k]; portrait = el.clientWidth < 640 && f.L > f.W * 1.4;
      st = { floor: k, L: portrait ? f.W : f.L, W: portrait ? f.L : f.W, items: [] };
      function put(o, type) { var it = { id: uid++, type: type, w: o.w, wid: o.wid, len: o.len, x: o.x, y: o.y, rot: o.rot || 0, label: o.label, kind: o.kind };
        if (portrait) { var x = it.x; it.x = it.y; it.y = x; it.rot = it.rot ? 0 : 1; } st.items.push(it); }
      f.things.forEach(function (o) { put(o, 'thing'); }); f.mats.forEach(function (o) { put(o, 'mat'); });
      sel = null; paint(); S.say(f.name + ': ' + st.L + ' by ' + st.W + ' feet.');
    }
    function box(it) { return it.rot ? { w: it.wid, h: it.len } : { w: it.len, h: it.wid }; }
    function clamp(it) { var b = box(it), Lin = st.L * 12, Win = st.W * 12; it.x = Math.max(0, Math.min(Lin - b.w, it.x)); it.y = Math.max(0, Math.min(Win - b.h, it.y)); if (b.w > Lin) it.x = 0; if (b.h > Win) it.y = 0; }
    function snap(v) { return Math.round(v / GRID) * GRID; }
    function snapItem(it) { var b = box(it), Lin = st.L * 12, Win = st.W * 12; it.x = snap(it.x); it.y = snap(it.y); if (Math.abs(it.x + b.w - Lin) < GRID) it.x = Lin - b.w; if (Math.abs(it.y + b.h - Win) < GRID) it.y = Win - b.h; clamp(it); }
    function label(it) { if (it.type === 'thing') return (it.label || 'Something in the way') + ', ' + ft(it.len) + ' × ' + ft(it.wid); var p = D.get(it.w); return p.name + ', ' + it.wid + ' in × ' + ft(it.len); }
    function ft(inch) { var f = Math.floor(inch / 12), i = Math.round(inch - f * 12); return (f ? f + ' ft' : '') + (i ? (f ? ' ' : '') + i + ' in' : '') || '0 ft'; }
    function totals() {
      var g = {}, order = [];
      st.items.forEach(function (it) { if (it.type !== 'mat') return; var k = it.w + '|' + it.wid; if (!g[k]) { g[k] = { p: D.get(it.w), wid: it.wid, len: 0 }; order.push(k); } g[k].len += it.len; });
      return order.map(function (k) { var x = g[k]; x.roll = rollLen(x.p, x.wid); x.rolls = Math.ceil(x.len / (x.roll * 12) - 1e-9); x.sqft = x.len * x.wid / 144; return x; });
    }
    function svgMarkup(forExport, imgs) {
      var Lin = st.L * 12, Win = st.W * 12, sc = Math.max(Lin, Win) / 420, fs = 9 * sc, o = '';
      o += '<defs>' + ROLLS.map(function (p) { return '<pattern id="f-' + p.w + '" width="36" height="36" patternUnits="userSpaceOnUse"><image href="' + (imgs ? imgs[p.w] : S.base + 'img/' + p.tex + '.webp') + '" width="36" height="36" preserveAspectRatio="xMidYMid slice"/></pattern>'; }).join('') +
        '<pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0H0V12" fill="none" stroke="#000" stroke-opacity=".07" stroke-width="' + .5 * sc + '"/></pattern></defs>';
      o += '<rect x="0" y="0" width="' + Lin + '" height="' + Win + '" fill="#E8E1D3"/><rect x="0" y="0" width="' + Lin + '" height="' + Win + '" fill="url(#grid)"/><rect x="0" y="0" width="' + Lin + '" height="' + Win + '" fill="none" stroke="#1F1C18" stroke-width="' + 2.2 * sc + '"/>';
      o += '<text x="' + Lin / 2 + '" y="' + (-8 * sc) + '" text-anchor="middle" font-size="' + fs * 1.25 + '" font-weight="600" fill="#1F1C18" font-family="Barlow SC, Arial Narrow, Arial, sans-serif">' + st.L + ' ft</text>';
      o += '<text transform="translate(' + (-8 * sc) + ' ' + Win / 2 + ') rotate(-90)" text-anchor="middle" font-size="' + fs * 1.25 + '" font-weight="600" fill="#1F1C18" font-family="Barlow SC, Arial Narrow, Arial, sans-serif">' + st.W + ' ft</text>';
      /* a 44 px touch target round every piece, however small it draws at this scale (rect.hit, transparent) */
      var hitU = 0;
      if (!forExport && svg && svg.getBoundingClientRect) { var R = svg.getBoundingClientRect(), vbw = Lin + PAD * 2 * sc, vbh = Win + PAD * 2 * sc, k = Math.min(R.width / vbw, R.height / vbh); if (k > 0) hitU = 44 / k; }
      var things = st.items.filter(function (i) { return i.type === 'thing'; }), mats = st.items.filter(function (i) { return i.type === 'mat'; });
      things.concat(mats).forEach(function (it) {
        var b = box(it), isSel = sel === it.id && !forExport, p = it.type === 'mat' ? D.get(it.w) : null;
        o += '<g class="mat' + (isSel ? ' is-sel' : '') + '" data-id="' + it.id + '" transform="translate(' + it.x + ' ' + it.y + ')"' + (forExport ? '' : ' tabindex="0" role="button" aria-pressed="' + isSel + '" aria-label="' + S.esc(label(it)) + '"') + '>';
        if (hitU && (b.w < hitU || b.h < hitU)) { var hw = Math.max(b.w, hitU), hh = Math.max(b.h, hitU); o += '<rect class="hit" x="' + (b.w - hw) / 2 + '" y="' + (b.h - hh) / 2 + '" width="' + hw + '" height="' + hh + '"/>'; }
        if (p) o += '<rect width="' + b.w + '" height="' + b.h + '" rx="' + 1.5 * sc + '" fill="' + p.tone + '"/><rect width="' + b.w + '" height="' + b.h + '" rx="' + 1.5 * sc + '" fill="url(#f-' + p.w + ')"/>';
        else o += '<rect width="' + b.w + '" height="' + b.h + '" rx="' + (it.kind === 'car' ? 14 : 2) * Math.min(sc, 1.4) + '" fill="' + (it.kind === 'rail' ? '#5b5750' : '#B8AD98') + '" fill-opacity="' + (it.kind === 'car' ? .3 : 1) + '" stroke="#57514A" stroke-width="' + 1.2 * sc + '"' + (it.kind === 'car' ? ' stroke-dasharray="' + 5 * sc + ' ' + 4 * sc + '"' : '') + '/>';
        o += '<rect class="edge" width="' + b.w + '" height="' + b.h + '" rx="' + 1.5 * sc + '" fill="none" stroke="' + (p ? 'rgba(255,255,255,.75)' : 'none') + '" stroke-width="' + 1 * sc + '"/>';
        var t = p ? it.wid + ' in × ' + ft(it.len) : (it.label || ''), tw = t.length * fs * .5;
        if (it.kind !== 'rail' && Math.max(b.w, b.h) > tw + 6 * sc && Math.min(b.w, b.h) > fs * 1.5) {
          var vert = b.h > b.w;
          o += '<g transform="translate(' + b.w / 2 + ' ' + b.h / 2 + ')' + (vert ? ' rotate(-90)' : '') + '"><rect x="' + (-tw / 2 - 3 * sc) + '" y="' + (-fs * .8) + '" width="' + (tw + 6 * sc) + '" height="' + fs * 1.6 + '" rx="' + fs * .5 + '" fill="' + (p ? 'rgba(14,26,19,.82)' : 'rgba(255,255,255,.7)') + '"/><text text-anchor="middle" dominant-baseline="central" font-size="' + fs + '" font-weight="600" fill="' + (p ? '#fff' : '#1F1C18') + '" font-family="Barlow SC, Arial Narrow, Arial, sans-serif">' + S.esc(t) + '</text></g>';
        }
        if (!forExport) o += '<rect class="hit" x="' + Math.min(0, (b.w - 44 * sc) / 2) + '" y="' + Math.min(0, (b.h - 44 * sc) / 2) + '" width="' + Math.max(b.w, 44 * sc) + '" height="' + Math.max(b.h, 44 * sc) + '"/>';
        if (isSel) { var hr = 11 * sc; o += it.rot ? '<circle class="handle" data-h="1" cx="' + b.w / 2 + '" cy="' + b.h + '" r="' + hr + '"/>' : '<circle class="handle" data-h="1" cx="' + b.w + '" cy="' + b.h / 2 + '" r="' + hr + '"/>'; }
        o += '</g>';
      });
      return { inner: o, vb: [-PAD * sc, -PAD * sc, Lin + PAD * 2 * sc, Win + PAD * 2 * sc], sc: sc };
    }
    function paint(keepFocus) {
      var m = svgMarkup(false), f = FLOORS[st.floor] || FLOORS.own;
      svg.setAttribute('viewBox', m.vb.join(' ')); svg.style.setProperty('--sw1', 1 * m.sc); svg.style.setProperty('--sw2', 3 * m.sc); svg.style.setProperty('--dash', 6 * m.sc + ' ' + 4 * m.sc);
      svg.innerHTML = m.inner;
      if (keepFocus && sel) { var g = svg.querySelector('[data-id="' + sel + '"]'); if (g) g.focus({ preventScroll: true }); }
      Array.prototype.forEach.call(el.querySelectorAll('[data-floor]'), function (b) { var on = b.dataset.floor === st.floor; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
      el.querySelector('[data-own]').hidden = st.floor !== 'own'; el.querySelector('#pl-l').value = st.L; el.querySelector('#pl-w').value = st.W;
      var it = cur(); el.querySelector('[data-sel]').textContent = it ? label(it) : 'Tap a mat to move, turn or stretch it.';
      Array.prototype.forEach.call(el.querySelectorAll('.tb'), function (b) { b.disabled = !it || (b.dataset.act === 'width' && it.type === 'thing' && false); });
      var T = totals(), rolls = 0, sq = 0; T.forEach(function (x) { rolls += x.rolls; sq += x.sqft; });
      el.querySelector('[data-rolls]').textContent = rolls; el.querySelector('[data-rollword]').textContent = rolls === 1 ? 'roll' : 'rolls';
      el.querySelector('[data-sqft]').textContent = S.fmt(sq, 0) + ' sq ft of mat on a ' + st.L + ' × ' + st.W + ' ft floor';
      el.querySelector('[data-bill]').innerHTML = T.map(function (x) { return '<li><span class="sw" style="--tone:' + x.p.tone + '"><img src="' + S.base + 'img/' + x.p.tex + '.webp" alt=""></span><span><b>' + x.p.name + ' · ' + x.wid + ' in</b><small>' + ft(x.len) + ' laid · ' + x.wid + ' in × ' + x.roll + ' ft rolls</small></span><strong>' + x.rolls + '<small> ' + (x.rolls === 1 ? 'roll' : 'rolls') + '</small></strong></li>'; }).join('') || '<li style="grid-template-columns:1fr"><span>No mats yet. Add a strip to start.</span></li>';
      el.querySelector('[data-road]').innerHTML = rolls >= 4 ? S.icon('pallet') + '<span><b>4 rolls or more?</b>Ask Sid for the pallet price and freight. Sid confirms pallet counts.</span>' : S.icon('buy') + '<span><b>Buy single rolls on Wazoodle.</b><a href="' + D.wazoodle + '" rel="noopener" style="color:#fff">Our sister store</a>: price and shipping show at checkout.</span>';
      el.querySelector('[data-list]').innerHTML = st.items.map(function (i) { return '<li><span>' + S.esc(label(i)) + ' · ' + ft(i.x) + ' from the left, ' + ft(i.y) + ' from the top</span><button type="button" data-pick="' + i.id + '">Select</button></li>'; }).join('') || '<li>Nothing on the floor yet.</li>';
      try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
    }
    function cur() { for (var i = 0; i < st.items.length; i++) if (st.items[i].id === sel) return st.items[i]; return null; }
    function addMat(o) {
      var p = D.get(curMat), ws = widths(p), wid = ws.indexOf(36) > -1 ? 36 : ws[ws.length - 1], Lin = st.L * 12, Win = st.W * 12, rot = Win > Lin ? 1 : 0;
      var it = { id: uid++, type: 'mat', w: p.w, wid: wid, len: Math.min(120, snap((rot ? Win : Lin) * .6) || 60), x: 0, y: 0, rot: rot };
      if (o) { it.x = o.x; it.y = o.y; it.len = o.len; it.rot = o.rot; } else { var b = box(it), n = st.items.filter(function (i) { return i.type === 'mat'; }).length; it.x = (Lin - b.w) / 2 + (rot ? (n % 4) * 12 : 0); it.y = (Win - b.h) / 2 + (rot ? 0 : (n % 4) * 12); }
      snapItem(it); st.items.push(it); sel = it.id; paint(true); S.say('Added ' + label(it) + '.'); return it;
    }
    function act(a, it) {
      if (!it) return; var step = 12;
      if (a === 'turn') { var b0 = box(it), cx = it.x + b0.w / 2, cy = it.y + b0.h / 2; it.rot = it.rot ? 0 : 1; var b1 = box(it); it.x = cx - b1.w / 2; it.y = cy - b1.h / 2; }
      if (a === 'long') it.len = Math.min(it.type === 'mat' ? rollLen(D.get(it.w), it.wid) * 12 : 600, it.len + step);
      if (a === 'short') it.len = Math.max(12, it.len - step);
      if (a === 'width') { if (it.type === 'mat') { var ws = widths(D.get(it.w)); it.wid = ws[(ws.indexOf(it.wid) + 1) % ws.length]; } else it.wid = it.wid >= 96 ? 12 : it.wid + 12; }
      if (a === 'left') it.x -= GRID; if (a === 'right') it.x += GRID; if (a === 'up') it.y -= GRID; if (a === 'down') it.y += GRID;
      if (a === 'copy') { var c = JSON.parse(JSON.stringify(it)); c.id = uid++; var bb = box(it); if (it.rot) c.x += bb.w; else c.y += bb.h; st.items.push(c); snapItem(c); sel = c.id; paint(true); S.say('Copied. ' + label(c) + '.'); return; }
      if (a === 'del') { st.items = st.items.filter(function (i) { return i !== it; }); sel = null; paint(); S.say('Removed.'); return; }
      snapItem(it); paint(true); if (a === 'turn' || a === 'long' || a === 'short' || a === 'width') S.say(label(it));
    }
    /* pointer: drag a mat, drag its handle, or draw a new strip */
    function pt(e) { var m = svg.getScreenCTM(); if (!m) return { x: 0, y: 0 }; var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; p = p.matrixTransform(m.inverse()); return { x: p.x, y: p.y }; }
    var drag = null;
    svg.addEventListener('pointerdown', function (e) {
      var g = e.target.closest && e.target.closest('[data-id]'), p = pt(e);
      if (g) { var id = +g.getAttribute('data-id'), it = st.items.filter(function (i) { return i.id === id; })[0]; var handle = e.target.getAttribute('data-h');
        if (sel !== id) { sel = id; paint(); }
        drag = { it: it, mode: handle ? 'len' : 'move', dx: p.x - it.x, dy: p.y - it.y, moved: false }; try { svg.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); }
      else if (drawMode) { var s = { x: snap(p.x), y: snap(p.y) }; drag = { mode: 'draw', sx: s.x, sy: s.y, it: null }; try { svg.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); }
      else if (sel) { sel = null; paint(); }
    });
    svg.addEventListener('pointermove', function (e) {
      if (!drag) return; var p = pt(e), it = drag.it;
      if (drag.mode === 'move') { it.x = p.x - drag.dx; it.y = p.y - drag.dy; snapItem(it); drag.moved = true; }
      if (drag.mode === 'len') { var v = it.rot ? p.y - it.y : p.x - it.x; it.len = Math.max(12, Math.min(it.type === 'mat' ? rollLen(D.get(it.w), it.wid) * 12 : 600, Math.round(v / 12) * 12)); clamp(it); drag.moved = true; }
      if (drag.mode === 'draw') { var dx = p.x - drag.sx, dy = p.y - drag.sy, rot = Math.abs(dy) > Math.abs(dx) ? 1 : 0, len = Math.round(Math.abs(rot ? dy : dx) / 12) * 12;
        if (len >= 12) { if (!it) { it = drag.it = addMat({ x: drag.sx, y: drag.sy, len: len, rot: rot }); } it.rot = rot; it.len = len; it.x = rot ? drag.sx : Math.min(drag.sx, drag.sx + dx); it.y = rot ? Math.min(drag.sy, drag.sy + dy) : drag.sy; snapItem(it); } }
      paint();
    });
    function up() { if (drag) { var it = drag.it; drag = null; if (it) { paint(true); } } }
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    svg.addEventListener('focusin', function (e) { var g = e.target.closest && e.target.closest('[data-id]'); if (g && !drag) { var id = +g.getAttribute('data-id'); if (sel !== id) { sel = id; paint(true); } } });
    svg.addEventListener('keydown', function (e) {
      var it = cur(); if (!it) return; var k = e.key, map = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', r: 'turn', R: 'turn', '+': 'long', '=': 'long', '-': 'short', w: 'width', W: 'width', d: 'copy', D: 'copy', Delete: 'del', Backspace: 'del' };
      if (map[k]) { e.preventDefault(); act(map[k], it); } if (k === 'Escape') { sel = null; paint(); }
    });
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.floor) loadFloor(b.dataset.floor);
      if (b.dataset.dim) { st[b.dataset.dim] = Math.max(3, Math.min(200, st[b.dataset.dim] + +b.dataset.by)); st.items.forEach(clamp); paint(); }
      if (b.hasAttribute('data-addmat')) addMat();
      if (b.hasAttribute('data-addthing')) { var t = { id: uid++, type: 'thing', label: 'In the way', len: 48, wid: 36, x: 12, y: 12, rot: 0 }; st.items.push(t); sel = t.id; paint(true); S.say('Added a block. Move it to where the machine or lift stands.'); }
      if (b.hasAttribute('data-draw')) { drawMode = !drawMode; b.setAttribute('aria-pressed', String(drawMode)); stage.classList.toggle('is-draw', drawMode); S.say(drawMode ? 'Drawing is on. Drag across the floor to lay a strip.' : 'Drawing is off.'); }
      if (b.dataset.act) act(b.dataset.act, cur());
      if (b.dataset.pick) { sel = +b.dataset.pick; paint(true); stage.scrollIntoView({ block: 'nearest', behavior: S.motionOK() ? 'smooth' : 'auto' }); }
      if (b.hasAttribute('data-keep')) { var T = totals(); if (!T.length) { msg('Add a mat first.'); return; } T.forEach(function (x) { S.list.add({ w: x.p.w, name: x.p.name, size: x.wid + ' in × ' + x.roll + ' ft roll', qty: x.rolls, unit: 'roll', note: 'floor plan' }); }); S.added(b); }
      if (b.hasAttribute('data-save')) exportPNG().then(function (blob) { download(blob); msg('Saved: sorbents-floor-plan.png'); }, function () { msg('This browser could not make the picture. Send the list instead: it has every strip.'); });
      if (b.hasAttribute('data-send')) send();
    });
    el.addEventListener('keydown', function (e) { /* the floor buttons work as one radio group */
      var b = e.target.closest && e.target.closest('[data-floor]'); if (!b || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
      var all = Array.prototype.slice.call(el.querySelectorAll('[data-floor]')), n = all[(all.indexOf(b) + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length]; e.preventDefault(); n.click(); el.querySelector('[data-floor="' + n.dataset.floor + '"]').focus();
    });
    el.addEventListener('change', function (e) {
      if (e.target.name === 'plmat') curMat = e.target.value;
      if (e.target.id === 'pl-l' || e.target.id === 'pl-w') { var v = Math.max(3, Math.min(200, parseFloat(e.target.value) || 0)); st[e.target.id === 'pl-l' ? 'L' : 'W'] = v; st.items.forEach(clamp); paint(); }
    });
    function msg(t) { el.querySelector('[data-msg]').textContent = t; }
    function planLines() { var T = totals(); return T.map(function (x) { return x.rolls + ' × ' + x.p.name + ' (' + x.p.w + '), ' + x.wid + ' in × ' + x.roll + ' ft roll · ' + ft(x.len) + ' laid'; }); }

    /* ---------- the plan as a picture ---------- */
    function dataURL(url) { return fetch(url).then(function (r) { return r.blob(); }).then(function (b) { return new Promise(function (ok, no) { var f = new FileReader(); f.onload = function () { ok(f.result); }; f.onerror = no; f.readAsDataURL(b); }); }); }
    function exportPNG() {
      var used = ROLLS.filter(function (p) { return st.items.some(function (i) { return i.w === p.w; }); });
      return Promise.all(ROLLS.map(function (p) { return used.indexOf(p) > -1 ? dataURL(S.base + 'img/' + p.tex + '.webp').catch(function () { return ''; }) : Promise.resolve(''); })).then(function (urls) {
        var imgs = {}; ROLLS.forEach(function (p, i) { imgs[p.w] = urls[i]; });
        var m = svgMarkup(true, imgs), Wpx = 1600, plotH = Math.round(Wpx * m.vb[3] / m.vb[2]), lines = planLines(), headH = 150, footH = 70 + Math.max(1, lines.length) * 44 + 60;
        var src = '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="' + Wpx + '" height="' + plotH + '" viewBox="' + m.vb.join(' ') + '">' + m.inner.replace(/ href=/g, ' xlink:href=') + '</svg>';
        return new Promise(function (ok, no) {
          var im = new Image(); im.onload = function () {
            var c = d.createElement('canvas'); c.width = Wpx; c.height = headH + plotH + footH; var x = c.getContext('2d'), F = '"Barlow SC","Arial Narrow",Arial,sans-serif';
            x.fillStyle = '#F3EEE4'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#072E16'; x.fillRect(0, 0, Wpx, headH);
            x.fillStyle = '#FFD200'; x.beginPath(); x.moveTo(70, 40); x.bezierCurveTo(95, 72, 104, 86, 104, 100); x.arc(70, 100, 34, 0, Math.PI, false); x.bezierCurveTo(36, 86, 45, 72, 70, 40); x.fill();
            x.fillStyle = '#fff'; x.font = '600 54px ' + F; x.fillText('Floor plan · ' + (FLOORS[st.floor] || FLOORS.own).name + ' · ' + st.L + ' × ' + st.W + ' ft', 130, 78);
            x.fillStyle = '#DCEBDF'; x.font = '400 30px ' + F; x.fillText('Sorbents · SupAbsorb Tech mats · ' + new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }), 130, 122);
            x.drawImage(im, 0, headH, Wpx, plotH);
            var y = headH + plotH + 56; x.fillStyle = '#0D672E'; x.font = '600 40px ' + F; x.fillText('What this plan needs', 60, y); y += 50; x.fillStyle = '#1F1C18'; x.font = '400 32px ' + F;
            (lines.length ? lines : ['No mats on the floor yet.']).forEach(function (l) { x.fillText(l, 60, y); y += 44; });
            x.fillStyle = '#57514A'; x.font = '400 26px ' + F; x.fillText('Drawn to scale. Send it to ' + D.contact.email + ' or call ' + D.contact.phone + '.', 60, y + 14);
            c.toBlob(function (b) { b ? ok(b) : no(); }, 'image/png');
          }; im.onerror = no; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(src);
        });
      });
    }
    function download(blob) { var a = d.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'sorbents-floor-plan.png'; d.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000); }
    function send() {
      var lines = planLines(), f = FLOORS[st.floor] || FLOORS.own, spill = f.name + ', ' + st.L + ' × ' + st.W + ' ft';
      var mail = S.mailto({ subject: 'Quote request with a floor plan: ' + f.name, spill: spill, lines: lines, listTitle: 'What my floor plan needs:', attach: 'My floor plan picture is attached (sorbents-floor-plan.png).' });
      exportPNG().then(function (blob) {
        var file = null; try { file = new File([blob], 'sorbents-floor-plan.png', { type: 'image/png' }); } catch (e) {}
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          return navigator.share({ files: [file], title: 'Floor plan for a quote', text: 'To: ' + D.contact.email + '\nQuote request for Sid\n' + spill + '\n' + lines.join('\n') }).then(function () { msg('Shared. Pick Mail and send it to ' + D.contact.email + '.'); }, function () {});
        }
        download(blob); msg('The picture is saved as sorbents-floor-plan.png. Your email is opening: attach the picture and send.'); location.href = mail;
      }, function () { msg('Your email is opening with the list. The picture could not be made on this browser.'); location.href = mail; });
    }
    if (!st || !FLOORS[st.floor] || q.get('floor') || wantMat) loadFloor(q.get('floor') && FLOORS[q.get('floor')] ? q.get('floor') : (wantMat === 'W-281' ? 'rail' : wantMat === 'W-401' ? 'clinic' : wantMat === 'W-280' ? 'walk' : 'bay')); else paint();
  });
})(window, document);
