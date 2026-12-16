import asyncio, sys, json
from playwright.async_api import async_playwright
BASE='http://127.0.0.1:8791/v/immersive/'
OUT='/home/claude/sorbents-com/public/v/immersive/stills/'
SQ=[(0,{},'sq-0'),(1,{},'sq-1'),(2,{},'sq-2'),(3,{},'sq-3'),(4,{'liquid':'oil'},'sq-4-oil'),(4,{'liquid':'water'},'sq-4-water'),(4,{'liquid':'coolant'},'sq-4-coolant'),(5,{},'sq-5'),(6,{'liquid':'oil'},'sq-6'),(7,{'liquid':'oil','explode':1},'sq-7')]
async def run(p,w,h,dsf,jobs,plain):
    b=await p.chromium.launch(args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    cx=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=dsf)
    pg=await cx.new_page()
    await pg.goto(BASE+f'capture.html?dpr={dsf}',wait_until='load'); await pg.wait_for_timeout(1500)
    for c,o,n in jobs:
        o=dict(o); o['plain']=plain
        await pg.evaluate(f"E.still({c},{json.dumps(o)})"); await pg.wait_for_timeout(300)
        await pg.evaluate(f"E.still({c},{json.dumps(o)})"); await pg.wait_for_timeout(200)
        await pg.screenshot(path=f'/tmp/itm/st-{n}.png')
    await b.close()
async def main():
    async with async_playwright() as p:
        await run(p,900,900,1,SQ,True)
        await run(p,390,844,2,[(0,{'liquid':'oil'},'poster-p')],False)
        await run(p,1440,900,1,[(0,{'liquid':'oil'},'poster-l')],False)
    from PIL import Image
    for c,o,n in SQ+[(0,0,'poster-p'),(0,0,'poster-l')]:
        im=Image.open(f'/tmp/itm/st-{n}.png').convert('RGB')
        if n.startswith('sq-4'): im=im.resize((600,600),Image.LANCZOS)
        im.save(OUT+n+'.webp',quality=80,method=6)
        import os; print(n,im.size,os.path.getsize(OUT+n+'.webp'))
asyncio.run(main())
