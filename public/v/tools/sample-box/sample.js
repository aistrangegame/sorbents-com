/* Sorbents toolroom · sample box. Needs shared/data.js and shared/kit.js.
   Up to three mats, each shown by its own photograph (the mat's surface, close up). Samples are sold on Wazoodle
   (Facts recE4nlKTIG7n0qE1), so the box hands off there; until sample listings exist the link is the store's front door. */
(function (w, d) {
  'use strict';
  var S = w.SORB, D = S.data, MAX = 3, KEY = 'sorb-samples-v1';
  S.mount('sample-box', function (el) {
    var mats = D.products.filter(function (p) { return p.face || (p.img && p.small); }), chosen = [];
    try { chosen = (JSON.parse(localStorage.getItem(KEY) || '[]') || []).filter(function (x) { return D.get(x); }).slice(0, MAX); } catch (e) {}
    function face(p) { return p.face ? S.img(p.face, p.name + ' surface, close up', '(min-width:900px) 16rem, 45vw') : S.imgSmall(p.img, p.alt); }
    el.insertAdjacentHTML('beforeend', '<div class="tool tool--split"><fieldset class="step"><legend><span class="step__n">1</span>Pick up to three</legend><div class="picks">' +
      mats.map(function (p) { return '<label class="pick" style="--tone:' + p.tone + '"><input type="checkbox" name="s" value="' + p.w + '"><span class="tick">' + S.icon('check') + '</span><span class="face">' + face(p) + '</span><b>' + p.name + '</b><small>' + p.w + ' · takes ' + p.catches.filter(function (c) { return c !== 'haz' || p.catches.length === 1; }).slice(0, 2).map(function (c) { return D.liquids.filter(function (l) { return l.id === c; })[0].short; }).join(', ') + '</small></label>'; }).join('') +
      '</div></fieldset><section class="ans" aria-label="Your sample box"><p class="ans__for">' + S.icon('sample') + '<span data-count></span></p><div class="carton"><div class="carton__box" role="list"></div></div><div data-out></div></section></div>');
    var box = el.querySelector('.carton__box'), out = el.querySelector('[data-out]'), last = null;
    function paint() {
      Array.prototype.forEach.call(el.querySelectorAll('input[name=s]'), function (i) { i.checked = chosen.indexOf(i.value) > -1; i.disabled = !i.checked && chosen.length >= MAX; });
      var n = chosen.length; el.querySelector('[data-count]').textContent = n === 0 ? 'Your box is empty. Pick a mat to drop it in.' : n === MAX ? 'Three in the box. It’s full: swap one out to change it.' : n + ' in the box, room for ' + (MAX - n) + ' more.';
      var html = ''; for (var k = 0; k < MAX; k++) { var p = chosen[k] && D.get(chosen[k]);
        html += p ? '<div class="slot is-full' + (p.w === last ? ' is-new' : '') + '" role="listitem" style="--tone:' + p.tone + '">' + (p.face ? '<img src="' + S.base + 'img/' + p.face + '-480.webp" alt="">' : '<img src="' + S.base + 'img/' + p.img + '-480.webp" alt="">') + '<span>' + p.name + '</span><button type="button" data-rm="' + p.w + '" aria-label="Take ' + p.name + ' out of the box"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'
          : '<div class="slot" role="listitem"><span style="background:none">Room for one</span></div>'; }
      box.innerHTML = html;
      var names = chosen.map(function (x) { var p = D.get(x); return p.name + ' (' + p.w + ')'; });
      out.innerHTML = n ? '<div class="road">' + S.icon('buy') + '<span><b>Samples are sold on Wazoodle.</b>Our sister store. Search each mat by its W-number: ' + chosen.join(', ') + '.</span></div>' +
        '<div class="acts" style="margin-top:1rem"><a class="btn btn--act" href="' + D.wazoodle + '" rel="noopener">Get these on Wazoodle' + S.icon('out') + '</a><a class="btn btn--line" href="' + S.mailto({ subject: 'Sample request: ' + chosen.join(', '), intro: 'Sample request for Sid', lines: names, listTitle: 'The mats I would like to try:', extra: 'What spills, and where:\nShip the samples to (address):' }) + '">' + S.icon('email') + 'Ask Sid for these</a></div>' +
        '<p class="t-small" style="color:#DCEBDF;margin-top:.8rem">Planning a pallet or your own label? Ask Sid, and he can arrange samples for the job.</p>'
        : '<ul class="facts"><li>' + S.icon('check') + '<span>Hold each mat, pour on it, and walk on it before you buy a roll.</span></li></ul>';
      try { localStorage.setItem(KEY, JSON.stringify(chosen)); } catch (e) {}
      last = null;
    }
    el.addEventListener('change', function (e) {
      var i = e.target; if (i.name !== 's') return;
      if (i.checked) { if (chosen.length >= MAX) { i.checked = false; S.say('The box holds three. Take one out first.'); return; } chosen.push(i.value); last = i.value; S.say(D.get(i.value).name + ' is in the box. ' + chosen.length + ' of three.'); }
      else { chosen = chosen.filter(function (x) { return x !== i.value; }); S.say(D.get(i.value).name + ' is out of the box.'); }
      paint();
    });
    el.addEventListener('click', function (e) { var b = e.target.closest('[data-rm]'); if (!b) return; var v = b.getAttribute('data-rm'); chosen = chosen.filter(function (x) { return x !== v; }); S.say(D.get(v).name + ' is out of the box.'); paint(); var c = el.querySelector('input[value="' + v + '"]'); if (c) c.focus(); });
    paint();
  });
})(window, document);
