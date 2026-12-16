"""Runs the checks the system book reports: budget lint, sideways overflow, axe (WCAG 2.1 A/AA),
tap targets, and the drop's place. Needs a local server on :8788 and Chrome. Writes tools/checks.json.
1 Dec 2026: it runs over every built page (Home, the system book, the 404 page, each page in tools/built.json, and
the fixtures when FIXTURES=1). Overflow is measured at 320, 390, 768 and 1440; axe and tap targets at 390 and 1440;
and each page is loaded once with scripts off at 390 ("nojs": sideways scroll, or a section with nothing to show).
  python3 tools/checks.py [path to axe.min.js] [--only /address ...]"""
import asyncio, json, subprocess, sys, os
from playwright.async_api import async_playwright
args = sys.argv[1:]
only = args[args.index('--only') + 1:] if '--only' in args else None
if '--only' in args: args = args[:args.index('--only')]
AXE = args[0] if args else '/home/claude/s9/fontpkgs/node_modules/axe-core/axe.min.js'
BASE = 'http://localhost:8788'
TARGETS = """[...document.querySelectorAll('a,button,input,textarea,select,summary')].filter(e=>e.offsetParent&&!e.closest('[hidden]')&&!e.closest('p')&&!e.disabled).map(e=>{const r=e.getBoundingClientRect();return [e.textContent.trim().slice(0,30)||e.getAttribute('aria-label')||e.tagName,Math.round(r.width),Math.round(r.height)]}).filter(x=>(x[1]<44||x[2]<44)&&x[1]>0)"""
NOJS = """[...document.querySelectorAll('main > section')].filter(s=>s.getBoundingClientRect().height<40||!s.innerText.trim()).map(s=>s.dataset.kind||s.className)"""

def paths():
    out = ['/', '/system/', '/404.html']
    if os.path.exists('tools/built.json'):
        out += [a + '/' for a in json.load(open('tools/built.json')) if os.environ.get('FIXTURES') == '1' or not a.startswith('/_fixtures')]
    return [p for p in out if not only or p.rstrip('/') in [o.rstrip('/') for o in only] or p in only]

async def main():
    out = {'lint': subprocess.run([sys.executable, 'tools/lint.py'], capture_output=True, text=True).stdout.strip().splitlines()[-1]}
    out['pages'] = paths()
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        out['overflow'] = []; out['axe'] = []; out['targets'] = []; out['nojs'] = []
        for path in out['pages']:
            for w in (320, 390, 768, 1440):
                pg = await b.new_page(viewport={'width': w, 'height': 900}); await pg.emulate_media(reduced_motion='reduce')
                await pg.goto(BASE + path, wait_until='networkidle')
                sw = await pg.evaluate('[document.documentElement.scrollWidth,document.documentElement.clientWidth]')
                if sw[0] > sw[1]: out['overflow'].append(f'{path} {w}')
                if w in (390, 1440):
                    await pg.add_script_tag(path=AXE)
                    r = await pg.evaluate("axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}).then(r=>r.violations.map(v=>v.id+' x'+v.nodes.length+' '+v.nodes.slice(0,2).map(n=>n.target.join(' ')).join(' | ')))")
                    out['axe'] += [f'{path} {w}: {v}' for v in r]
                    small = await pg.evaluate(TARGETS)
                    out['targets'] += [f'{path} {w}: {s}' for s in small]
                await pg.close()
            cx = await b.new_context(java_script_enabled=False, viewport={'width': 390, 'height': 900})
            pg = await cx.new_page(); await pg.goto(BASE + path, wait_until='networkidle')
            sw = await pg.evaluate('[document.documentElement.scrollWidth,document.documentElement.clientWidth]')
            if sw[0] > sw[1]: out['nojs'].append(f'{path}: sideways scroll with scripts off')
            empty = await pg.evaluate(NOJS)
            out['nojs'] += [f'{path}: nothing shows with scripts off in {k}' for k in empty]
            await cx.close()
        await b.close()
    if not only: json.dump(out, open('tools/checks.json', 'w'), indent=1)
    print(json.dumps(out, indent=1))
asyncio.run(main())
