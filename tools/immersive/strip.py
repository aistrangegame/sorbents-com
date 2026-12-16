import asyncio, sys, json
from playwright.async_api import async_playwright
BASE='http://127.0.0.1:8791/v/immersive/'
async def main():
    w,h=int(sys.argv[1]),int(sys.argv[2]); seq=json.loads(sys.argv[3]); out=sys.argv[4]
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        cx=await b.new_context(viewport={'width':w,'height':h}); pg=await cx.new_page()
        await pg.goto(BASE+'capture.html?dpr=1',wait_until='load'); await pg.wait_for_timeout(1500)
        await pg.evaluate("E.stop(); E.setChapter(0,true)")
        n=0
        for item in seq:
            if 'js' in item: await pg.evaluate(item['js'])
            await pg.evaluate(f"E.advance({item.get('t',0)})"); await pg.wait_for_timeout(200); await pg.evaluate("E.advance(0)"); await pg.wait_for_timeout(150)
            await pg.screenshot(path=f"{out}-{n}.png"); n+=1
        await b.close()
asyncio.run(main())
