import asyncio, sys, json
from playwright.async_api import async_playwright
BASE='http://127.0.0.1:8791/v/immersive/'
async def main():
    async with async_playwright() as p:
        for eng,w,h,dsf in [('chromium',390,844,2),('chromium',1440,900,1),('webkit',390,844,2),('webkit',1440,900,1)]:
            b=await (p.webkit.launch() if eng=='webkit' else p.chromium.launch(args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']))
            cx=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=dsf); pg=await cx.new_page()
            await pg.goto(BASE+'index.html?itm=live',wait_until='load'); await pg.wait_for_timeout(1500)
            for i in range(8):
                await pg.evaluate(f"(()=>{{const s=document.querySelectorAll('.itm-step')[{i}];window.scrollTo(0,s.getBoundingClientRect().top+scrollY)}})()")
                await pg.wait_for_timeout(2500)
            st=await pg.evaluate("(()=>{const e=document.querySelector('[data-itm]').__itm.engine; const s=e.stats; const d=s.dts.slice(3).sort((a,b)=>a-b), c=s.cpu.slice(3).sort((a,b)=>a-b); const q=(a,p)=>a.length?+a[Math.floor(a.length*p)].toFixed(1):null; const g=document.createElement('canvas').getContext('webgl2');const x=g&&g.getExtension('WEBGL_debug_renderer_info'); return {frames:d.length,frame_p50:q(d,.5),frame_p95:q(d,.95),js_p50:q(c,.5),js_p95:q(c,.95),dpr:s.dpr,fibres:s.frac,steps_down:s.drops,renderer:x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):'?'}})()")
            print(eng,w,h,json.dumps(st)); await b.close()
asyncio.run(main())
