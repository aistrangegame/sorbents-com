// The feedback layer: anybody walking this staging site can leave a note — typed, spoken, or
// a picture — about the whole page or one spot on it. No login: just a name, remembered on this
// device so it isn't asked twice. Posts to /api/notes, which lands in the ARC Action Center.
//
// This is the reusable pattern (first built for UPAGP and the Dome, now shared): drop this file
// and notes.css on any page, give the <script> a data-page id, and the site's own Worker needs
// only a GET/POST /api/notes route that writes to AS Page Notes. See notes.js's own comments for
// what each piece does; nothing here is Zorb-specific except the default colors in notes.css.
(() => {
  // Staging only: on sorbents.com the layer never appears (the Worker refuses /api/notes there too).
  if (!/(^|\.)workers\.dev$|^localhost$|^127\.0\.0\.1$/.test(location.hostname)) return;
  const me = document.currentScript;
  const PAGE = me.dataset.page || slugOf(location.pathname);
  const NAME_KEY = 'zn_name';

  function slugOf(path) {
    const s = path.replace(/^\/+|\/+$/g, '').replace(/index\.html$/, '');
    return s || 'home';
  }

  const $ = (s, el = document) => el.querySelector(s);
  const h = (tag, attrs = {}, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') e.className = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) e.setAttribute(k, v === true ? '' : v);
    }
    kids.flat().forEach((c) => c != null && e.append(c));
    return e;
  };

  // ---- Where on the page: a path to the tapped element, where in it (fractions), and a
  // page-scroll fallback if the element is ever gone. Lifted from the UPAGP/Dome pattern.
  const pathOf = (el) => {
    const parts = [];
    while (el && el !== document.body && parts.length < 12) {
      if (el.id) { parts.unshift('#' + CSS.escape(el.id)); break; }
      const tag = el.tagName.toLowerCase();
      const sibs = [...el.parentElement.children].filter((c) => c.tagName === el.tagName);
      parts.unshift(sibs.length > 1 ? `${tag}:nth-of-type(${sibs.indexOf(el) + 1})` : tag);
      el = el.parentElement;
    }
    return parts.join('>');
  };
  const spotOf = (el, x, y) => {
    const r = el.getBoundingClientRect();
    const fx = r.width ? ((x - r.left) / r.width).toFixed(3) : 0.5;
    const fy = r.height ? ((y - r.top) / r.height).toFixed(3) : 0.5;
    const docY = ((y + scrollY) / document.documentElement.scrollHeight).toFixed(4);
    return `${pathOf(el)}|${fx}|${fy}|${docY}`;
  };
  const place = (spot) => {
    const [sel, fx, fy, docY] = String(spot || '').split('|');
    let el = null; try { el = sel ? document.querySelector(sel) : null; } catch { el = null; }
    if (el && el.getClientRects().length) {
      const r = el.getBoundingClientRect();
      return { x: r.left + scrollX + r.width * (+fx || 0.5), y: r.top + scrollY + r.height * (+fy || 0.5) };
    }
    return { x: innerWidth - 36, y: (+docY || 0) * document.documentElement.scrollHeight };
  };
  const nearestHeading = (el) => {
    let node = el;
    while (node && node !== document.body) {
      const h2 = node.matches?.('h1,h2,h3') ? node : node.querySelector?.('h1,h2,h3');
      if (h2) return h2.textContent.trim().slice(0, 120);
      node = node.previousElementSibling || node.parentElement;
    }
    return '';
  };

  let notes = [], picking = false, savedName = '';
  try { savedName = localStorage.getItem(NAME_KEY) || ''; } catch {}
  // sorbents.com staging: the code gate knows who this is, so the name is filled in for them.
  if (!savedName) { const m = document.cookie.match(/(?:^|; )sorb_who=([^;]+)/); if (m) savedName = decodeURIComponent(m[1]); }

  const pins = h('div', { class: 'zn-pins', 'aria-hidden': 'true' });
  const btn = h('button', { class: 'zn-btn', type: 'button', 'aria-label': 'Leave feedback on this page' },
    h('span', { class: 'zn-dot' }), h('span', { class: 'zn-lbl' }, 'Feedback'));
  const tip = h('div', { class: 'zn-tip', role: 'status' });
  const sheet = h('div', { class: 'zn-sheet', role: 'dialog', 'aria-modal': 'false', hidden: true });
  document.body.append(pins, btn, tip, sheet);

  btn.addEventListener('click', () => (picking ? stopPick() : openMenu()));

  function drawPins() {
    pins.innerHTML = '';
    notes.filter((n) => n.spot).forEach((n, i) => {
      const p = place(n.spot);
      pins.append(h('button', {
        class: `zn-pin s-${n.status.toLowerCase()}`, type: 'button',
        style: `left:${p.x}px;top:${p.y}px`, title: `${n.name}: ${n.text}`.slice(0, 140),
        'aria-label': `Feedback ${i + 1} from ${n.name}`,
        onclick: (e) => { e.stopPropagation(); showNote(n); },
      }, String(i + 1)));
    });
    const n = notes.length;
    btn.querySelector('.zn-lbl').textContent = n ? `Feedback · ${n}` : 'Feedback';
  }

  async function load() {
    try {
      const r = await fetch('/api/notes?page=' + encodeURIComponent(PAGE), { credentials: 'same-origin' });
      if (r.ok) { notes = (await r.json()).notes || []; drawPins(); }
    } catch {}
  }

  // ---- The entry menu: pick a spot, or talk about the whole page, or see what's already here.
  function openMenu() {
    const onPage = notes.filter((n) => !n.spot);
    open(h('div', {},
      h('p', { class: 'zn-h' }, 'Leave feedback'),
      h('div', { class: 'zn-row' },
        h('button', { type: 'button', class: 'zn-save', onclick: () => { hideSheet(); startPick(); } }, 'Pick a spot on the page'),
        h('button', { type: 'button', class: 'zn-small', onclick: () => { hideSheet(); compose(''); } }, 'About this whole page')),
      notes.length ? h('p', { class: 'zn-h', style: 'margin-top:18px' }, `Already here (${notes.length})`) : null,
      notes.length ? h('div', { class: 'zn-list' }, notes.map((n) => h('button', {
        type: 'button', class: 'zn-item', onclick: () => showNote(n),
      }, h('b', {}, n.name || 'Someone'), ' — ', (n.text || `(${n.kind.toLowerCase()} note)`).slice(0, 80)))) : null,
    ));
  }

  function startPick() {
    picking = true; document.documentElement.classList.add('zn-picking'); btn.classList.add('on');
    tip.textContent = 'Tap the spot your note is about.'; tip.classList.add('show');
    btn.querySelector('.zn-lbl').textContent = 'Cancel';
  }
  function stopPick() {
    picking = false; document.documentElement.classList.remove('zn-picking'); btn.classList.remove('on');
    tip.classList.remove('show'); drawPins();
  }
  document.addEventListener('click', (e) => {
    if (!picking || e.target.closest('.zn-btn,.zn-sheet,.zn-pin')) return;
    e.preventDefault(); e.stopPropagation();
    const el = e.target.closest('section,article,figure,p,h1,h2,h3,li,img,button,a') || e.target;
    const spot = spotOf(el, e.clientX, e.clientY);
    const title = nearestHeading(el);
    stopPick(); compose(spot, title);
  }, true);

  // ---- Leaving a note.
  let rec = null, chunks = [], blob = null, timer = null;
  function compose(spot, sectionTitle = '') {
    const ghost = spot ? h('span', { class: 'zn-pin ghost' }, '+') : null;
    if (ghost) { const p = place(spot); ghost.style.left = p.x + 'px'; ghost.style.top = p.y + 'px'; pins.append(ghost); }

    const nameIn = h('input', { type: 'text', value: savedName, placeholder: 'Your name', 'aria-label': 'Your name', maxlength: '80' });
    const ta = h('textarea', { rows: '3', 'aria-label': 'Your note', placeholder: spot ? 'What should change here?' : 'What should change on this page?' });
    const recBtn = h('button', { type: 'button', class: 'zn-small' }, '● Speak');
    const picIn = h('input', { type: 'file', accept: 'image/*', hidden: true });
    const picBtn = h('button', { type: 'button', class: 'zn-small', onclick: () => picIn.click() }, '▣ Picture');
    const status = h('p', { class: 'zn-status', role: 'status' });
    const save = h('button', { type: 'button', class: 'zn-save' }, 'Leave note');
    const cancel = h('button', { type: 'button', class: 'zn-small', onclick: () => closeCompose() }, 'Cancel');
    blob = null;

    picIn.onchange = async () => {
      const f = picIn.files[0]; blob = f ? await shrink(f) : null;
      status.textContent = blob ? 'Picture added.' : '';
    };
    recBtn.onclick = async () => {
      if (rec) { rec.stop(); return; }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        chunks = []; rec = new MediaRecorder(stream);
        rec.ondataavailable = (ev) => chunks.push(ev.data);
        rec.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' }); rec = null; clearInterval(timer);
          recBtn.textContent = '● Speak again'; status.textContent = 'Voice note ready.';
        };
        rec.start(); let s = 0; recBtn.textContent = '■ Stop 0:00';
        timer = setInterval(() => {
          s++; recBtn.textContent = `■ Stop ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
          if (s >= 120) rec && rec.stop();
        }, 1000);
      } catch { status.textContent = "The microphone isn't available here. You can type instead."; }
    };
    save.onclick = async () => {
      const name = nameIn.value.trim();
      if (!name) { status.textContent = 'Please add your name first.'; nameIn.focus(); return; }
      if (!ta.value.trim() && !blob) { status.textContent = 'Type, speak, or add a picture first.'; return; }
      save.disabled = true; status.textContent = 'Saving…';
      try { localStorage.setItem(NAME_KEY, name); } catch {}
      const fd = new FormData();
      fd.append('page', PAGE); fd.append('name', name); fd.append('text', ta.value.trim());
      fd.append('spot', spot || ''); fd.append('section', spot ? 'element' : 'page'); fd.append('sectionTitle', sectionTitle);
      if (blob) fd.append('file', blob, blob.name || 'note');
      try {
        const r = await fetch('/api/notes', { method: 'POST', body: fd, credentials: 'same-origin' });
        if (!r.ok) throw new Error(String(r.status));
        closeCompose(); await load(); flash('Thank you — your note is with the team.');
      } catch { save.disabled = false; status.textContent = "That didn't save. Please try again."; }
    };
    open(h('div', {},
      h('p', { class: 'zn-h' }, spot ? 'Your note about this spot' : 'Your note about this page'),
      nameIn, ta,
      h('div', { class: 'zn-row' }, recBtn, picBtn, picIn),
      status, h('div', { class: 'zn-row end' }, cancel, save)));
    setTimeout(() => (savedName ? ta : nameIn).focus(), 50);
    function closeCompose() { if (rec) rec.stop(); ghost?.remove(); sheet.hidden = true; }
  }

  function showNote(n) {
    const when = n.created ? new Date(n.created).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }) : '';
    const media = n.file
      ? (String(n.fileType).startsWith('audio/') ? h('audio', { controls: true, src: n.file, preload: 'none' })
                                                  : h('img', { src: n.file, alt: 'Picture left with the note' }))
      : null;
    open(h('div', {},
      h('p', { class: 'zn-h' }, n.name || 'Someone', h('span', { class: `zn-chip s-${n.status.toLowerCase()}` }, n.status)),
      h('p', { class: 'zn-when' }, when),
      n.text && !/^\((voice|picture) note\)$/.test(n.text) ? h('p', { class: 'zn-text' }, n.text) : null,
      media,
      n.reply ? h('p', { class: 'zn-reply' }, h('b', {}, 'Reply: '), n.reply) : null,
      h('div', { class: 'zn-row end' }, h('button', { type: 'button', class: 'zn-small', onclick: () => { sheet.hidden = true; } }, 'Close'))));
  }

  // Phone photos are large; send at most 1600px on the long side as JPEG.
  async function shrink(file) {
    try {
      const img = await createImageBitmap(file);
      const k = Math.min(1, 1600 / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      return await new Promise((res) => c.toBlob((b) => res(b ? new File([b], 'picture.jpg', { type: 'image/jpeg' }) : file), 'image/jpeg', 0.85));
    } catch { return file; }
  }

  // Never a bare close(): outside compose() it resolves to window.close() and shuts the tab.
  function hideSheet() { sheet.hidden = true; }
  function open(content) { sheet.innerHTML = ''; sheet.append(content); sheet.hidden = false; }
  function flash(text) { tip.textContent = text; tip.classList.add('show'); setTimeout(() => tip.classList.remove('show'), 2800); }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (picking) stopPick(); else sheet.hidden = true; } });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(drawPins, 200); });
  addEventListener('load', drawPins);
  load();
})();
