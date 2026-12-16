import asyncio, sys, json
from playwright.async_api import async_playwright
BASE='http://127.0.0.1:8791/v/immersive/'
# page.py engine w h out prefix [query] [waits ms] [dsf]
async def main():
    eng=sys.argv[1]; w,h=int(sys.argv[2]),int(sys.argv[3]); out=sys.argv[4]; q=sys.argv[5] if len(sys.argv)>5 else 'itm=live&dpr=1'
    wait=int(sys.argv[6]) if len(sys.argv)>6 else 3500; dsf=float(sys.argv[7]) if len(sys.argv)>7 else 1
    steps=[int(x) for x in sys.argv[8].split(',')] if len(sys.argv)>8 else list(range(8))
    async with async_playwright() as p:
        if eng=='webkit': b=await p.webkit.launch()
        else: b=await p.chromium.launch(args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        cx=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=dsf,has_touch=(w<600),is_mobile=(w<600 and eng!='webkit'))
        pg=await cx.new_page(); logs=[]
        pg.on('console',lambda m: logs.append(m.text) if 'ReadPixels' not in m.text else None); pg.on('pageerror',lambda e: logs.append('ERR '+str(e)))
        await pg.goto(BASE+'index.html?'+q,wait_until='load'); await pg.wait_for_timeout(600)
        for i in steps:
            await pg.evaluate(f"(()=>{{const s=document.querySelectorAll('.itm-step')[{i}];window.scrollTo(0,s.getBoundingClientRect().top+scrollY)}})()")
            await pg.wait_for_timeout(700)
            await pg.evaluate(f"document.querySelector('[data-itm]').__itm.engine.advance({wait/1000})")
            await pg.wait_for_timeout(350)
            await pg.screenshot(path=f"{out}-{i}.png")
        st=await pg.evaluate("(()=>{const e=document.querySelector('[data-itm]').__itm.engine; if(!e) return null; const s=e.stats; const d=s.dts.slice(5).sort((a,b)=>a-b), c=s.cpu.slice(5).sort((a,b)=>a-b); const q=(a,p)=>a.length?+a[Math.floor(a.length*p)].toFixed(2):null; return {n:d.length,dt50:q(d,.5),dt95:q(d,.95),cpu50:q(c,.5),cpu95:q(c,.95),dpr:s.dpr,frac:s.frac,tier:s.tier,drops:s.drops, r:(()=>{const g=document.createElement('canvas').getContext('webgl2');const x=g&&g.getExtension('WEBGL_debug_renderer_info');return x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):'?'})()}})()")
        print(json.dumps(st)); print(logs[:8])
        await b.close()
asyncio.run(main())
