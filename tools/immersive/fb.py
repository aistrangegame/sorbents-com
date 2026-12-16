import asyncio, sys, json
from playwright.async_api import async_playwright
BASE='http://127.0.0.1:8791/v/immersive/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for name,kw,q in [('reduced',dict(reduced_motion='reduce'),''),('nojs',dict(java_script_enabled=False),'')]:
            for w,h in [(390,844),(1440,900)]:
                cx=await b.new_context(viewport={'width':w,'height':h},**kw); pg=await cx.new_page(); logs=[]
                pg.on('console',lambda m: logs.append(m.text)); pg.on('pageerror',lambda e: logs.append('ERR '+str(e)))
                await pg.goto(BASE+'index.html'+q,wait_until='networkidle')
                # force lazy images
                if name!='nojs':
                    await pg.evaluate("document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')"); await pg.wait_for_timeout(800)
                    info=await pg.evaluate("({live:document.querySelector('[data-itm]').classList.contains('itm--live'), ov:document.documentElement.scrollWidth-innerWidth, btn:document.querySelector('[data-itm-motion]').textContent+'|'+document.querySelector('[data-itm-motion]').hidden})")
                    print(name,w,info,logs[:3])
                await pg.screenshot(path=f'f/fb-{name}-{w}.png',full_page=True)
                await cx.close()
        await b.close()
        # webkit live
        b=await p.webkit.launch()
        cx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2); pg=await cx.new_page(); logs=[]
        pg.on('console',lambda m: logs.append(m.text)); pg.on('pageerror',lambda e: logs.append('ERR '+str(e)))
        await pg.goto(BASE+'index.html?itm=live',wait_until='load'); await pg.wait_for_timeout(2500)
        info=await pg.evaluate("(()=>{const r=document.querySelector('[data-itm]');const e=r.__itm.engine;const g=document.createElement('canvas').getContext('webgl2');return {live:r.classList.contains('itm--live'),on:r.classList.contains('itm--on'),engine:!!e,gl2:!!g,ua:navigator.userAgent.slice(-40)}})()")
        print('webkit',info,logs[:5])
        await pg.screenshot(path='f/wk-0.png')
        await b.close()
asyncio.run(main())
