#!/usr/bin/env python3
"""Checks the design-system specimen: stills (390x844, 1440x900; light, dark; reduced motion), axe, 44 px targets, no sideways scroll at 320 px.
Run: python3 tools/ds_check.py [--quick]"""
import sys, json, threading, http.server, functools, pathlib, time
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent / 'public'
SHOTS = ROOT / 'v/ds/shots'; SHOTS.mkdir(exist_ok=True)
AXE = pathlib.Path('/tmp/proofdeps/node_modules/axe-core/axe.min.js').read_text()
import socket
_s = socket.socket(); _s.bind(('127.0.0.1', 0)); PORT = _s.getsockname()[1]; _s.close()
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', PORT), functools.partial(H, directory=str(ROOT)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{PORT}/v/ds/specimen/'
quick = '--quick' in sys.argv
fails = []

def walk(page, pause=350):
    h = page.evaluate('document.documentElement.scrollHeight'); y = 0
    while y < h:
        page.evaluate(f'window.scrollTo(0,{y})'); page.wait_for_timeout(pause); y += 500
    page.wait_for_timeout(4500)
    page.evaluate('window.scrollTo(0,0)'); page.wait_for_timeout(400)

with sync_playwright() as p:
    b = p.chromium.launch()
    combos = [(390, 844, 'light', 'no-preference'), (390, 844, 'dark', 'no-preference'), (1440, 900, 'light', 'no-preference'), (1440, 900, 'dark', 'no-preference'), (390, 844, 'light', 'reduce'), (1440, 900, 'dark', 'reduce')]
    if quick: combos = combos[:1]
    for w, h, scheme, rm in combos:
        ctx = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2 if w < 500 else 1, color_scheme=scheme, reduced_motion=rm, has_touch=w < 500, is_mobile=w < 500)
        page = ctx.new_page(); errs = []
        page.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None); page.on('pageerror', lambda e: errs.append(str(e)))
        page.goto(URL, wait_until='networkidle'); page.wait_for_timeout(2800)
        tag = f'{w}-{scheme}' + ('-reduced' if rm == 'reduce' else '')
        page.screenshot(path=str(SHOTS / f'{tag}-first.png'))
        walk(page)
        # the rain graphic waits for a prediction: make one, so the still shows its end
        if rm != 'reduce':
            page.locator('[data-predict="oil"]').scroll_into_view_if_needed(); page.locator('[data-predict="oil"]').click(); page.wait_for_timeout(5200)
            page.evaluate('window.scrollTo(0,0)'); page.wait_for_timeout(300)
        page.screenshot(path=str(SHOTS / f'{tag}-full.png'), full_page=True)
        # axe
        page.evaluate(AXE)
        r = page.evaluate('axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa","best-practice"]}})')
        v = r['violations']
        print(tag, 'axe violations:', len(v), '| incomplete:', len(r['incomplete']), '| console errors:', len(errs))
        for x in v:
            fails.append((tag, x['id'])); print('  ', x['id'], x['help']); [print('     ', n['target'], (n.get('failureSummary') or '')[:160].replace('\n', ' ')) for n in x['nodes'][:5]]
        for x in r['incomplete']:
            print('   incomplete:', x['id'], len(x['nodes']), [n['target'] for n in x['nodes'][:3]])
        for e in errs[:5]: print('   console:', e[:200]); fails.append((tag, 'console'))
        # targets: everything focusable is at least 44 px in both directions (a label wrapping a radio counts as its target)
        small = page.evaluate('''()=>{const out=[];document.querySelectorAll('a,button,input,select,textarea,[tabindex]').forEach(el=>{
          let t=el; if(el.matches('input[type=radio],input[type=checkbox]')) t=el.closest('label')||el;
          const r=t.getBoundingClientRect(); if(r.width===0&&r.height===0) return; const cs=getComputedStyle(t); if(cs.visibility==='hidden'||cs.display==='none') return;
          if(r.width<43.5||r.height<43.5) out.push([t.tagName,(t.textContent||'').trim().slice(0,30),Math.round(r.width),Math.round(r.height)]);});return out}''')
        print('   targets under 44 px:', small); [fails.append((tag, 'target')) for _ in small]
        sx = page.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth'); print('   sideways px:', sx)
        if sx > 0: fails.append((tag, 'sideways'))
        ctx.close()
    # 320 px and 200% zoom stand-in (195 px wide)
    for w in (320, 195):
        ctx = b.new_context(viewport={'width': w, 'height': 640}); page = ctx.new_page(); page.goto(URL, wait_until='networkidle'); page.wait_for_timeout(800)
        sx = page.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')
        wide = page.evaluate('''()=>[...document.querySelectorAll('main *,footer *')].filter(e=>{const r=e.getBoundingClientRect();return r.right>innerWidth+1&&r.width>0&&!e.closest('.rail')&&!e.closest('svg')&&!e.closest('.mg__stage')&&!e.closest('.foot__word')&&!e.closest('.hero__media')&&!e.closest('.immersive__stage')}).slice(0,8).map(e=>e.tagName+'.'+e.className+' '+Math.round(e.getBoundingClientRect().right))''')
        print(f'{w}px sideways:', sx, wide)
        if sx > 0 or (w == 320 and wide): fails.append((str(w), 'sideways'))
        if w == 320: page.screenshot(path=str(SHOTS / '320-light-full.png'), full_page=True)
        ctx.close()
    # scripts off: the finished still
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, java_script_enabled=False); page = ctx.new_page(); page.goto(URL, wait_until='networkidle'); page.wait_for_timeout(600)
    page.screenshot(path=str(SHOTS / '390-light-noscript-full.png'), full_page=True); ctx.close()
    b.close()
print('FAILS:', fails if fails else 'none')
srv.shutdown()
