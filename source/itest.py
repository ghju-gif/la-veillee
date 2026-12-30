import asyncio
from playwright.async_api import async_playwright
er=[]
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(args=['--no-sandbox']);U='http://localhost:9000/'
  async def page(w,h,u,m=False):
   c=await b.new_context(viewport={'width':w,'height':h},locale='fr-FR',has_touch=m);await c.add_init_script("window.__BROKERS=['ws://localhost:9001'];");p=await c.new_page();p.on('pageerror',lambda e:er.append(u[-14:]+str(e)[:250]));p.on('dialog',lambda d:asyncio.create_task(d.accept()));await p.goto(u);return p
  g=await page(1600,900,U+'enquete.html');await g.click('text=Jouer sans maître');k=await g.evaluate('__S().code');await g.frame_locator('#ov iframe').locator('#tstart').click();P=[]
  for i in range(5):
   p=await page(390,800,U+'enquete.html#j-'+k,True);P.append(p);await p.click('text=Au hasard');await p.locator('.op').nth(i).click();await p.click("text=Rejoindre l'enquête");await p.click('text=Prêt à enquêter')
  await g.wait_for_timeout(6500);n=0;seen=set()
  for t in range(150):
   s=await g.evaluate("(()=>{const S=__S();return [step(S).t,S.i,S.st,S.sub]})()")
   key=str(s)
   if s[0]=='card' and s[1]>10:break
   if key not in seen and s[2]>=1:
    seen.add(key);await g.wait_for_timeout(2300);await g.screenshot(path=f'o2/e{n:02d}.png');await P[0].screenshot(path=f'o2/f{n:02d}.png',full_page=True);n+=1
   for p in P:
    try:
     if s[0]=='choice':await p.locator('[data-a=vote]').first.click(timeout=400)
     elif s[0]=='secret':
      if await p.locator('[data-a=show]').count():
       await p.click('[data-a=show]',timeout=400)
       if p is P[0]:await p.screenshot(path='o2/secret.png')
      await p.click('[data-a=ok]',timeout=400)
     elif await p.locator('[data-a=ok]').count():await p.click('[data-a=ok]',timeout=400)
    except Exception as e:pass
   try:
    if s[0] in('title','say'):await P[1].click('[data-a=skip]',timeout=300)
   except Exception:pass
   await g.wait_for_timeout(300)
  print('pages',n,s)
  await P[1].click('[data-a=pause]');await P[0].wait_for_timeout(700)
  await g.evaluate("(()=>{const S=__S();find(S,Object.keys(CLUES).slice(0,20));S.asked={ombrage:[0,1],croupton:[0,1,2]}})()");await P[2].click('[data-a=pause]');await P[2].click('[data-a=pause]');await P[0].wait_for_timeout(900)
  q=P[0];await q.click('[data-x=d]');await q.screenshot(path='o2/d0.png');print('hauteur liste',await q.evaluate('document.documentElement.scrollHeight'))
  await q.locator('.ch button').nth(1).click();await q.screenshot(path='o2/d1.png');await q.locator('.li').first.click();await q.click('text=Marquer important');await q.wait_for_timeout(200);await q.screenshot(path='o2/d2.png');await q.click('text=Suivant');await q.click('text=Tous les indices')
  await q.click('.rb >> text=Suspects');await q.screenshot(path='o2/d3.png');await q.locator('.su2').first.click();await q.click('[data-x="croupton|2"]');await q.wait_for_timeout(200);await q.screenshot(path='o2/d4.png');await q.click('.rb >> text=Heures');await q.screenshot(path='o2/d5.png');await q.click('.rb >> text=Histoire');await q.screenshot(path='o2/d6.png')
  g=await page(1600,900,U+'glas.html');await g.click('text=Jouer sans maître');k=await g.evaluate('__S().code');await g.frame_locator('#ov iframe').locator('#tstart').click();P=[]
  for i,a in enumerate(['Duelliste','Soigneur','Stratège','Gardien']):
   p=await page(390,800,U+'glas.html#j-'+k,True);P.append(p);await p.wait_for_selector('.wz');await p.click('text='+a)
   for s in range(5):await p.click('text=Continuer')
   await p.click('text=Rejoindre la table');await p.click('text=Prêt à jouer')
  await g.wait_for_timeout(7000);last=None;m=0
  for t in range(60):
   s=await g.evaluate("(()=>{const S=__S();return [S.scene,S.tv.n]})()")
   if s[0]!='intro':break
   if s!=last:last=s;await g.wait_for_timeout(3200);await g.screenshot(path=f'o2/g{m}.png');await P[0].screenshot(path=f'o2/h{m}.png',full_page=True);m+=1
   try:await P[1].click('[data-a=skip]',timeout=500)
   except Exception:pass
   await g.wait_for_timeout(500)
  print('glas',m,s);await P[0].click("text=L'histoire jusqu'ici");await P[0].screenshot(path='o2/hh.png',full_page=True)
  print('erreurs',er);await b.close()
asyncio.run(main())
