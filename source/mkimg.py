import asyncio
from playwright.async_api import async_playwright
I='''<body style="margin:0;background:#101418"><svg viewBox="0 0 512 512" width="512" height="512"><rect width="512" height="512" fill="#101418"/><circle cx="256" cy="236" r="150" fill="#f0a868" opacity=".16"/><circle cx="256" cy="236" r="104" fill="#f0a868" opacity=".2"/><path d="M256 120c40 52 44 72 44 92a44 44 0 0 1-88 0c0-20 4-40 44-92z" fill="#ffd9a3"/><path d="M256 176c18 26 20 34 20 44a20 20 0 0 1-40 0c0-10 2-18 20-44z" fill="#f0a868"/><path d="M256 262v22" stroke="#efece3" stroke-width="7"/><path d="M214 288q42-16 84 0v112h-84z" fill="#efece3"/><path d="M168 400h176" stroke="#efece3" stroke-width="16" stroke-linecap="round"/></svg>'''
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(args=['--no-sandbox'])
  for n in(180,192,512):
   p=await b.new_page(viewport={'width':n,'height':n});await p.set_content(I.replace('width="512" height="512"><rect',f'width="{n}" height="{n}"><rect'));await p.screenshot(path=f'site/icone-{n}.png');await p.close()
  for u,bg,o,cl in(('enquete.html','atrium','enquete','Stage2'),('glas.html','village','glas','Stage')):
   p=await b.new_page(viewport={'width':1000,'height':500});await p.goto('http://localhost:9000/'+u);await p.evaluate(f"document.body.innerHTML='<canvas id=q style=\"position:fixed;inset:0;width:100%;height:100%\"></canvas>';const s=new {cl}(document.querySelector('#q'));s.bg='{bg}';s.make()");await p.wait_for_timeout(1200);await p.screenshot(path=f'site/couv-{o}.jpg',type='jpeg',quality=80);await p.close()
  await b.close()
asyncio.run(main())
