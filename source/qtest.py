import asyncio,random,time,sys
from playwright.async_api import async_playwright
N=int(sys.argv[1]);AUTO=sys.argv[2]=='auto';COMP=len(sys.argv)>3
errs=[]
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(args=['--no-sandbox'])
  async def page(w,h,url,mob=False):
   c=await b.new_context(viewport={'width':w,'height':h},locale='fr-FR',has_touch=mob);await c.add_init_script("window.__BROKERS=['ws://localhost:9001'];");p=await c.new_page()
   p.on('pageerror',lambda e:errs.append(url[-9:]+' '+str(e)[:300]));p.on('dialog',lambda d:asyncio.create_task(d.accept()));await p.goto(url);return p
  U='http://localhost:9000/'
  g=await page(1600,900,U);await g.screenshot(path='o/home.png')
  if COMP:await g.click('#cmp')
  await g.click('text=Jouer sans maître' if AUTO else 'text=Jouer avec un maître');code=await g.evaluate('__S().code')
  if AUTO:t=g;f=g.frame_locator('#ov iframe')
  else:t=await page(1600,900,U+'#tv-'+code);f=t
  await f.locator('.lb').wait_for(timeout=9000);await f.locator('#tstart').click();ps=[]
  for i in range(N):
   p=await page(390,800,U+'#j-'+code,True);ps.append(p);await p.wait_for_selector('.wz');await p.click('text=Au hasard');await p.locator('.op').nth(i%5).click()
   if i==0:await p.screenshot(path='o/p_create.png',full_page=True)
   await p.click("text=Rejoindre l'enquête");await p.wait_for_selector('text=Vous êtes de',timeout=9000)
  await t.wait_for_timeout(600);await t.screenshot(path='o/lobby.png')
  if AUTO:
   for p in ps:await p.click('text=Prêt à enquêter')
  else:await g.click('text=Commencer')
  shots=set();t0=time.time();last='';stay=time.time()
  async def snap(k):
   if k in shots:return
   shots.add(k);await t.wait_for_timeout(1300);await t.screenshot(path=f'o/t_{k}.png');await ps[0].screenshot(path=f'o/p_{k}.png')
  while time.time()-t0<560:
   s=await g.evaluate("(()=>{const S=__S(),p=step(S);return{ph:S.phase,i:S.i,t:p.t,id:p.id||p.ch||'',k:p.k,st:S.st,time:clock(S.time),ans:p.ans&&p.ans[0],sub:S.sub,q:S.itw&&S.itw.left}})()")
   cur=f"{s['i']} {s['t']} {s['id']} {s['st']}"
   if cur!=last:stay=time.time();last=cur;print(int(time.time()-t0),s['time'],cur,flush=True)
   if time.time()-stay>200:print('LENT',cur);await t.screenshot(path='o/stuck.png');break
   if s['ph']=='end':
    await t.wait_for_timeout(1500);await t.screenshot(path='o/t_bilan.png');await ps[0].screenshot(path='o/p_bilan.png');break
   if s['ph']=='play':
    key=f"{s['t']}{s['id']}_{s['st']}"
    if s['t']!='say' or s['i'] in(9,40):await snap(key)
    if s['t']=='recap' and 'dos' not in shots:
     shots.add('dos');await ps[0].click('[data-x=d]');await ps[0].wait_for_timeout(300);await ps[0].screenshot(path='o/p_dossier.png',full_page=True);await ps[1].click('[data-x=m]');await ps[1].click('[data-a=show]');await ps[1].screenshot(path='o/p_moi.png');await ps[0].click('[data-x=a]');await ps[1].click('[data-x=a]')
    if s['st']==1 and s['t'] in('skill','code','choice','pick','itw','comp','talk','accuse'):
     for j,p in enumerate(ps):
      try:
       if s['t']=='skill' and await p.locator('.go1').count():
        await p.click('.go1',timeout=700)
        if s['k']=='trace':
         bx=await p.locator('.tc').bounding_box();G=await p.evaluate('__trace()')
         if j==0:await p.screenshot(path='o/p_trace.png')
         X=lambda q:(bx['x']+q[0]*bx['width'],bx['y']+q[1]*bx['height'])
         await p.mouse.move(*X(G[0]));await p.mouse.down()
         for q in G[1:]:await p.mouse.move(*X(q))
         await p.mouse.up();await p.wait_for_timeout(500)
        if s['k']=='memoire':
         await p.wait_for_timeout(4700);Q=await p.evaluate('__memo')
         if j==0:await p.screenshot(path='o/p_memo.png')
         for q in Q:await p.locator('.mm9 button').nth(q).click(timeout=700)
         await p.wait_for_timeout(500)
        if s['k']=='reflexe':
         for _ in range(3):
          await p.wait_for_selector('.rf.li',timeout=6000,state='attached')
          if j==0:await p.screenshot(path='o/p_reflexe.png')
          await p.evaluate("document.querySelector('.rf').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await p.wait_for_timeout(950)
       if s['t']=='code' and j==N-1:
        if s['id']=='bougie':await p.fill('#ai','23h10');await p.click('text=Répondre');await p.wait_for_timeout(500);await p.screenshot(path='o/p_faux.png')
        if await p.locator('#ai').count():await p.fill('#ai',s['ans']);await p.click('text=Répondre')
        else:await p.locator(f"[data-a=ans][data-x='{s['ans']}']").click(timeout=700)
       if s['t'] in('choice','pick','itw','comp') and not await p.locator('.op.on').count():
        o=p.locator('[data-a=vote]');n=await o.count();await o.nth(min(n-1,random.choice([0,0,1]))).click(timeout=700)
       if s['t']=='talk' and await p.locator('[data-a=ok]').count():await p.click('[data-a=ok]')
       if s['t']=='accuse' and await p.locator('[data-a=acc]').count():
        await p.click('[data-x=loxley]');await p.locator('[data-a=acy]').first.click();await p.click('[data-a=acc]')
      except Exception as e:pass
    if AUTO:
     try:await ps[1].locator('[data-a=skip]').click(timeout=250)
     except Exception:pass
    else:
     if s['t']=='say' and 'gm' not in shots:shots.add('gm');await g.screenshot(path='o/gm_say.png')
     if s['t']=='itw' and s['st']==1 and 'gmi' not in shots:shots.add('gmi');await g.screenshot(path='o/gm_itw.png',full_page=True)
     fo=g.locator('#gmain [data-a=force]');
     if await fo.count():
      try:await fo.first.click(timeout=500)
      except Exception:pass
     elif await g.locator('#gmain [data-a=next]').count() and not(s['t'] in('code','accuse','skill') and s['st']==1):
      try:await g.locator('#gmain [data-a=next]').first.click(timeout=500)
      except Exception:pass
   await t.wait_for_timeout(250)
  print('débord',await ps[0].evaluate('document.documentElement.scrollWidth-innerWidth'));await ps[0].reload();await ps[0].wait_for_selector('.ph',timeout=9000)
  print(int(time.time()-t0),'erreurs',errs);await b.close()
asyncio.run(main())
