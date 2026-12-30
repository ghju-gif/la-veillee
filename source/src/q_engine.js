/* ===== Meurtre au niveau neuf : moteur ===== */
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const MAXP=10;
const newGame=code=>({code,v:0,phase:'lobby',players:{},order:[],i:0,st:0,time:0,flags:{},clues:[],asked:{},votes:{},sk:{},priv:{},duel:0,ready:{},complice:0,auto:1,deal:Math.random()});
const step=S=>SCRIPT[S.i]||SCRIPT[SCRIPT.length-1];
const clock=t=>{t=Math.min(360,t);return `${Math.floor(t/60)} h ${String(t%60).padStart(2,'0')}`};
const chap=S=>{let c=0;for(let k=0;k<=S.i&&k<SCRIPT.length;k++)if(SCRIPT[k].ch)c=SCRIPT[k].ch;return c};
const objective=S=>{let o='';for(let k=0;k<=S.i&&k<SCRIPT.length;k++)if(SCRIPT[k].o)o=SCRIPT[k].o;return o};
const find=(S,c)=>{(c||[]).forEach(k=>{if(!S.clues.includes(k)){S.clues.push(k);S.fresh=(S.fresh||[]).concat(k)}})};
function addPlayer(S,id,c){
 if(!c||typeof c!=='object')return 'Personnage incomplet.';
 const name=String(c.name||'').replace(/\s+/g,' ').trim().slice(0,24);
 if(!name||!Object.hasOwn(HOUSES,c.house)||!Object.hasOwn(TALENTS,c.talent))return 'Personnage incomplet.';
 const old=S.players[id];if(old&&S.phase!=='lobby')return null;
 if(!old&&S.order.length>=MAXP)return 'La table est complète : dix joueurs au maximum.';
 if(S.order.some(i=>i!==id&&S.players[i].name.toLowerCase()===name.toLowerCase()))return 'Ce nom est déjà pris à cette table.';
 S.players[id]={id,name,house:c.house,talent:c.talent,used:0,skill:0,solved:0,minor:0,good:0};if(!old)S.order.push(id);
 if(S.phase==='play'){const u=S.order.map(i=>S.players[i].mission);S.players[id].mission=Object.keys(MISSIONS).find(m=>!u.includes(m))||'enigme'}
 return null}
function begin(S){
 const m=shuf(Object.keys(MISSIONS));S.order.forEach((i,k)=>S.players[i].mission=m[k%m.length]);
 if(S.complice&&S.order.length>3){const p=S.players[pick(S.order)];p.role='complice';p.sab=2}else S.complice=0;
 S.phase='play';S.startAt=Date.now();S.i=0;enter(S)}
function enter(S){S.st=0;S.votes={};S.sk={};S.res=null;S.priv={};S.hint=0;S.bad=[];S.cd=null;S.fresh=[];S.ok={};S.sub=0;S.log=null}
function say(S,t,w){S.say={n:((S.say&&S.say.n)||0)+1,t:t||'',w:w||''}}
const lab=l=>SCRIPT.findIndex(p=>p.lab===l);
const iAcc=()=>SCRIPT.findIndex(p=>p.ch===6);
/* morceaux d'énigme répartis entre les téléphones */
function fragsOf(S,p,pid){
 let L=p.frags;if(p.fr==='runes')L=Object.keys(RUNES);
 const n=S.order.length||1,k=S.order.indexOf(pid);if(k<0)return [];
 const off=(SCRIPT.indexOf(p)*3)%n,j=(k+off)%n;
 const r=L.filter((_,x)=>x%n===j);return r.length?r:[L[j%L.length]]}
const norm=(p,x)=>{x=String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();if(p.kind==='heure')return x.replace(/\D/g,'');if(p.kind==='deux')return [...x.replace(/\D/g,'')].sort().join('');if(p.kind==='mot')return x.replace(/[^A-Z]/g,'');return x.toLowerCase()};
const qsOf=(S,s)=>ITW[s].map((q,i)=>({...q,i})).filter(q=>!(S.asked[s]||[]).includes(q.i)&&(!q.need||S.clues.includes(q.need))&&(q.after==null||(S.asked[s]||[]).includes(q.after)));
const picks=S=>SK.filter(s=>qsOf(S,s).length&&!(s==='brume'&&S.flags.mort)&&!(s==='rookwood'&&S.flags.marche));
function options(S){const p=step(S);
 if(p.t==='choice')return p.opts.map((o,i)=>({k:String(i),l:o.l,s:o.s})).filter(o=>!p.opts[o.k].iff||p.opts[o.k].iff(S));
 if(p.t==='pick')return picks(S).map(s=>({k:s,l:SUS[s].n,s:SUS[s].r+((S.asked[s]||[]).length?' · déjà interrogé':'')}));
 if(p.t==='itw'&&S.itw)return qsOf(S,S.itw.s).map(q=>({k:String(q.i),l:q.q,s:q.need?'Grâce à vos preuves':''}));
 if(p.t==='comp')return S.order.map(i=>({k:i,l:S.players[i].name,s:''}));
 return []}
const voting=S=>{const p=step(S);return S.phase==='play'&&((['choice','pick','comp'].includes(p.t)&&S.st===1)||(p.t==='itw'&&S.st===1))};
function tally(S){const o=options(S),c={};o.forEach(x=>c[x.k]=0);S.order.forEach(i=>{const v=S.votes[i];if(v!=null&&v in c)c[v]++});const m=Math.max(0,...Object.values(c));return {c,top:o.filter(x=>c[x.k]===m).map(x=>x.k),m}}
/* ----- actions des joueurs ----- */
function act(S,p,a){
 const s=step(S),play=S.phase==='play';
 if(a.t==='ready'&&!play){S.ready[p.id]=a.v?1:0;return}
 if(!play)return;
 if(a.t==='ok'){S.ok[p.id]=1;return}
 if(a.t==='vote'&&voting(S)&&options(S).some(o=>o.k===a.k)&&!(s.t==='comp'&&a.k===p.id)){S.votes[p.id]=a.k;return}
 if(a.t==='sk'&&s.t==='skill'&&S.st===1&&S.sk[p.id]==null){S.sk[p.id]=a.v===2?2:a.v?1:0;if(a.v===1)p.skill++;return}
 if(a.t==='ans'&&s.t==='code'&&S.st===1){const x=norm(s,a.x);if(!x)return 'Écrivez une réponse.';
  if(s.ans.includes(x)){p.solved++;S.solver=p.name;S.st=2;return}
  const g=s.kind==='choix'?s.opts[+x]:s.kind==='sus'?(SUS[x]||{}).n:String(a.x).slice(0,16);
  if(S.bad.some(b=>b.x===x))return 'Déjà essayé : ce n\'est pas cela.';S.bad.push({x,g,n:p.name});S.time+=5;return 'Ce n\'est pas cela. Cinq minutes perdues.'}
 if(a.t==='hint'&&s.t==='code'&&S.st===1){if(S.hint<s.h.length){S.hint++;S.time+=10}return}
 if(a.t==='sab'&&p.role==='complice'&&p.sab>0&&['code','itw','pick','talk'].includes(s.t)&&S.i<iAcc()){p.sab--;S.time+=15;S.alert={n:((S.alert&&S.alert.n)||0)+1,t:'Quelqu\'un a déplacé des pièces du dossier. Quinze minutes perdues à tout remettre en ordre.'};return}
 if(a.t==='talent'&&!p.used){
  if(p.talent==='temps'){p.used=1;S.time=Math.max(0,S.time-20);S.alert={n:((S.alert&&S.alert.n)||0)+1,t:p.name+' retourne un petit sablier. La nuit recule de vingt minutes.'}}
  else if(p.talent==='parleur'&&s.t==='itw'){p.used=1;S.itw.left++;S.alert={n:((S.alert&&S.alert.n)||0)+1,t:p.name+' obtient une question de plus.'}}
  else if(p.talent==='briseur'&&s.t==='code'&&S.st===1){p.used=1;S.priv[p.id]=s.h[Math.min(S.hint,s.h.length-1)]}
  else if(p.talent==='legilimens'&&s.t==='itw'&&S.st===2&&S.log){p.used=1;S.priv[p.id]=ITW[S.itw.s][S.log.i].lie?'Cette réponse est un mensonge. À vous de décider si vous le dites aux autres.':'Cette réponse est sincère. À vous de décider si vous le dites aux autres.'}
  else return 'Ce n\'est pas le bon moment pour ce talent.';return}
 if(a.t==='acc'&&s.t==='accuse'&&S.st===1&&SUS[a.w]&&WHY[a.y]){S.votes[p.id]={w:a.w,y:+a.y};return}
}
/* ----- déroulé : renvoie true si l'état a changé ----- */
function tick(S,now){
 const d=S.dir||(S.dir={at:now,seen:now});
 if(S.paused){d.at+=now-d.seen;if(d.all)d.all+=now-d.seen;d.seen=now;return false}d.seen=now;
 if(S.phase==='lobby'){const all=S.order.length>=2&&S.order.every(i=>S.ready[i]);if(S.auto&&all){if(!d.all){d.all=now;S.cd={n:1,s:5};return true}if(now-d.all>5000){d.all=0;d.at=now;begin(S);return true}}else if(d.all){d.all=0;S.cd=null;return true}return false}
 if(S.phase!=='play')return false;
 const p=step(S),el=now-d.at,skip=d.skip;
 const to=(st,cd)=>{S.st=st;d.at=now;d.all=0;d.sp=0;d.skip=0;S.cd=cd&&S.auto?{n:((S.cd&&S.cd.n)||0)+1,s:cd}:null;return true};
 const next=()=>{d.skip=0;S.i++;enter(S);d.at=now;d.all=0;d.sp=0;d.rd=0;return true};
 const read=()=>{if(skip)return true;if(!S.auto)return false;const L=(S.say.t||'').length;if(S.spoken===S.say.n){if(!d.sp)d.sp=now;return now-d.sp>1500}return el>(S.vox?L*130+9000:L*68+3200)};
 const all=(n,ms)=>{if(n>=S.order.length){if(!d.all)d.all=now;return now-d.all>ms}d.all=0;return false};
 if(p.iff&&!p.iff(S))return next();
 if(S.time>=360&&!S.flags.aube&&S.i<lab('aube')&&S.st===0){S.flags.aube=1;S.i=lab('aube');enter(S);d.at=now;return true}
 const text=()=>p.xf?p.xf(S):p.x;
 const nv=S.order.filter(i=>S.votes[i]!=null).length;
 switch(p.t){
 case'title':case'card':case'say':case'rules':case'recap':case'verdict':case'proofs':
  if(!S.st){if(p.ch>1&&p.ch<6)S.time+=20;find(S,p.c);if(p.fx==='fuite')S.flags.fuite=1;
   say(S,p.t==='title'?p.x+'. '+p.s:p.t==='card'?`Chapitre ${p.ch}. ${CH[p.ch]}. Votre objectif : ${p.o}`:p.t==='recap'?'Faisons le point. '+p.k.join(' ')+' '+p.q:p.t==='verdict'?`Le groupe accuse ${SUS[S.accuse].n}.`:p.t==='proofs'?PROOFS.map(x=>x[1]).join(' '):text(),p.w);return to(1)}
  return el>(p.t==='say'?1500:4500)&&read()||skip?next():false;
 case'sus':if(!S.st){const s=SUS[SK[S.sub]];say(S,`${s.n}. ${s.r}. ${s.d}`);return to(1)}if(read()){if(++S.sub>=SK.length)return next();S.ok={};return to(0)}if(all(S.order.filter(i=>S.ok[i]).length,500)){d.skip=1}return false;
 case'intro':case'secret':if(!S.st){find(S,p.c);const L=p.eq?S.order.map(i=>S.players[i].name+', '+TALENTS[S.players[i].talent].n+'.'):(p.c3||[]).map(c=>c[0]+' : '+c[1]);say(S,p.t==='secret'?p.x:p.h+'. '+p.x+' '+L.join(' '));return to(1)}
  {const k=S.order.filter(i=>S.ok[i]).length;if(skip||all(k,700))return next();if(!S.auto)return false;
   if(p.t==='secret')return el>90000?next():false;
   if(read()&&!d.rd)d.rd=now;if(d.rd&&now-d.rd>25000){d.rd=0;return next()}return false}
 case'talk':if(!S.st){say(S,p.x);return to(1,p.s)}if(skip||all(S.order.filter(i=>S.ok[i]).length,800)||(S.auto&&el>p.s*1000))return next();return false;
 case'skill':
  if(!S.st){say(S,`${p.l}. ${p.g}`);return to(1,75)}
  if(S.st===1){const r=S.order.filter(i=>S.sk[i]!=null).length;if(skip||all(r,1200)||(S.auto&&el>75000)){const v=S.order.map(i=>S.sk[i]).filter(x=>x!==2),w=v.filter(x=>x===1).length,ok=v.length?w*2>=v.length:true;S.res={ok,w,n:v.length,t:ok?p.ok:p.ko};if(ok){if(p.f)S.flags[p.f]=1;if(p.duel)S.duel++}else if(p.m)S.time+=p.m;find(S,p.c);say(S,(ok?'Réussi. ':'Raté. ')+S.res.t);return to(2)}return false}
  return read()?next():false;
 case'code':
  if(!S.st){S.solver=null;say(S,`${p.l}. ${p.g} ${p.q}`);return to(1)}
  if(S.st===1){if(skip||(S.auto&&el>480000)){S.st=2;S.solver=null;S.time+=20;d.skip=0;return true}
   if(S.auto&&S.hint<p.h.length&&el>[170000,320000][S.hint]){S.hint++;say(S,'Un indice. '+p.h[S.hint-1]);return true}return false}
  if(S.st===2){S.time+=15;S.res={ok:!!S.solver,t:p.r};find(S,p.c);say(S,(S.solver?'Bien vu. ':'La réponse était : '+p.sol+'. ')+p.r);return to(3)}
  return read()?next():false;
 case'choice':case'pick':case'comp':
  if(!S.st){if(p.t==='pick'){if(!picks(S).length){S.i++;return next()}say(S,'Qui voulez-vous interroger ?')}else say(S,p.q);return to(1,75)}
  if(S.st===1){let w=S.force;S.force=null;if(w==null&&S.auto&&((nv&&all(nv,3000))||el>75000))w=pick(tally(S).top);if(w==null)return false;return decide(S,w,to,next)}
  return read()?next():false;
 case'itw':
  if(!S.itw)return next();
  if(!S.st){const s=SUS[S.itw.s];if(!S.itw.on){S.itw.on=1;say(S,`${s.n} s'assoit en face de vous. Choisissez une question.`)}return to(1,50)}
  if(S.st===1){let w=S.force;S.force=null;if(w==null&&S.auto&&((nv&&all(nv,1800))||el>50000))w=pick(tally(S).top);if(w==null){if(skip){d.skip=0;S.itw=null;return next()}return false}return decide(S,w,to,next)}
  if(read()){if(S.itw.left<1||!qsOf(S,S.itw.s).length){S.itw=null;return next()}S.votes={};S.priv={};S.log=null;S.fresh=[];return to(0)}return false;
 case'accuse':
  if(!S.st){S.tAcc=S.time;say(S,'Sur votre téléphone, choisissez le coupable et son mobile. Votre bulletin est secret.');return to(1,180)}
  if(skip||all(nv,1500)||(S.auto&&el>180000&&nv)){const T={},Y={};S.order.forEach(i=>{const v=S.votes[i],q=S.players[i];if(!v)return;q.good=(v.w==='loxley'?1:0)+(v.y===0?1:0);const k=q.role==='complice'?(S.unmask?0:2):1;T[v.w]=(T[v.w]||0)+k;Y[v.y]=(Y[v.y]||0)+k});
   const top=o=>{const e=Object.entries(o),m=Math.max(0,...e.map(x=>x[1]));return pick(e.filter(x=>x[1]===m).map(x=>x[0]))};S.accuse=S.force||top(T)||'croupton';S.force=null;S.mobile=+(top(Y)||0);S.juste=S.accuse==='loxley';S.bal={...S.votes};return next()}return false;
 case'bilan':if(!S.st){S.phase='end';S.endAt=Date.now();S.cd=null;say(S,S.juste?'Affaire résolue.':'L\'enquête est close.');return true}return false}
 return false}
function decide(S,w,to,next){
 const p=step(S);w=String(w);const o=options(S).find(x=>x.k===w);if(!o)return false;
 if(p.t!=='comp'&&!p.intro)S.order.forEach(i=>{if(S.votes[i]!=null&&S.votes[i]!==w)S.players[i].minor++});
 if(p.t==='pick'){S.itw={s:w,left:4};S.time+=20;return next()}
 if(p.t==='itw'){const q=ITW[S.itw.s][+w];(S.asked[S.itw.s]=S.asked[S.itw.s]||[]).push(+w);S.itw.left--;S.log={i:+w,q:q.q,a:q.a};S.fresh=[];if(q.c)find(S,[q.c]);say(S,q.a,SUS[S.itw.s].n);return to(2)}
 if(p.t==='comp'){const c=S.order.find(i=>S.players[i].role==='complice');S.unmask=w===c;S.res={l:S.players[w].name,t:S.unmask?`Démasqué ! ${S.players[w].name} travaillait pour le tueur. Son bulletin ne comptera pas.`:`${S.players[w].name} jure son innocence. Le vrai complice sourit, quelque part à cette table, et son bulletin comptera double.`};say(S,S.res.t);return to(2)}
 const x=p.opts[+w];x.fx&&x.fx(S);find(S,x.c);if(x.go==='plus')S.flags.plus=1;S.res={l:x.l,t:x.r};if(x.to){if(x.to==='secret')S.flags.court=1;S.i=lab(x.to)-1}if(!x.r)return next();say(S,x.r);return to(2)}
function score(S){
 const L=[['Coupable identifié',S.juste?35:0,35],['Mobile compris',S.mobile===0?15:0,15],['Séraphine arrêtée au duel',S.duel>=2?15:0,15],['Hector sauvé',S.flags.brume?10:0,10],['Liste des familles protégée',S.flags.arrete?10:0,10],['Rapidité',Math.max(0,Math.min(15,Math.round((360-(S.tAcc??360))/4))),15]];
 return {L,t:L.reduce((a,x)=>a+x[1],0)}}
const rang=t=>t>=85?'Aurors d\'élite':t>=65?'Fins limiers':t>=40?'Recrues prometteuses':'Survivants, et c\'est déjà bien';
