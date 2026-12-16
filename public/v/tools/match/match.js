/* Sorbents toolroom · match what you use now. Needs shared/data.js and shared/kit.js.
   The buyer's words are read for the job only (liquid, place, form, size). Nothing is looked up about any other maker,
   and no other maker is named or compared on the page: the closest mats come from our own data, and the part number
   travels to Sid untouched (Facts recHalAMtrv8Az5E1: send the part number or product you use now and we match it). */
(function (w, d) {
  'use strict';
  var S = w.SORB, D = S.data;
  var WORDS = [
    [/oil[- ]?only|petroleum|hydraulic|diesel|fuel|grease|lube|\boil\b/i, { liq: 'oil' }, 'oil'],
    [/haz[- ]?mat|acid|caustic|corrosive|aggressive|unknown/i, { liq: 'haz' }, 'harsh or unknown liquids'],
    [/chemical|solvent/i, { liq: 'chem' }, 'chemicals'],
    [/surgical|surgery|operating|blood|saline|veterinar|clinic|scrub/i, { liq: 'fluid', place: 'clinic' }, 'operating room'],
    [/universal|coolant|water|maintenance|general[- ]purpose/i, { liq: 'any' }, 'a mix of liquids'],
    [/\brail|track|locomotive|ballast/i, { place: 'track' }, 'rail track'],
    [/outdoor|outside|\brain|weather|\byard|\buv\b/i, { place: 'out' }, 'outdoors'],
    [/adhesive|sticky|stick|grip|tack|anti[- ]?slip|non[- ]?slip|walkway|aisle/i, { place: 'walk', trait: 'stick' }, 'stays put'],
    [/barrier|poly[- ]?back|leak[- ]?proof|impermeable/i, { trait: 'barrier' }, 'barrier backing'],
    [/forklift|vehicle|truck|drive[- ]?over|traffic/i, { place: 'veh' }, 'vehicle traffic'],
    [/recycled|\beco\b|green|rag/i, { trait: 'recycled' }, 'recycled content'],
    [/\bpads?\b|\bsheets?\b/i, { form: 'pad' }, 'pads'],
    [/\brolls?\b|\brug\b|\bmats?\b/i, { form: 'roll' }, 'rolls'],
    [/\bsocks?\b|\bbooms?\b|\bsnakes?\b|\btubes?\b/i, { form: 'sock' }, 'socks'],
    [/\bon water|marina|float|pond|sheen/i, { place: 'water', liq: 'oil' }, 'on water']
  ];
  function readText(t) {
    var r = { tags: [], trait: {} };
    WORDS.forEach(function (x) { if (x[0].test(t)) { var o = x[1]; if (o.liq && !r.liq) r.liq = o.liq; if (o.place && !r.place) r.place = o.place; if (o.form && !r.form) r.form = o.form; if (o.trait) r.trait[o.trait] = 1; r.tags.push(x[2]); } });
    var m = t.match(/(\d{1,3}(?:\.\d+)?)\s*(?:"|''|”|in\b|inch(?:es)?\b)?\s*[x×]\s*(\d{1,3}(?:\.\d+)?)\s*('|’|ft\b|feet\b|foot\b)/i);
    if (m) { r.wid = +m[1]; r.len = +m[2]; r.tags.push(m[1] + ' in × ' + m[2] + ' ft'); if (!r.form) r.form = 'roll'; }
    else { m = t.match(/(\d{1,2}(?:\.\d+)?)\s*(?:"|”|in\b|inch(?:es)?\b)?\s*[x×]\s*(\d{1,2}(?:\.\d+)?)\s*(?:"|”|in\b|inch(?:es)?\b)/i); if (m) { r.pad = [+m[1], +m[2]]; r.tags.push(m[1] + ' × ' + m[2] + ' in'); if (!r.form) r.form = 'pad'; } }
    return r;
  }
  function rank(r, liq, place) {
    var L = liq || r.liq, Pl = place || r.place, out = [];
    D.products.forEach(function (p) {
      var c = L ? D.catches(p, L) : 1; if (!c) return;
      var sc = c * 4, why = [];
      if (L) why.push('Takes ' + D.liquids.filter(function (x) { return x.id === L; })[0].short);
      if (Pl) { if (p.places.indexOf(Pl) > -1) { sc += 6; why.push('Made for use ' + D.places.filter(function (x) { return x.id === Pl; })[0].on); } else sc -= 3; }
      if (r.form) { var has = p.form === r.form || (r.form === 'pad' && p.sizes.some(function (s) { return s.pad; })) || (r.form === 'roll' && p.sizes.some(function (s) { return s.w; })); if (has) { sc += 3; } else sc -= 4; }
      if (r.trait.stick && p.w === 'W-280') { sc += 6; why.push('Sticks down and comes off cleanly'); }
      if (r.trait.barrier && (p.w === 'W-282' || p.w === 'W-428')) { sc += 5; why.push('Impermeable non-skid backing'); }
      if (r.trait.recycled && p.w === 'W-278') { sc += 5; why.push('90% recycled'); } /* recDPgHJQIyAb580H */
      if (r.wid) { var s = p.sizes.filter(function (x) { return x.w === r.wid; }); if (s.length) { sc += 3; why.push('We make it ' + r.wid + ' in wide' + (s.some(function (x) { return x.l === r.len; }) ? ', in ' + r.len + ' ft rolls' : '')); } else if (p.sizes.some(function (x) { return x.w; })) why.push('Cut to your ' + r.wid + ' in width'); } /* recSOBcejVHtk1Q2m */
      if (r.pad && p.sizes.some(function (x) { return x.pad && x.pad[0] === r.pad[0] && x.pad[1] === r.pad[1]; })) { sc += 3; why.push('We make ' + r.pad[0] + ' × ' + r.pad[1] + ' in pads'); }
      if (p.ask) sc -= 2; if (p.img) sc += .5;
      out.push({ p: p, sc: sc, why: why });
    });
    out.sort(function (a, b) { return b.sc - a.sc; });
    return out.slice(0, 4);
  }

  S.mount('match', function (el) {
    var q = new URLSearchParams(location.search);
    function chips(name, list) { return '<div class="quick" role="group" aria-label="' + name + '">' + list.map(function (x) { return '<button type="button" class="qbtn ' + (x.cls || '') + '" data-' + name + '="' + x.id + '" aria-pressed="false">' + S.icon(x.icon) + x.label + '</button>'; }).join('') + '</div>'; }
    el.insertAdjacentHTML('beforeend', '<div class="tool"><form class="steps" novalidate>' +
      '<div class="step"><label class="step__h" for="m-now"><span class="step__n">1</span>What do you use now?</label>' +
        '<textarea class="input" id="m-now" rows="3" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="m-now-h" placeholder="A part number, or a few words: oil-only pads 15 x 19, heavy"></textarea>' +
        '<p class="hint" id="m-now-h">Any brand’s part number or a description is fine. It stays on this page until you send it.</p>' +
        '<div class="read" aria-live="polite"></div></div>' +
      '<div class="step"><p class="step__h"><span class="step__n">2</span>What is the job?</p><p class="hint" style="margin-bottom:.6rem">Tap what spills and where. Skip it if your words above already say so.</p>' + chips('liq', D.liquids) + '<div style="height:.6rem"></div>' + chips('place', D.places) + '</div>' +
      '</form>' +
      '<section aria-label="Our closest mats"><h2 class="step__h"><span class="step__n">3</span><span data-head>Our closest mats</span></h2><div class="mcards"></div></section>' +
      '<section class="sendbox" aria-label="Send the match request"><h2 class="t-h3">Send it to Sid for an exact match</h2><p data-promise></p><div class="acts"><a class="btn btn--act" data-send href="#">' + S.icon('email') + 'Send the match request</a><a class="btn btn--line" href="tel:' + D.contact.tel + '">' + S.icon('call') + 'Call ' + D.contact.phone + '</a></div><p class="t-small">He matches it like for like, same job and same size, and sends the spec sheet for our mat. If a lower-cost mat will do the job, he’ll say so.</p></section></div>'); /* recHalAMtrv8Az5E1, recFso5CfxkgqOvNz */
    var ta = el.querySelector('#m-now'), st = { liq: el.dataset.liquid || q.get('liquid') || '', place: el.dataset.place || q.get('place') || '' };
    function paint(announce) {
      var text = ta.value.trim(), r = readText(text), liq = st.liq, place = st.place;
      el.querySelector('.read').innerHTML = r.tags.length ? '<span class="hint">We read:</span>' + r.tags.map(function (t) { return '<span class="chip chip--brand">' + S.esc(t) + '</span>'; }).join('') : '';
      Array.prototype.forEach.call(el.querySelectorAll('.qbtn[data-liq]'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.liq === (liq || r.liq))); });
      Array.prototype.forEach.call(el.querySelectorAll('.qbtn[data-place]'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.place === (place || r.place))); });
      var top = rank(r, liq, place), any = text || liq || place || r.liq;
      el.querySelector('[data-head]').textContent = any ? 'Our closest mats for that job' : 'Start with these, then tell us more';
      el.querySelector('.mcards').innerHTML = top.map(function (o, i) {
        var p = o.p, s = p.sizes[0];
        return '<article class="mcard">' + S.well(p, '6rem') + '<div><span class="mcard__rank">' + (i === 0 && any ? S.icon('check') + 'Closest' : p.w) + '</span><h3>' + p.name + '</h3><p>' + p.why + '</p><ul class="why">' +
          o.why.map(function (y) { return '<li>' + S.icon('check') + '<span>' + S.esc(y) + '</span></li>'; }).join('') +
          (s && !p.ask ? '<li>' + S.icon(p.form === 'pad' ? 'pad' : 'roll') + '<span>' + p.w + ' · ' + D.sizeLabel(s) + (D.capText(s) ? ' · ' + D.capText(s) : '') + '</span></li>' : '<li>' + S.icon('person') + '<span>' + p.w + ' · Sid gives you its sizes</span></li>') +
          '</ul><button type="button" class="qbtn" style="margin-top:.6rem" data-add="' + p.w + '">Keep on my list</button></div></article>';
      }).join('');
      var L = (liq || r.liq) && D.liquids.filter(function (x) { return x.id === (liq || r.liq); })[0], Pl = (place || r.place) && D.places.filter(function (x) { return x.id === (place || r.place); })[0];
      el.querySelector('[data-send]').href = S.mailto({ subject: 'Match request' + (text ? ': ' + text.replace(/\s+/g, ' ').slice(0, 60) : ''), intro: 'Match request for Sid',
        current: text || '(not given)', spill: ((L ? L.label : '') + (Pl ? ' ' + Pl.on : '')).trim(), lines: top.slice(0, 3).map(function (o) { return o.p.name + ' (' + o.p.w + ')'; }), listTitle: 'The closest mats your site showed me:', extra: 'How much I buy (a roll or a few / a pallet / a trailer):' });
      el.querySelector('[data-promise]').textContent = S.replyLine();
      if (announce) S.say('Closest mat: ' + top[0].p.name + '.');
    }
    var tm; ta.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(function () { paint(true); }, 350); });
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.liq) { st.liq = st.liq === b.dataset.liq ? '' : b.dataset.liq; paint(true); }
      if (b.dataset.place) { st.place = st.place === b.dataset.place ? '' : b.dataset.place; paint(true); }
      if (b.dataset.add) { var p = D.get(b.dataset.add); S.list.add({ w: p.w, name: p.name, size: p.sizes[0] && !p.ask ? D.sizeLabel(p.sizes[0]) : '', qty: 0, note: ta.value.trim() ? 'to match: ' + ta.value.trim().replace(/\s+/g, ' ').slice(0, 60) : '' }); S.added(b); }
    });
    el.querySelector('.tool form').addEventListener('submit', function (e) { e.preventDefault(); });
    paint();
  });
})(window, document);
