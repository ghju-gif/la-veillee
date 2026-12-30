const fs=require('fs');eval(['q_story','q_engine'].map(f=>fs.readFileSync('src/'+f+'.js','utf8')).join('\n').replace(/^const /gm,'var '));
// cohérence des données
let bad=[];const ck=(c,w)=>(c||[]).forEach(k=>CLUES[k]||bad.push(w+':'+k));SCRIPT.forEach((p,i)=>{ck(p.c,i);(p.opts||[]).forEach(o=>o.c&&ck(o.c,i))});for(const s in ITW)ITW[s].forEach((q,i)=>{q.c&&ck([q.c],s+i);q.need&&ck([q.need],s+i)});
[...PHRASE.replace(/ /g,'')].forEach(l=>RUNES[l]||bad.push('rune '+l));Object.keys(RUNES).forEach(l=>PHRASE.includes(l)||bad.push('rune inutile '+l));
for(const p of SCRIPT)if(p.t==='code')for(let n=2;n<=10;n++){const S={order:[...Array(n)].map((_,i)=>'p'+i)};const L=p.fr?Object.keys(RUNES):p.frags,got=new Set(S.order.flatMap(i=>{const f=fragsOf(S,p,i);if(!f.length)bad.push('vide '+p.id+n);return f}));if(n<=L.length&&got.size!==L.length)bad.push('perdu '+p.id+' '+n)}
console.log('données',bad.length?bad:'ok');
function run(n,comp,smart,auto=1){let now=1e12;Date.now=()=>now;const S={...newGame('X'),complice:comp,auto};const T=Object.keys(TALENTS);for(let i=0;i<n;i++)addPlayer(S,'p'+i,{name:'P'+i,house:'serdaigle',talent:T[i%5]});S.order.forEach(i=>S.ready[i]=1);let k=0;
 while(S.phase!=='end'&&k++<60000){now+=400;tick(S,now);if(S.phase!=='play')continue;if(S.say&&S.say.n!==S._n){S._n=S.say.n;S._e=now+S.say.t.length*72}if(now>S._e){S.vox=1;S.spoken=S._n}
  const p=step(S);S.order.forEach(id=>{const q=S.players[id];if(Math.random()>.02)return;
   if(voting(S)&&S.votes[id]==null)act(S,q,{t:'vote',k:pick(options(S)).k});
   if(p.t==='skill'&&S.sk[id]==null)act(S,q,{t:'sk',v:Math.random()<.65?1:0});
   if(p.t==='talk')act(S,q,{t:'ok'});
   if(p.t==='code'&&S.st===1&&Math.random()<.12){if(Math.random()<.5)act(S,q,{t:'ans',x:p.ans[0]});else act(S,q,{t:'ans',x:p.kind==='sus'?pick(SK):p.kind==='choix'?pick(['1','2','3']):'111'})}
   if(p.t==='accuse'&&!S.votes[id])act(S,q,{t:'acc',w:Math.random()<smart?'loxley':pick(SK),y:Math.random()<smart?0:pick([1,2,3])});
   if(Math.random()<.02)act(S,q,{t:'talent'});if(q.role&&Math.random()<.05)act(S,q,{t:'sab'})})}
 return {S,min:(now-S.startAt)/60000,k}}
for(const n of [2,4,7,10])for(const c of [0,1]){let m=0,j=0,b=0,a=0,t=0,sc=0;for(let i=0;i<60;i++){const r=run(n,c,.6);if(r.S.phase!=='end'){b++;console.log('BLOQUÉ',r.S.i,step(r.S).t,r.S.st)}m+=r.min;j+=r.S.juste?1:0;a+=r.S.flags.aube?1:0;t+=r.S.tAcc;sc+=score(r.S).t}console.log(n,'complice',c,'min',(m/60).toFixed(0),'juste',j,'/60 aube',a,'accusation',clock(Math.round(t/60)),'score',(sc/60).toFixed(0),'bloqués',b)}
