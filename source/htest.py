import asyncio
from playwright.async_api import async_playwright
async def main():
 er=[]
 async with async_playwright() as pw:
  b=await pw.chromium.launch(args=['--no-sandbox']);U='http://localhost:9000/'
  async def ctx(w,h):
   c=await b.new_context(viewport={'width':w,'height':h});await c.add_init_script("window.__BROKERS=['ws://localhost:9001'];");p=await c.new_page();p.on('pageerror',lambda e:er.append(str(e)));await p.goto(U);return c,p
  c,p=await ctx(390,800);await p.wait_for_timeout(1500);await p.screenshot(path='o/hub_m.png',full_page=True);_,d=await ctx(1280,800);await d.screenshot(path='o/hub_d.png',full_page=True)
  for i,go,sel in((0,'text=Jouer sans maître','.wz'),(1,'text=Jouer sans maître','.wz')):
   _,h=await ctx(1200,700);await h.locator('article a').nth(i).click();await h.click(go);k=await h.evaluate('__S().code')
   _,q=await ctx(390,800);await q.fill('#c',k);await q.click('text=Rejoindre >> nth=-1');await q.wait_for_selector(sel,timeout=9000);print(k,q.url)
   _,t=await ctx(1200,700);await t.fill('#c',k);await t.click('#tv');await t.wait_for_selector('.lb',timeout=9000);print('tv',t.url,await h.frame_locator('#ov iframe').locator('.cde').inner_text())
  await p.reload();await p.wait_for_timeout(800);await c.set_offline(True);await p.reload();print('hors ligne',await p.inner_text('h1'));await p.goto(U+'enquete.html');print(await p.inner_text('h1'));print('sw',await p.evaluate("navigator.serviceWorker.controller&&1"),'err',er);await b.close()
asyncio.run(main())
