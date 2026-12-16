/* /quote/ · the instrument. Posts to the Worker's /api/form (src/form.js, ARC Robin), kind "quote".
   Keys: spill, current, amount, items, file, name, company, email, phone, country, zip, road (+ kind, page, t, web, cf-turnstile-response).
   New keys this page adds to the Robin contract: road, items, file; new amount choices: "To resell", "A purchase order".
   Never loses what the buyer typed: every failure ends in a filled mailto. */
(function () {
  'use strict';
  var d = document, f = d.getElementById('qform'); if (!f) return;
  var t0 = Date.now(), sitekey = '', configOK = false, tsWidget = null, sending = false;
  var MAXB = 5 * 1024 * 1024, TYPES = /\.(pdf|docx?|xlsx?|csv|jpe?g|png)$/i;
  function $(id) { return d.getElementById(id); }
  function $$(s, sc) { return Array.prototype.slice.call((sc || d).querySelectorAll(s)); }
  var RD = (window.B4 && B4.RD) || '';

  /* ---------- roads fill "How much?" ---------- */
  var amount = $('amount');
  f.addEventListener('change', function (e) {
    if (e.target.name === 'road') {
      var lab = e.target.closest('.road'); if (lab && lab.dataset.amount) { amount.value = lab.dataset.amount; clearErr('amount'); }
      if (e.target.value === 'Send a purchase order' || e.target.value === 'I buy to resell') $('file').closest('.fld').classList.add('is-hint');
    }
  });

  /* ---------- arriving with a road set (from Distributors, Private label, a router or product card, the data room) ---------- */
  var q = new URLSearchParams(location.search), ROADS = { site: 0, trailer: 1, cut: 2, resell: 3, label: 4, po: 5, unsure: 6 };
  var road = q.get('road'), from = q.get('from'), spill = q.get('spill'), place = q.get('place'), sheet = q.get('sheet');
  if (road && road in ROADS) { var r = $$('input[name=road]')[ROADS[road]]; r.checked = true; amount.value = r.closest('.road').dataset.amount; }
  if (spill) $('spill').value = spill + (place ? ' on ' + place : '');
  if (q.has('sheet')) { $('items').value = 'Spec sheet for: ' + (sheet || ''); if (!amount.value) amount.value = 'Not sure yet'; }
  try {
    var lab = JSON.parse(sessionStorage.getItem('b4-label') || 'null');
    if (road === 'label' && lab && (lab.brand || lab.base)) $('items').value = [lab.brand ? 'Under my label: ' + lab.brand : '', lab.baseName ? 'Base: ' + lab.baseName + (lab.base ? ' (' + lab.base + ')' : '') : '', lab.finName ? 'Finish: ' + lab.finName : ''].filter(Boolean).join('\n');
  } catch (x) {}
  if (from) {
    var p = $('prefill'); p.hidden = false;
    p.textContent = 'Filled in from ' + from + (spill ? ': ' + spill + (place ? ' on ' + place : '') : '') + '. Change anything you like.';
  }
  if (q.get('open') === 'items') setTimeout(function () { $('items').closest('.fld').classList.add('is-hint'); }, 0);

  /* ---------- validation: after the field, and in the summary on send ---------- */
  var REQ = ['spill', 'amount', 'name', 'company', 'email', 'country', 'zip'];
  function msgFor(k) {
    var el = $(k), e = $(k + '-e'), v = (el.value || '').trim();
    if (!v) return e.dataset.msg;
    if (k === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return e.dataset.bad;
    return '';
  }
  function show(k, m) {
    var el = $(k), e = $(k + '-e'); e.textContent = m; el.setAttribute('aria-invalid', m ? 'true' : 'false'); el.closest('.fld').classList.toggle('is-bad', !!m);
  }
  function clearErr(k) { show(k, ''); }
  REQ.forEach(function (k) {
    var el = $(k), touched = false;
    el.addEventListener('blur', function () { touched = true; show(k, msgFor(k)); });
    el.addEventListener('input', function () { if (touched && !msgFor(k)) show(k, ''); });
    el.addEventListener('change', function () { if (touched || k === 'amount') show(k, msgFor(k)); });
  });

  /* ---------- the file ---------- */
  var file = $('file'), got = $('file-got'), fe = $('file-e');
  function fileCheck() {
    var x = file.files && file.files[0]; fe.textContent = ''; file.closest('.fld').classList.remove('is-bad');
    if (!x) { got.hidden = true; return ''; }
    var m = x.size > MAXB ? fe.dataset.big : !TYPES.test(x.name) ? fe.dataset.type : '';
    if (m) { fe.textContent = m; file.closest('.fld').classList.add('is-bad'); file.value = ''; got.hidden = true; return m; }
    got.querySelector('.drop__name').textContent = x.name; got.hidden = false; $('drop').classList.add('is-got');
    return '';
  }
  file.addEventListener('change', fileCheck);
  $('file-rm').addEventListener('click', function () { file.value = ''; got.hidden = true; $('drop').classList.remove('is-got'); $('file-btn').focus(); });
  var drop = $('drop');
  ['dragenter', 'dragover'].forEach(function (n) { drop.addEventListener(n, function (e) { e.preventDefault(); drop.classList.add('is-over'); }); });
  ['dragleave', 'drop'].forEach(function (n) { drop.addEventListener(n, function () { drop.classList.remove('is-over'); }); });
  drop.addEventListener('drop', function (e) { e.preventDefault(); if (e.dataTransfer.files.length) { try { file.files = e.dataTransfer.files; } catch (x) {} fileCheck(); } });

  /* ---------- Turnstile, from the Worker's config ---------- */
  fetch('/api/form/config', { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (c) {
    sitekey = c && c.ok && c.sitekey || ''; configOK = !!sitekey;
    if (!sitekey) return;
    window.onB4Ts = function () { tsWidget = turnstile.render('#ts', { sitekey: sitekey, theme: 'auto' }); };
    var s = d.createElement('script'); s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onB4Ts&render=explicit'; s.async = true; d.head.appendChild(s);
  }).catch(function () { configOK = false; });

  /* ---------- the mailto with the buyer's answers in it (3.8, template 3.9) ---------- */
  function val(k) { return ($(k).value || '').trim(); }
  function mailto() {
    var lines = [
      'Quote request for Sid', '',
      'What spills, and where? (so Sid can match the mat to the spill)', ': ' + val('spill'), '',
      'Product or part number you use now (optional; we match it)', ': ' + val('current'), '',
      'How much? (a roll or a few / a pallet / a trailer / cut to my size / to resell / under my own label / a purchase order / not sure yet)', ': ' + val('amount'), '',
      'Several items? One per line: product or W-number, size, quantity (optional)', ': ' + val('items'), '',
      'Your name: ' + val('name'), 'Company (or "Myself"): ' + val('company'), 'Phone (optional): ' + val('phone'),
      'Ship to country (for freight): ' + val('country'), 'Zip or postal code (for freight): ' + val('zip'), '',
      'A PO, spec sheet, artwork or photo? Attach it to this email.' + (file.files && file.files[0] ? ' (' + file.files[0].name + ')' : '')
    ];
    var subj = 'Quote request from ' + (val('name') || 'a buyer') + (val('company') ? ', ' + val('company') : '');
    return 'mailto:info@supabsorb.com?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(lines.join('\n'));
  }

  /* ---------- failure panels ---------- */
  var fail = $('fail');
  function failWith(kind, handlerMsg) {
    $('fail-mail').href = mailto();
    var h = $('fail-h'), b = $('fail-b'), again = $('fail-again'), l = $('fail-l');
    if (kind === 'down') { h.textContent = "This didn't go through. Your message is safe."; b.textContent = 'Our form is down right now. Tap below to send the same message by email; everything you typed is already in it.'; again.hidden = true; l.hidden = false; }
    else if (kind === 'offline') { h.textContent = 'You seem to be offline.'; b.textContent = 'Your answers are kept on this page. Send again when you\'re back online, or email it.'; again.hidden = false; l.hidden = true; }
    else { h.textContent = handlerMsg || "This didn't go through."; b.textContent = 'Your message is kept. Send again, or email it to Sid.'; again.hidden = false; l.hidden = true; }
    fail.hidden = false; fail.focus({ preventScroll: false });
    fail.scrollIntoView({ block: 'center', behavior: window.B4 && window.DS && DS.motionOK() ? 'smooth' : 'auto' });
  }
  $('fail-again').addEventListener('click', function () { fail.hidden = true; $('send').focus(); f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit', { cancelable: true })); });

  /* ---------- receipt ---------- */
  var PRICE = ['A roll or a few', 'A pallet', 'Cut to my size', 'A purchase order'];
  function receipt() {
    $('r-email').textContent = val('email');
    $('r-clause').textContent = PRICE.indexOf(val('amount')) > -1 ? ', the price and the freight' : ' and the day your price will come';
    $('r-late').hidden = !(window.B4 && B4.outsideHours());
    var rows = [['What spills, and where', val('spill')], ['Part number you use now', val('current')], ['How much', val('amount')], ['Items', val('items')], ['File', file.files && file.files[0] ? file.files[0].name : ''], ['Ship to', [val('country'), val('zip')].filter(Boolean).join(', ')]];
    var dl = $('r-sum'); dl.innerHTML = '';
    rows.forEach(function (r) { if (!r[1]) return; var dt = d.createElement('dt'), dd = d.createElement('dd'); dt.textContent = r[0]; dd.textContent = r[1]; dl.appendChild(dt); dl.appendChild(dd); });
    var rc = $('receipt');
    f.hidden = true; fail.hidden = true; rc.hidden = false;
    $$('#form .roads__sub').forEach(function () {});
    rc.scrollIntoView({ block: 'start' });
    $('receipt-h').focus({ preventScroll: true });
    if (window.DS && DS.motionOK()) {
      rc.classList.add('is-settling'); requestAnimationFrame(function () { requestAnimationFrame(function () { rc.classList.remove('is-settling'); }); });
    }
  }

  /* ---------- send ---------- */
  f.addEventListener('submit', function (e) {
    e.preventDefault(); if (sending) return;
    var bad = [];
    REQ.forEach(function (k) { var m = msgFor(k); show(k, m); if (m) bad.push([k, m]); });
    var fm = fileCheck(); if (fm) bad.push(['file', fm]);
    var sum = $('errsum'), ul = sum.querySelector('ul');
    if (bad.length) {
      ul.innerHTML = ''; bad.forEach(function (b) { var li = d.createElement('li'), a = d.createElement('a'); a.href = '#' + b[0]; a.textContent = b[1]; a.addEventListener('click', function (ev) { ev.preventDefault(); $(b[0]).focus(); }); li.appendChild(a); ul.appendChild(li); });
      sum.hidden = false; sum.focus(); return;
    }
    sum.hidden = true;
    if (!navigator.onLine) { failWith('offline'); return; }
    if (!configOK) { failWith('down'); return; }
    var fd = new FormData(f);
    if (!(file.files && file.files[0])) fd.delete('file');
    fd.append('kind', f.dataset.kind); fd.append('page', location.pathname); fd.append('t', String(t0));
    var btn = $('send'), lbl = btn.querySelector('span'); sending = true; btn.setAttribute('aria-disabled', 'true'); lbl.textContent = 'Sending…'; btn.classList.add('is-sending');
    function done() { sending = false; btn.removeAttribute('aria-disabled'); lbl.textContent = 'Send to Sid'; btn.classList.remove('is-sending'); }
    fetch('/api/form', { method: 'POST', body: fd }).then(function (r) { return r.json().catch(function () { return { ok: false, error: '' , status: r.status }; }).then(function (j) { j.status = r.status; return j; }); })
      .then(function (j) {
        done();
        if (j.ok) { receipt(); return; }
        if (/not switched on/i.test(j.error || '') || j.status === 503 || j.status === 404 || j.status === 401) { failWith('down'); return; }
        if (/robot/i.test(j.error || '')) { $('ts-e').textContent = j.error; if (window.turnstile && tsWidget != null) turnstile.reset(tsWidget); var w = $('ts'); w.setAttribute('tabindex', '-1'); w.focus(); return; }
        if (j.field && $(j.field) && $(j.field + '-e')) { if (j.field === 'file') { fe.textContent = j.error; } else show(j.field, j.error); }
        failWith('refused', j.error);
        if (window.turnstile && tsWidget != null) turnstile.reset(tsWidget);
      })
      .catch(function () { done(); failWith(navigator.onLine ? 'down' : 'offline'); });
  });
})();
