/* Sorbents toolroom · mat calculator ("How much do I need?"). Needs shared/data.js and shared/kit.js.
   The answer is on screen before anything is asked, and it changes as the buyer taps. Counts use only what a spec sheet
   states for a size (data.js); a mat with no stated figure at any size is offered with the volume passed to Sid, never a guess. */
(function (w, d) {
  'use strict';
  var S = w.SORB, D = S.data;
  var UNIT = { cup: 1 / 16, quart: 1 / 4, gal: 1, litre: 1 / D.GAL_L };

  /* cover a floor with strips of one roll width; return units of this size */
  function byArea(s, L, W) {
    if (s.sock) return null;
    if (s.pad) { var pads = Math.ceil((L * W * 144) / (s.pad[0] * s.pad[1])); return { units: s.box ? Math.ceil(pads / s.box) : pads, detail: pads + ' pads' }; }
    var best = null;
    [L >= W ? [L, W] : [W, L]].forEach(function (o) { /* strips run along the long side, the way a roll is laid */
      var lanes = Math.ceil((o[1] * 12) / s.w - 1e-9), run = lanes * o[0], rolls = Math.ceil(run / s.l - 1e-9);
      var over = lanes * s.w / 12 * o[0] - L * W;
      if (!best || rolls < best.rolls || (rolls === best.rolls && lanes < best.lanes)) best = { rolls: rolls, lanes: lanes, len: o[0], run: run, over: over };
    });
    return { units: Math.ceil(best.rolls / (s.per || 1)), detail: best.lanes + (best.lanes === 1 ? ' strip' : ' strips') + ' of ' + S.fmt(best.len) + ' ft', over: best.over, rolls: best.rolls };
  }
  function byVolume(s, gal) { var u = D.unitGal(s); return u ? { units: Math.max(1, Math.ceil(gal / u - 1e-9)) } : null; }

  function plan(p, st) {
    var best = null;
    p.sizes.forEach(function (s, i) {
      var a = st.mode === 'area' ? byArea(s, st.len, st.wid) : null, v = st.mode !== 'area' ? byVolume(s, st.gal) : null, r = a || v;
      if (!r) return;
      r.size = s; r.i = i;
      /* fewest units first; then the least left over; 36 in, the standard stock width, breaks a tie (Facts rectG9CKWB5U4oltY) */
      r.rank = (a && a.rolls ? a.rolls : r.units) * 1000 + (a ? Math.min(999, Math.round(a.over || 0)) : Math.round(D.unitGal(s))) - (s.w === 36 ? .5 : 0) + (s.pad && p.form === 'roll' ? 400 : 0);
      if (!best || r.rank < best.rank) best = r;
    });
    return best;
  }

  S.mount('calculator', function (el) {
    var q = new URLSearchParams(location.search);
    var st = { liq: el.dataset.liquid || q.get('liquid') || 'oil', place: el.dataset.place || q.get('place') || 'shop', mode: q.get('mode') || 'area',
      len: +q.get('len') || 20, wid: +q.get('wid') || 3, amt: +q.get('amt') || 5, unit: q.get('unit') || 'gal', rate: +q.get('rate') || 1, runit: q.get('runit') || 'cup', per: q.get('per') || 'day', weeks: +q.get('weeks') || 2,
      pick: el.dataset.mat || q.get('mat') || '', size: null };
    var pm = st.pick && D.get(st.pick); if (pm && !q.get('liquid') && !el.dataset.liquid) { st.liq = pm.catches[0]; st.place = pm.places[0]; } /* arriving from another tool with a mat in hand */
    function tiles(name, list, cur) { return list.map(function (x) { return '<label class="tile ' + (x.cls || '') + '"><input type="radio" name="' + name + '" value="' + x.id + '"' + (x.id === cur ? ' checked' : '') + '><span class="tile__ic">' + S.icon(x.icon) + '</span><span>' + x.label + '</span></label>'; }).join(''); }
    function num(id, label, val, step, min, unit) { return '<div class="fld"><label for="' + id + '">' + label + '</label><div class="num"><button type="button" data-step="-' + step + '" data-for="' + id + '" aria-label="Less: ' + label + '">−</button><input id="' + id + '" name="' + id + '" type="number" inputmode="decimal" min="' + min + '" step="any" value="' + val + '"' + (unit ? ' aria-describedby="' + id + '-u"' : '') + '><button type="button" data-step="' + step + '" data-for="' + id + '" aria-label="More: ' + label + '">+</button></div>' + (unit ? '<small id="' + id + '-u">' + unit + '</small>' : '') + '</div>'; }
    el.insertAdjacentHTML('beforeend',
      '<div class="tool tool--split"><form class="steps" novalidate>' +
      '<fieldset class="step"><legend><span class="step__n">1</span>What spilled?</legend><div class="tiles">' + tiles('liq', D.liquids, st.liq) + '</div></fieldset>' +
      '<fieldset class="step"><legend><span class="step__n">2</span>Where?</legend><div class="tiles">' + tiles('place', D.places, st.place) + '</div></fieldset>' +
      '<fieldset class="step"><legend><span class="step__n">3</span>How much?</legend>' +
        '<div class="seg" role="radiogroup" aria-label="How you want to size it">' +
          '<label><input type="radio" name="mode" value="area">A floor to cover</label><label><input type="radio" name="mode" value="drip">A drip or leak</label><label><input type="radio" name="mode" value="spill">One spill</label></div>' +
        '<div class="panel" data-mode="area" style="margin-top:.9rem"><div class="row">' + num('len', 'Length', st.len, 1, 1, 'feet') + num('wid', 'Width', st.wid, 1, .5, 'feet') + '</div><p class="sum" data-sum="area"></p></div>' +
        '<div class="panel" data-mode="drip" style="margin-top:.9rem"><div class="row">' + num('rate', 'It loses about', st.rate, 1, .25) +
          '<div class="fld"><label for="runit">of</label><select class="input" id="runit" name="runit"><option value="cup">cups</option><option value="quart">quarts</option><option value="gal">gallons</option><option value="litre">litres</option></select></div>' +
          '<div class="fld"><label for="per">every</label><select class="input" id="per" name="per"><option value="day">day</option><option value="week">week</option></select></div></div>' +
          '<div class="row">' + num('weeks', 'Weeks between change-outs', st.weeks, 1, 1) + '</div><p class="sum" data-sum="drip"></p></div>' +
        '<div class="panel" data-mode="spill" style="margin-top:.9rem"><div class="row">' + num('amt', 'How much liquid', st.amt, 1, .5) +
          '<div class="fld"><label for="unit">in</label><select class="input" id="unit" name="unit"><option value="gal">gallons</option><option value="litre">litres</option><option value="quart">quarts</option></select></div></div>' +
          '<div class="quick" role="group" aria-label="Common containers"><button type="button" class="qbtn" data-amt="5">5 gal pail</button><button type="button" class="qbtn" data-amt="55">55 gal drum</button><button type="button" class="qbtn" data-amt="275">275 gal tote</button></div><p class="sum" data-sum="spill"></p></div>' +
      '</fieldset><button type="button" class="peek" data-peek><span class="vh">Go to the answer: </span><b></b><span></span>' + S.icon('down') + '</button></form>' +
      '<section class="ans" aria-label="Your answer" tabindex="-1"></section></div>');
    var form = el.querySelector('.tool form'), ans = el.querySelector('.ans');
    form.elements.mode.value = st.mode; form.elements.runit.value = st.runit; form.elements.per.value = st.per; form.elements.unit.value = st.unit;

    function read() {
      var f = form.elements;
      st.liq = f.liq.value; st.place = f.place.value; st.mode = f.mode.value;
      ['len', 'wid', 'amt', 'rate', 'weeks'].forEach(function (k) { var v = parseFloat(f[k].value); st[k] = v > 0 ? v : 0; });
      st.unit = f.unit.value; st.runit = f.runit.value; st.per = f.per.value;
      st.gal = st.mode === 'spill' ? st.amt * UNIT[st.unit] : st.rate * UNIT[st.runit] * (st.per === 'day' ? 7 : 1) * st.weeks;
      st.sqft = st.len * st.wid;
    }
    function ask() { /* the buyer's own words for the email */
      var l = D.liquids.filter(function (x) { return x.id === st.liq; })[0], p = D.places.filter(function (x) { return x.id === st.place; })[0];
      var how = st.mode === 'area' ? 'a floor ' + S.fmt(st.len) + ' ft × ' + S.fmt(st.wid) + ' ft (' + S.fmt(st.sqft, 0) + ' sq ft)'
        : st.mode === 'drip' ? 'a leak of about ' + S.fmt(st.rate, 2) + ' ' + st.runit + (st.rate === 1 ? '' : 's') + ' a ' + st.per + ', mats changed every ' + st.weeks + (st.weeks === 1 ? ' week' : ' weeks') + ' (about ' + S.fmt(st.gal) + ' gal between changes)'
        : 'one spill of about ' + S.fmt(st.gal) + ' gal (' + S.fmt(st.gal * D.GAL_L, 0) + ' L)';
      return { l: l, p: p, text: l.label + ' ' + p.on + '; ' + how };
    }
    function paint(focus) {
      read();
      Array.prototype.forEach.call(el.querySelectorAll('[data-mode]'), function (x) { x.hidden = x.getAttribute('data-mode') !== st.mode; });
      el.querySelector('[data-sum="area"]').innerHTML = S.fmt(st.sqft, 0) + ' sq ft <small>' + S.fmt(st.sqft * .0929, 1) + ' m²</small>';
      el.querySelector('[data-sum="drip"]').innerHTML = 'About ' + S.fmt(st.gal) + ' gal <small>between change-outs · ' + S.fmt(st.gal * D.GAL_L, 0) + ' L</small>';
      el.querySelector('[data-sum="spill"]').innerHTML = S.fmt(st.gal) + ' gal <small>' + S.fmt(st.gal * D.GAL_L, 0) + ' L</small>';
      Array.prototype.forEach.call(el.querySelectorAll('.qbtn[data-amt]'), function (b) { b.setAttribute('aria-pressed', String(st.mode === 'spill' && st.unit === 'gal' && +b.dataset.amt === st.amt)); });

      var a = ask(), routed = D.route(st.liq, st.place), ok = (st.mode === 'area' ? st.sqft : st.gal) > 0;
      var rows = routed.map(function (o) { return { p: o.p, near: o.near, r: ok && !o.p.ask ? plan(o.p, st) : null }; });
      rows.sort(function (x, y) { return (y.r ? 1 : 0) - (x.r ? 1 : 0); }); /* a mat we can count comes first; the route's order holds within each group */
      var top = rows[0]; for (var i = 0; i < rows.length; i++) if (rows[i].p.w === st.pick) { top = rows[i]; break; }
      var p = top.p, r = top.r, s = r && r.size, html = '';
      html += '<p class="ans__for ' + (a.l.cls || '') + '">' + S.icon(a.l.icon) + '<span>For ' + a.l.short + ' ' + a.p.on + (top.near ? ': our nearest mat' : '') + '</span></p>';
      html += '<div class="ans__top">' + S.well(p, '10rem') + '<div><div class="chips"><span class="chip chip--code">' + p.w + '</span><span class="chip chip--glass">' + S.icon('made') + p.origin + '</span></div><p class="ans__name" style="margin-top:.5rem">' + p.name + '</p><p class="ans__kind">' + p.kind + '</p></div></div>';
      if (r) {
        html += '<p class="ans__big"><span class="t-num">' + r.units + '</span><b>' + D.unitName(s, r.units) + '</b><span>' + D.sizeLabel(s) + '</span></p><ul class="facts">';
        if (st.mode === 'area') html += '<li>' + S.icon('roll') + '<span>' + (r.detail ? r.detail + (s.pad ? '' : ', ' + s.w + ' in wide') + ', to cover ' + S.fmt(st.sqft, 0) + ' sq ft.' : '') + '</span></li>';
        if (D.capText(s)) html += '<li>' + S.icon('test') + '<span>Its spec sheet gives ' + D.capText(s) + (st.mode !== 'area' ? ', so ' + r.units + ' ' + D.unitName(s, r.units) + ' cover' + (r.units === 1 ? 's' : '') + ' your ' + S.fmt(st.gal) + ' gal.' : '.') + '</span></li>';
        else if (st.mode === 'area') html += '<li>' + S.icon('person') + '<span>Counted by floor area. Tell Sid the liquid and he checks the hold for you.</span></li>';
        html += '<li>' + S.icon('check') + '<span>' + p.why + '</span></li></ul>';
      } else {
        html += '<ul class="facts"><li>' + S.icon('check') + '<span>' + p.why + '</span></li><li>' + S.icon('person') + '<span>' + (p.ask ? 'Sid sizes this one with you: its sheet is being finished.' : 'Its spec sheet gives no per-unit figure to count from, so Sid sizes it for your ' + (st.mode === 'area' ? 'floor' : S.fmt(st.gal) + ' gal') + '.') + '</span></li></ul>';
      }
      var line = { w: p.w, name: p.name, size: s ? D.sizeLabel(s) : '', qty: r ? r.units : 0, unit: s ? D.unitName(s, r ? r.units : 1) : '', note: '' };
      var pallet = r && !s.pad && !s.sock && r.units * (s.per || 1) >= 4;
      var mail = S.mailto({ subject: 'Quote request: ' + (r ? r.units + ' × ' : '') + p.name + ' (' + p.w + ')', spill: a.text, lines: S.list.lines([line]), listTitle: 'What the calculator gave me:', extra: pallet ? 'Please quote this by the pallet, with freight.' : '' });
      html += '<div class="road">' + S.icon(pallet ? 'pallet' : 'buy') + '<span>' + (pallet
        ? (p.pallet ? '<b>' + p.pallet + ' rolls ride on a pallet of this mat.</b>Ask Sid for the pallet price and freight; he confirms pallet counts.' : '<b>4 rolls or more?</b>Ask Sid for the pallet price and freight. Sid confirms pallet counts.') + ' Buying by the truck? About 26 pallets fill a trailer; Sid confirms.' /* Sid's records, verified by the second reader in copy/quote.md, 16 Dec 2026 */
        : '<b>Buy it today on Wazoodle.</b>Our sister store: price and shipping show at checkout.') + '</span></div>';
      html += '<div class="acts">' + (pallet
        ? '<a class="btn btn--act" href="' + mail + '">' + S.icon('email') + 'Send this list to Sid</a><a class="btn btn--line" href="' + D.wazoodle + '" rel="noopener">Buy on Wazoodle' + S.icon('out') + '</a>'
        : '<a class="btn btn--act" href="' + D.wazoodle + '" rel="noopener">Buy on Wazoodle' + S.icon('out') + '</a><a class="btn btn--line" href="' + mail + '">' + S.icon('email') + 'Send this list to Sid</a>') + '</div>';
      html += '<p class="promise" style="color:#DCEBDF">' + S.icon('reply-clock') + '<span>' + S.replyLine() + ' <button type="button" class="btn btn--quiet" data-add>Keep it on my list</button></span></p>';
      var rest = rows.filter(function (x) { return x !== top; }).slice(0, 3);
      if (rest.length) html += '<div class="also"><p class="also__h">Also fits</p>' + rest.map(function (x) {
        var t = x.r ? x.r.units + ' ' + D.unitName(x.r.size, x.r.units) + ' · ' + D.sizeLabel(x.r.size) : 'Sid sizes it with you';
        return '<div class="alt">' + S.well(x.p, '64px') + '<div><b>' + x.p.name + '</b><small>' + x.p.w + ' · ' + t + '</small></div><button type="button" class="qbtn" data-pick="' + x.p.w + '" aria-label="Show ' + x.p.name + ' instead">Show</button></div>';
      }).join('') + '</div>';
      html += '<p class="t-small" style="color:#DCEBDF">Figures are the spec sheets’ own, at the size shown. Need a width you don’t see? We cut to your size.</p>'; /* Facts recSOBcejVHtk1Q2m */
      ans.innerHTML = html; ans._line = line;
      var pk = el.querySelector('[data-peek]'); pk.querySelector('b').textContent = r ? r.units : ''; pk.querySelector('span:not(.vh)').textContent = (r ? D.unitName(s, r.units) + ' of ' : '') + p.name + (r ? '' : ': see the answer');
      ans.classList.remove('is-new'); void ans.offsetWidth; ans.classList.add('is-new');
      S.say('For ' + a.l.short + ' ' + a.p.on + ': ' + (r ? r.units + ' ' + D.unitName(s, r.units) + ' of ' + p.name + ', ' + D.sizeLabel(s) : p.name + '. Sid sizes it with you') + '.');
      try { var u = new URLSearchParams(); u.set('liquid', st.liq); u.set('place', st.place); u.set('mode', st.mode);
        if (st.mode === 'area') { u.set('len', st.len); u.set('wid', st.wid); } else if (st.mode === 'spill') { u.set('amt', st.amt); u.set('unit', st.unit); } else { u.set('rate', st.rate); u.set('runit', st.runit); u.set('per', st.per); u.set('weeks', st.weeks); }
        if (el.hasAttribute('data-url-state')) history.replaceState(null, '', '?' + u.toString()); } catch (e) {}
      if (focus) ans.focus({ preventScroll: true });
    }
    form.addEventListener('input', function (e) { if (e.target.name === 'liq' || e.target.name === 'place') st.pick = ''; paint(); });
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    el.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (t.dataset.step) { var i = form.elements[t.dataset.for], v = Math.max(+i.min || 0, (parseFloat(i.value) || 0) + parseFloat(t.dataset.step)); i.value = S.fmt(v, 2); paint(); }
      if (t.dataset.amt) { form.elements.amt.value = t.dataset.amt; form.elements.unit.value = 'gal'; paint(); }
      if (t.hasAttribute('data-peek')) { ans.scrollIntoView({ behavior: S.motionOK() ? 'smooth' : 'auto', block: 'start' }); ans.focus({ preventScroll: true }); }
      if (t.dataset.pick) { st.pick = t.dataset.pick; paint(true); }
      if (t.hasAttribute('data-add') && ans._line) { S.list.add(ans._line); S.added(t); }
    });
    paint();
  });
})(window, document);
