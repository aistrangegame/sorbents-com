/* Sorbents toolroom · see it at real size. Needs shared/data.js and shared/kit.js.
   A procedural roll (tools/toolroom/make-rolls.mjs: a cylinder and six feet rolled out, textured from the mat's own photograph)
   shown in Google's <model-viewer> (Apache-2.0, self-hosted in ./vendor/). On iPhone it opens AR Quick Look with a USDZ that
   model-viewer writes on the device; on Android it opens Scene Viewer or WebXR. The model is in metres and AR scale is fixed,
   so the width on the floor is the roll's stated width. Without WebGL the photograph and the ruler stand in.
   Poster first: the 1 MB viewer loads only when the page is idle, or on the buyer's tap. */
(function (w, d) {
  'use strict';
  var S = w.SORB, D = S.data;
  var EXTRA = { 'W-281': [{ model: 'w281-19', w: 19, l: 80, img: 'w281-roll' }, { model: 'w281-58', w: 58, l: 80, img: 'w281-wide' }] };
  function webgl() { try { var c = d.createElement('canvas'); return !!(w.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { return false; } }
  function ruler(m) { /* the mat from above, to scale, with its true width in inches and centimetres */
    var W = m.w, L = 72, k = 300 / Math.max(L, W), x0 = 40, y0 = 46, rw = L * k, rh = W * k, t = '';
    for (var f = 0; f <= 6; f++) t += '<path d="M' + (x0 + f * 12 * k) + ' ' + (y0 + rh + 8) + 'v10" stroke="currentColor" stroke-width="1.5"/>';
    return '<svg viewBox="0 0 400 ' + (rh + 110) + '" role="img" aria-label="Seen from above: the mat is ' + W + ' inches wide, ' + Math.round(W * 2.54) + ' centimetres, with 6 feet rolled out"><defs><pattern id="rs-face" width="90" height="90" patternUnits="userSpaceOnUse"><image href="' + S.base + 'img/' + m.p.tex + '.webp" width="90" height="90" preserveAspectRatio="xMidYMid slice"/></pattern></defs>' +
      '<rect x="' + x0 + '" y="' + y0 + '" width="' + rw + '" height="' + rh + '" rx="3" fill="' + m.p.tone + '"/><rect x="' + x0 + '" y="' + y0 + '" width="' + rw + '" height="' + rh + '" rx="3" fill="url(#rs-face)"/>' +
      '<path d="M' + (x0 - 14) + ' ' + y0 + 'v' + rh + 'M' + (x0 - 20) + ' ' + y0 + 'h12M' + (x0 - 20) + ' ' + (y0 + rh) + 'h12" stroke="currentColor" stroke-width="2" fill="none"/>' + t +
      '<path d="M' + x0 + ' ' + (y0 + rh + 13) + 'h' + rw + '" stroke="currentColor" stroke-width="1.5"/>' +
      '<text x="' + x0 + '" y="28" font-family="Barlow SC, Arial Narrow, sans-serif" font-weight="600" font-size="24" fill="currentColor">' + W + ' in wide · ' + Math.round(W * 2.54) + ' cm</text>' +
      '<text x="' + x0 + '" y="' + (y0 + rh + 46) + '" font-family="Barlow SC, Arial Narrow, sans-serif" font-weight="600" font-size="20" fill="currentColor">6 ft rolled out · a tick every foot</text></svg>';
  }
  S.mount('real-size', function (el) {
    var mats = []; D.products.forEach(function (p) { if (!p.model) return; (EXTRA[p.w] || [{ model: p.model, w: p.sizes[0].w, l: p.sizes[0].l, img: p.img }]).forEach(function (x) { mats.push({ p: p, model: x.model, w: x.w, l: x.l, img: x.img }); }); });
    var q = new URLSearchParams(location.search), start = 0; mats.forEach(function (m, i) { if (m.p.w === (el.dataset.mat || q.get('mat')) && !start) start = i; });
    var cur = mats[start], mv = null, state = 'poster', gl = webgl();
    el.insertAdjacentHTML('beforeend', '<div class="tool tool--split"><div class="rs"><div class="rs__stage"><div class="rs__poster"></div><div class="rs__dims chips"></div><button type="button" class="btn btn--solid rs__go" data-load>' + S.icon('expand') + 'Turn it in 3D</button></div>' +
      '<fieldset class="step"><legend class="vh">Pick a roll</legend><div class="matrail">' + mats.map(function (m, i) { return '<label><input type="radio" name="mat" value="' + i + '"' + (i === start ? ' checked' : '') + '><div class="pwell">' + S.img(m.img, '', '8rem') + '</div><b>' + m.p.name + '</b><small>' + m.w + ' in × ' + m.l + ' ft</small></label>'; }).join('') + '</div></fieldset></div>' +
      '<section class="ans" aria-label="True size" aria-live="polite"><div data-info></div></section></div>');
    var stage = el.querySelector('.rs__stage'), poster = el.querySelector('.rs__poster'), go = el.querySelector('[data-load]');
    function paint() {
      var m = cur;
      poster.innerHTML = S.img(m.img, m.p.alt, '(min-width:900px) 40rem, 92vw');
      el.querySelector('.rs__dims').innerHTML = '<span class="chip chip--code">' + m.p.w + '</span><span class="chip chip--glass">' + m.w + ' in wide</span>';
      if (mv) { mv.setAttribute('src', S.base + 'real-size/models/' + m.model + '.glb'); mv.setAttribute('alt', '3D model: ' + m.p.name + ' roll, ' + m.w + ' inches wide, with six feet rolled out'); }
      var share = S.base + 'real-size/?mat=' + m.p.w;
      el.querySelector('[data-info]').innerHTML = '<p class="ans__for">' + S.icon('expand') + '<span>True size on your floor</span></p>' +
        '<p class="ans__big"><span class="t-num">' + m.w + '</span><b>in wide</b><span>' + m.p.name + ' · ' + m.w + ' in × ' + m.l + ' ft roll · ' + Math.round(m.w * 2.54) + ' cm wide</span></p>' +
        '<div class="rs__rule" style="background:rgba(255,255,255,.1);box-shadow:none;color:#fff">' + ruler(m) + '</div>' +
        '<ul class="facts"><li>' + S.icon('check') + '<span>' + m.p.why + '</span></li><li>' + S.icon('test') + '<span>The width and the six feet rolled out are true to size. The roll’s thickness is drawn approximately.</span></li>' +
        (gl ? '<li data-arhint>' + S.icon('person') + '<span>On a phone, tap <b>See it on my floor</b> and point the camera at the ground.</span></li>' : '<li>' + S.icon('person') + '<span>This device can’t draw 3D, so the photograph and the ruler stand in. A phone will show it on your floor.</span></li>') + '</ul>' +
        '<div class="acts"><a class="btn btn--act" href="' + S.base + 'planner/?mat=' + m.p.w + '">Lay it out on my floor</a><button type="button" class="btn btn--line" data-share data-url="' + share + '">Send this to my phone</button></div>' +
        '<p class="promise" style="color:#DCEBDF"><button type="button" class="btn btn--quiet" data-add>Keep this roll on my list</button></p>';
    }
    function load(user) {
      if (state !== 'poster' || !gl) return; state = 'loading'; go.disabled = true; go.innerHTML = 'Loading the roll…';
      var done = function () {
        mv = d.createElement('model-viewer');
        var a = { 'camera-controls': '', 'touch-action': 'pan-y', ar: '', 'ar-modes': 'webxr scene-viewer quick-look', 'ar-scale': 'fixed', 'ar-placement': 'floor', 'shadow-intensity': '1', 'shadow-softness': '.8', exposure: '1.05', 'environment-image': 'neutral', 'interaction-prompt': 'none', 'camera-orbit': '38deg 60deg 88%', 'min-camera-orbit': 'auto 15deg auto', 'max-camera-orbit': 'auto 88deg auto', loading: 'eager' };
        Object.keys(a).forEach(function (k) { mv.setAttribute(k, a[k]); });
        if (S.motionOK()) { mv.setAttribute('auto-rotate', ''); mv.setAttribute('rotation-per-second', '14deg'); mv.setAttribute('auto-rotate-delay', '1200'); }
        mv.innerHTML = '<button slot="ar-button" class="btn btn--act rs__go">' + S.icon('expand') + 'See it on my floor</button>';
        mv.addEventListener('load', function () { state = 'live'; poster.hidden = true; go.hidden = true; stage.classList.add('is-3d'); S.say('The 3D roll is ready. Drag to turn it.'); }, { once: false });
        mv.addEventListener('error', function () { if (state !== 'live') { state = 'failed'; go.hidden = true; if (mv.parentNode) mv.parentNode.removeChild(mv); mv = null; poster.hidden = false; } });
        stage.insertBefore(mv, stage.firstChild); paint();
      };
      if (w.customElements && w.customElements.get('model-viewer')) return done();
      var s = d.createElement('script'); s.type = 'module'; s.src = S.base + 'real-size/vendor/model-viewer.min.js';
      s.onload = function () { w.customElements.whenDefined('model-viewer').then(done); };
      s.onerror = function () { state = 'failed'; go.hidden = true; };
      d.head.appendChild(s);
    }
    if (!gl) go.hidden = true;
    go.addEventListener('click', function () { load(true); });
    var conn = navigator.connection || {};
    if (gl && !conn.saveData) (w.requestIdleCallback || function (f) { return setTimeout(f, 900); })(function () { load(false); }, { timeout: 2500 });
    el.addEventListener('change', function (e) { if (e.target.name === 'mat') { cur = mats[+e.target.value]; if (mv) { poster.hidden = false; } paint(); S.say(cur.p.name + ', ' + cur.w + ' inches wide.'); } });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-add')) { S.list.add({ w: cur.p.w, name: cur.p.name, size: cur.w + ' in × ' + cur.l + ' ft roll', qty: 1, unit: 'roll' }); S.added(b); }
      if (b.hasAttribute('data-share')) { var url = new URL(b.getAttribute('data-url'), location.href).href, title = cur.p.name + ' at real size';
        if (navigator.share) navigator.share({ title: title, url: url }).catch(function () {});
        else if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { S.added(b, 'Link copied. Open it on your phone.'); b.innerHTML = 'Link copied'; }, function () { location.href = 'mailto:?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(url); });
        else location.href = 'mailto:?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(url); } });
    paint();
  });
})(window, document);
