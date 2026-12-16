#!/usr/bin/env python3
"""Element stills of the specimen. Usage: ds_shot.py <width> <scheme> <out-prefix> <selector>... (a selector may end with @ms to wait after scrolling to it)"""
import sys, threading, http.server, functools, pathlib, socket
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent / 'public'
s = socket.socket(); s.bind(('127.0.0.1', 0)); PORT = s.getsockname()[1]; s.close()
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', PORT), functools.partial(H, directory=str(ROOT)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
w, scheme, out = int(sys.argv[1]), sys.argv[2], sys.argv[3]
with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(viewport={'width': w, 'height': 844 if w < 500 else 900}, device_scale_factor=2 if w < 500 else 1, color_scheme=scheme, has_touch=w < 500, is_mobile=w < 500)
    page = ctx.new_page(); page.on('pageerror', lambda e: print('ERR', e)); page.goto(f'http://127.0.0.1:{PORT}/v/ds/specimen/', wait_until='networkidle'); page.wait_for_timeout(2600)
    print('fonts:', page.evaluate('[document.fonts.check("600 20px \\"Barlow SC\\""), document.fonts.check("400 20px \\"Atkinson Next\\""), getComputedStyle(document.querySelector("h1")).fontFamily]'))
    for i, sel in enumerate(sys.argv[4:]):
        ms = 4500
        if '@' in sel: sel, ms = sel.rsplit('@', 1); ms = int(ms)
        if sel == 'viewport':
            page.screenshot(path=f'{out}{i}.png'); continue
        if sel.startswith('scroll:'):
            page.evaluate(f'window.scrollTo(0,{int(sel[7:])})'); page.wait_for_timeout(ms); page.screenshot(path=f'{out}{i}.png'); continue
        if sel.startswith('click:'):
            page.locator(sel[6:]).first.scroll_into_view_if_needed(); page.locator(sel[6:]).first.click(); page.wait_for_timeout(ms); continue
        el = page.locator(sel).first; el.scroll_into_view_if_needed(); page.evaluate('window.scrollBy(0,200)'); page.wait_for_timeout(ms); el.screenshot(path=f'{out}{i}.png')
    b.close()
srv.shutdown()
