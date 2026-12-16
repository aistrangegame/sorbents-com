// The B2B sorbents site (superabsorbentmats.com at launch; Worker name sorbents-com). Serves the static site from ./public, the quote form at /api/form (src/form.js, the shared
// ARC Robin handler, unchanged from prosoftpulfabrics.com) and the page notes at /api/notes (src/notes.js).
//
// Staging gate: on every host except the real domains, a visitor must enter their personal code first.
// Codes are stored only as SHA-256 hashes (src/codes.json), one per person, so every note says whose it is.
// The gate covers pages and /api alike. Staging also answers noindex on every response and a disallow-all robots.txt.
import { handleNotes, notesMethodNotAllowed } from './notes.js';
import { handleForm, formMethodNotAllowed } from './form.js';
import CODES from './codes.json';

const PRODUCTION = new Set(['superabsorbentmats.com', 'www.superabsorbentmats.com', 'supabsorb.com', 'www.supabsorb.com']);
const PASS = 'sorb_pass'; // HttpOnly: the hash of the person's code
const WHO = 'sorb_who';   // readable by the page: the person's name, so the notes layer can fill it in
const DAYS = 60;

const sha256 = async (s) =>
  [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))]
    .map((b) => b.toString(16).padStart(2, '0')).join('');
const cookies = (req) => Object.fromEntries((req.headers.get('cookie') || '').split(/;\s*/).filter(Boolean)
  .map((c) => { const i = c.indexOf('='); return [c.slice(0, i), decodeURIComponent(c.slice(i + 1))]; }));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function gatePage(next, wrong) {
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>SupAbsorb Tech · staging</title>
<style>
:root{color-scheme:light dark;--ink:#1b1d1f;--ground:#f6f4ef;--line:#8a8f94}
@media (prefers-color-scheme:dark){:root{--ink:#eceae4;--ground:#141617}}
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:var(--ground);color:var(--ink);
font:1.0625rem/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;padding:1.5rem}
main{width:min(26rem,100%)}h1{font-size:1.4rem;margin:0 0 .5rem}p{margin:0 0 1.25rem}
label{display:block;font-weight:600;margin-bottom:.4rem}
input{width:100%;min-height:48px;font:inherit;padding:.6rem .8rem;border:2px solid var(--line);border-radius:8px;background:transparent;color:inherit}
button{margin-top:1rem;width:100%;min-height:48px;font:inherit;font-weight:600;border:0;border-radius:8px;background:var(--ink);color:var(--ground)}
.wrong{color:#b3261e;font-weight:600}@media (prefers-color-scheme:dark){.wrong{color:#f2b8b5}}
</style></head><body><main>
<h1>The new SupAbsorb site, before it opens</h1>
<p>This is the working version of the new site. Enter the code Ashrey gave you.</p>
<form method="post" action="/__gate">
<label for="code">Your code</label>
<input id="code" name="code" autocomplete="off" autocapitalize="none" spellcheck="false" required ${wrong ? 'aria-describedby="w" aria-invalid="true"' : ''}>
${wrong ? '<p class="wrong" id="w" role="alert">That code didn\'t match. Check it and try again.</p>' : ''}
<input type="hidden" name="next" value="${esc(next)}">
<button type="submit">Open the site</button>
</form></main></body></html>`, {
    status: wrong ? 401 : 200,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' },
  });
}

const safeNext = (n) => (typeof n === 'string' && n.startsWith('/') && !n.startsWith('//') ? n : '/');

async function gate(request, url) {
  if (url.pathname === '/__gate' && request.method === 'POST') {
    const fd = await request.formData();
    const code = String(fd.get('code') || '').trim().toLowerCase();
    const next = safeNext(fd.get('next'));
    const h = await sha256(code);
    const who = CODES[h];
    if (!who) return gatePage(next, true);
    const opts = `Path=/; Max-Age=${DAYS * 86400}; Secure; SameSite=Lax`;
    const headers = new Headers({ location: next, 'cache-control': 'no-store' });
    headers.append('set-cookie', `${PASS}=${h}; HttpOnly; ${opts}`);
    headers.append('set-cookie', `${WHO}=${encodeURIComponent(who)}; ${opts}`);
    return new Response(null, { status: 303, headers });
  }
  const c = cookies(request);
  if (c[PASS] && CODES[c[PASS]]) return null; // let through
  if (url.pathname.startsWith('/api/')) return new Response('Enter your code first', { status: 401 });
  return gatePage(url.pathname + url.search, false);
}

function staging(res) {
  const r = new Response(res.body, res);
  r.headers.set('x-robots-tag', 'noindex, nofollow');
  return r;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isProduction = PRODUCTION.has(url.hostname);

    if (!isProduction) {
      if (url.pathname === '/robots.txt') return new Response('User-agent: *\nDisallow: /\n', { headers: { 'content-type': 'text/plain' } });
      const stop = await gate(request, url);
      if (stop) return stop;
    }

    let res;
    if (url.pathname === '/api/form' || url.pathname === '/api/form/config') {
      const ok = url.pathname === '/api/form' ? request.method === 'POST' : request.method === 'GET';
      res = ok ? await handleForm(request, env) : formMethodNotAllowed();
    } else if (url.pathname === '/api/notes') {
      // Notes answer on staging only, never on the real domains.
      res = isProduction ? new Response('Notes answer on staging only', { status: 404 })
        : request.method === 'GET' || request.method === 'POST' ? await handleNotes(request, env) : notesMethodNotAllowed();
    } else {
      res = await env.ASSETS.fetch(request);
    }
    return isProduction ? res : staging(res);
  },
};
