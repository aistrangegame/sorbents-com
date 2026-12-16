/* Sorbents toolroom · guess, then pour. Needs shared/data.js and shared/kit.js.
   The buyer predicts, then sees: how many 5-gallon pails one roll takes, at the size its spec sheet states the figure for.
   Only mats with a stated gallons-per-roll figure appear (data.js; each from a Holds row). */
(function (w, d) {
  'use strict';
  var S = w.SORB, D = S.data, PAIL = 5, MAXP = 12;
  var PAILSVG = '<svg viewBox="0 0 40 48" width="40" height="48" aria-hidden="true"><path d="M6 14h28l-3 30H9z" fill="var(--p-ink-2)"/><path d="M4 10h32v5H4z" fill="var(--p-ink)"/><path d="M8 13c2-9 22-9 24 0" fill="none" stroke="var(--p-ink)" stroke-width="2"/><path d="M11 22h18l-.6 6H11.600z" fill="var(--p-spark)"/></svg>';
  S.mount('pour-test', function (el) {
    var mats = []; D.products.forEach(function (p) { if (p.form !== 'roll' || !p.pour) return; var s = p.sizes.filter(function (x) { return x.gal && x.w && !x.per; }).sort(function (a, b) { return b.gal - a.gal; })[0]; if (s) mats.push({ p: p, s: s }); });
    var cur = mats[0], guess = 3, timer = null, done = false;
    el.insertAdjacentHTML('beforeend', '<div class="tool tool--split"><form class="steps" novalidate>' +
      '<fieldset class="step"><legend><span class="step__n">1</span>Pick a roll</legend><div class="matrail">' + mats.map(function (m, i) { return '<label><input type="radio" name="mat" value="' + i + '"' + (i ? '' : ' checked') + '>' + S.well(m.p, '8rem') + '<b>' + m.p.name + '</b><small>' + m.s.w + ' in × ' + m.s.l + ' ft</small></label>'; }).join('') + '</div></fieldset>' +
      '<div class="step"><label class="step__h" for="p-guess"><span class="step__n">2</span><span data-q></span></label><input class="range" id="p-guess" type="range" min="1" max="' + MAXP + '" step="1" value="3"><p class="sum" data-guess></p></div>' +
      '<div class="acts"><button class="btn btn--act" type="submit">' + S.icon('oil') + 'Pour them out</button><button class="btn btn--quiet" type="button" data-skip>Just show me</button></div></form>' +
      '<section class="ans" aria-label="The pour"><div class="pour__stage"><div class="pails" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;min-height:54px"></div><div class="pour__mat" style="position:relative;margin-top:.8rem;height:5.5rem;border-radius:14px;overflow:hidden;box-shadow:0 14px 18px -12px rgba(0,0,0,.6)"><img alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><div data-soak style="position:absolute;inset:0;transform-origin:0 50%;transform:scaleX(0);background:linear-gradient(90deg,rgba(18,12,7,.9),rgba(18,12,7,.82) 92%,rgba(18,12,7,0))"></div></div></div>' +
      '<p class="ans__big pour__count"><span class="t-num" data-gal>0</span><b>gal</b><span data-line></span></p><div data-out></div></section></div>');
    var form = el.querySelector('.tool form'), range = el.querySelector('#p-guess'), soak = el.querySelector('[data-soak]'), pails = el.querySelector('.pails');
    function setup() {
      clearInterval(timer); done = false; var m = cur;
      el.querySelector('[data-q]').textContent = 'How many 5-gallon pails can one roll take?';
      el.querySelector('.pour__mat img').src = S.base + 'img/' + m.p.tex + '.webp';
      pails.innerHTML = Array(MAXP + 1).join('<span class="pail">' + PAILSVG + '</span>');
      soak.style.transition = 'none'; soak.style.transform = 'scaleX(0)';
      el.querySelector('[data-gal]').textContent = '0';
      el.querySelector('[data-line]').textContent = m.p.name + ' · ' + m.s.w + ' in × ' + m.s.l + ' ft roll';
      el.querySelector('[data-out]').innerHTML = '<ul class="facts"><li>' + S.icon('person') + '<span>Make your guess, then pour.</span></li></ul>';
      g();
    }
    function g() { guess = +range.value; var t = guess + (guess === 1 ? ' pail' : ' pails') + ', ' + guess * PAIL + ' gal'; range.setAttribute('aria-valuetext', t); el.querySelector('[data-guess]').innerHTML = guess + (guess === 1 ? ' pail' : ' pails') + ' <small>your guess: ' + guess * PAIL + ' gal</small>'; }
    function finish() {
      var m = cur, cap = m.s.gal, full = Math.floor(cap / PAIL), rest = Math.round((cap - full * PAIL) * 10) / 10, diff = guess * PAIL - cap;
      Array.prototype.forEach.call(pails.children, function (x, i) { x.classList.toggle('is-out', i < Math.ceil(cap / PAIL)); });
      soak.style.transform = 'scaleX(1)'; el.querySelector('[data-gal]').textContent = String(cap); done = true;
      var verdict = Math.abs(diff) < PAIL / 2 ? 'You were right on it.' : diff < 0 ? 'More than you guessed, by about ' + S.fmt(-diff, 0) + ' gal.' : 'Your guess was about ' + S.fmt(diff, 0) + ' gal over. Now you know what one roll does.';
      el.querySelector('[data-out]').innerHTML = '<ul class="facts"><li>' + S.icon('test') + '<span>Its spec sheet gives ' + D.capText(m.s) + ': ' + full + ' full ' + (full === 1 ? 'pail' : 'pails') + (rest ? ' and ' + rest + ' gal more' : '') + '.</span></li><li>' + S.icon('check') + '<span>' + verdict + '</span></li></ul>' +
        '<div class="acts" style="margin-top:1rem"><a class="btn btn--act" href="' + S.base + 'calculator/?mat=' + m.p.w + '&mode=spill">Count the rolls for my spill</a><button type="button" class="btn btn--line" data-add>Keep this roll on my list</button></div>';
      S.say(m.p.name + ', ' + m.s.w + ' inch by ' + m.s.l + ' foot roll: ' + D.capText(m.s) + '. ' + verdict);
    }
    function pour(instant) {
      clearInterval(timer); var m = cur, cap = m.s.gal, steps = Math.ceil(cap / PAIL), i = 0;
      if (instant || !S.motionOK()) { finish(); return; }
      soak.style.transition = 'transform 520ms cubic-bezier(.05,.7,.1,1)';
      timer = setInterval(function () {
        i++; var gal = Math.min(cap, i * PAIL); pails.children[i - 1].classList.add('is-out');
        soak.style.transform = 'scaleX(' + gal / cap + ')'; el.querySelector('[data-gal]').textContent = String(gal);
        if (i >= steps) { clearInterval(timer); setTimeout(finish, 420); }
      }, 520);
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); setupSoft(); pour(false); });
    function setupSoft() { Array.prototype.forEach.call(pails.children, function (x) { x.classList.remove('is-out'); }); soak.style.transition = 'none'; soak.style.transform = 'scaleX(0)'; void soak.offsetWidth; }
    range.addEventListener('input', g);
    form.addEventListener('change', function (e) { if (e.target.name === 'mat') { cur = mats[+e.target.value]; setup(); } });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-skip')) pour(true);
      if (b.hasAttribute('data-add')) { S.list.add({ w: cur.p.w, name: cur.p.name, size: D.sizeLabel(cur.s), qty: 1, unit: 'roll' }); S.added(b); } });
    setup();
  });
})(window, document);
