"""sorbents-com page checks (app-emergence day-0 kit). Playwright, Python.

  python3 tools/checks.py --axe /path/to/axe.min.js [--base URL] [--public public] [--out checks/checks.json]
                          [--browsers chromium,webkit] [--only /address ...]

--base   URL of a running site. Omit it and the script serves --public (default public/) itself on a free
         local port with a plain static server, so no gate, secret or staging code is ever needed.
--axe    path to axe-core's axe.min.js (npm i axe-core; node_modules/axe-core/axe.min.js).
Pages are discovered from public/: index.html and public/proofs/**/index.html (address = folder path + '/').
Exit code 1 if any check fails.

Per page, per browser, per colour scheme (light, dark via prefers-color-scheme emulation):
  status    the page answers 200
  overflow  no sideways scroll at 320 px and at 195 px (200% zoom of 390)
  floors    text size >= 12 px (visible text), tap targets >= 44 px (a radio/checkbox is measured by its label) (fail) with WCAG 2.5.8 24 px as the hard minimum
            (reported separately as targets24), contrast 4.5:1 (axe color-contrast)
  axe       zero violations, rules wcag2a/2aa/21a/21aa/22aa + best-practice
  forms     where a page has a form: it renders, every field has an accessible label (submit is never pressed)
Contrast, axe, floors run at 390 px wide; overflow at 320 and 195.
"""
import argparse, functools, http.server, json, os, socketserver, sys, threading, time
from pathlib import Path
from playwright.sync_api import sync_playwright

ap = argparse.ArgumentParser()
ap.add_argument('--base'); ap.add_argument('--axe', required=True)
ap.add_argument('--public', default='public'); ap.add_argument('--out', default='checks/checks.json')
ap.add_argument('--browsers', default='chromium,webkit'); ap.add_argument('--only', nargs='*')
a = ap.parse_args()

pub = Path(a.public).resolve()
def discover():
    out = ['/'] if (pub / 'index.html').exists() else []
    out += ['/' + str(p.parent.relative_to(pub)) + '/' for p in sorted(pub.glob('proofs/**/index.html'))]
    return [p for p in out if not a.only or p.rstrip('/') in [o.rstrip('/') for o in a.only]]

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *x): pass
server = None
base = a.base
if not base:
    server = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(pub)))
    server.daemon_threads = True
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_address[1]}'
base = base.rstrip('/')

TEXT_MIN, TAP_MIN, TAP_WCAG = 12, 44, 24
SMALL_TEXT = """(min)=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
while(n=w.nextNode()){const t=n.textContent.trim();if(!t)continue;const e=n.parentElement;if(!e||['SCRIPT','STYLE','NOSCRIPT'].includes(e.tagName))continue;
const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||!e.getClientRects().length)continue;
const fs=parseFloat(cs.fontSize);if(fs<min)out.push(fs+'px '+t.slice(0,30)+' <'+e.tagName.toLowerCase()+(e.className&&typeof e.className==='string'?'.'+e.className.split(' ')[0]:'')+'>')}
return out.slice(0,15)}"""
TARGETS = """()=>[...document.querySelectorAll('a[href],button,input:not([type=hidden]),textarea,select,summary,[role=button],[tabindex="0"]')].filter(e=>{
 if(e.disabled||e.closest('[hidden],[aria-hidden=true]')||!e.getClientRects().length)return false;const cs=getComputedStyle(e);if(cs.visibility==='hidden')return false;
 if(e.tagName==='A'&&cs.display==='inline'&&e.closest('p,li,dd,blockquote,figcaption'))return false; return true}).map(e=>{const lb=(e.type==='radio'||e.type==='checkbox')&&e.labels&&e.labels[0];const r=(lb||e).getBoundingClientRect();
 return [(e.textContent.trim()||e.getAttribute('aria-label')||e.id||e.tagName).slice(0,30),Math.round(r.width),Math.round(r.height)]}).filter(x=>x[1]>0&&(x[1]<44||x[2]<44))"""
FORMS = """()=>[...document.querySelectorAll('form')].map(f=>({id:f.id||f.className||'form',
 fields:[...f.querySelectorAll('input:not([type=hidden]):not([type=submit]):not([type=button]),textarea,select')].map(e=>{
  let name=(e.getAttribute('aria-label')||'').trim();
  if(!name&&e.getAttribute('aria-labelledby'))name=e.getAttribute('aria-labelledby').split(' ').map(i=>(document.getElementById(i)||{}).textContent||'').join(' ').trim();
  if(!name&&e.labels&&e.labels.length)name=[...e.labels].map(l=>l.textContent).join(' ').trim();
  return {field:e.name||e.id||e.tagName,labelled:!!name,visible:e.getClientRects().length>0}}),
 submit:!!f.querySelector('button[type=submit],button:not([type]),input[type=submit]')}))"""
AXE_RUN = "axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}}).then(r=>r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.length,targets:v.nodes.slice(0,3).map(n=>n.target.join(' ')),help:v.help})))"

axe_src = Path(a.axe).read_text()
pages = discover()
res = {'base': base, 'pages': pages, 'ran': time.strftime('%Y-%m-%d %H:%M:%SZ', time.gmtime()),
       'tag_set': 'wcag2a,wcag2aa,wcag21a,wcag21aa,wcag22aa,best-practice',
       'floors': {'text_px': TEXT_MIN, 'tap_px': TAP_MIN, 'tap_wcag_px': TAP_WCAG, 'contrast': 4.5}, 'results': []}
def add(browser, page, scheme, check, ok, detail=None):
    res['results'].append({'browser': browser, 'page': page, 'scheme': scheme, 'check': check, 'pass': ok, 'detail': detail or []})

with sync_playwright() as p:
    for bn in a.browsers.split(','):
        try: br = getattr(p, bn).launch()
        except Exception as e:
            res.setdefault('skipped_browsers', {})[bn] = str(e).splitlines()[0]; continue
        for scheme in ('light', 'dark'):
            for path in pages:
                url = base + path
                for w in (320, 195):
                    ctx = br.new_context(viewport={'width': w, 'height': 800}, color_scheme=scheme, reduced_motion='reduce')
                    pg = ctx.new_page(); r = pg.goto(url, wait_until='networkidle')
                    if w == 320: add(bn, path, scheme, 'status', r.status == 200, [f'HTTP {r.status}'])
                    sw = pg.evaluate('[document.documentElement.scrollWidth,document.documentElement.clientWidth]')
                    add(bn, path, scheme, f'overflow{w}', sw[0] <= sw[1], [f'scrollWidth {sw[0]} > clientWidth {sw[1]}'] if sw[0] > sw[1] else [])
                    ctx.close()
                ctx = br.new_context(viewport={'width': 390, 'height': 800}, color_scheme=scheme, reduced_motion='reduce')
                pg = ctx.new_page(); pg.goto(url, wait_until='networkidle')
                small = pg.evaluate(SMALL_TEXT, TEXT_MIN)
                add(bn, path, scheme, 'text_size', not small, small)
                t = pg.evaluate(TARGETS)
                add(bn, path, scheme, 'targets44', not t, [f'{x[0]} {x[1]}x{x[2]}' for x in t[:15]])
                t24 = [x for x in t if x[1] < TAP_WCAG or x[2] < TAP_WCAG]
                add(bn, path, scheme, 'targets24', not t24, [f'{x[0]} {x[1]}x{x[2]}' for x in t24[:15]])
                pg.evaluate(axe_src)
                v = pg.evaluate(AXE_RUN)
                add(bn, path, scheme, 'axe', not v, [f"{x['id']} ({x['impact']}) x{x['nodes']}: {x['help']} | {' ; '.join(x['targets'])}" for x in v])
                cr = [x for x in v if x['id'] == 'color-contrast']
                add(bn, path, scheme, 'contrast', not cr, [f"x{x['nodes']}: {' ; '.join(x['targets'])}" for x in cr])
                forms = pg.evaluate(FORMS)
                if forms:
                    bad = [f"{f['id']}: {fl['field']} " + ('unlabelled' if not fl['labelled'] else 'not rendered') for f in forms for fl in f['fields'] if not fl['labelled'] or not fl['visible']]
                    bad += [f"{f['id']}: no submit button" for f in forms if not f['submit']]
                    bad += [f"{f['id']}: no fields" for f in forms if not f['fields']]
                    add(bn, path, scheme, 'form', not bad, bad or [f"{len(f['fields'])} fields labelled" for f in forms])
                ctx.close()
        br.close()
if server: server.shutdown()
Path(a.out).parent.mkdir(parents=True, exist_ok=True)
Path(a.out).write_text(json.dumps(res, indent=1))
from collections import defaultdict
tot = defaultdict(lambda: [0, 0])
for r in res['results']: tot[r['page']][0 if r['pass'] else 1] += 1
for pg_, (ok, bad) in tot.items(): print(f'{pg_}: {ok} pass, {bad} fail')
if 'skipped_browsers' in res: print('skipped:', res['skipped_browsers'])
sys.exit(1 if any(not r['pass'] for r in res['results']) else 0)
