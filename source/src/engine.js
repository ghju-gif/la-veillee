/* ===== Moteur (tourne chez le maître) ===== */
const rnd=n=>1+Math.floor(Math.random()*n);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clone=o=>JSON.parse(JSON.stringify(o));
const sceneOf=id=>SCENES.find(s=>s.id===id);
const MAXP=10,POINTS=6;
function newGame(code){return {code,v:0,phase:'lobby',scene:null,players:{},order:[],doom:0,flags:{},done:{},reads:{},act:null,tv:{n:0},asks:[],startAt:0,sceneAt:0,end:null,priv:{}}}
const living=S=>S.order.map(i=>S.players[i]).filter(p=>!p.dead);
const ghosts=S=>S.order.map(i=>S.players[i]).filter(p=>p.dead);
const statOf=(p,s)=>(p.stats[s]||0)+(WOODS[p.wood].s===s?1:0);
const defOf=p=>10+statOf(p,'ruse');
function checkChar(c){
 if(!c||typeof c!=='object')return null;
 const str=(x,n)=>String(x||'').replace(/\s+/g,' ').trim().slice(0,n);
 const name=str(c.name,24);if(!name)return null;
 if(!Object.hasOwn(HOUSES,c.house)||!Object.hasOwn(WOODS,c.wood)||!Object.hasOwn(CORES,c.core)||!Object.hasOwn(ITEMS,c.item)||!Object.hasOwn(FEARS,c.fear))return null;
 const stats={};let t=0;for(const k in STATS){const v=Math.max(0,Math.min(3,(c.stats&&c.stats[k])|0));stats[k]=v;t+=v}
 if(t>POINTS)return null;
 const spells=[...new Set(Array.isArray(c.spells)?c.spells:[])].filter(s=>Object.hasOwn(SPELLS,s)&&!SPELLS[s].base).slice(0,3);
 if(spells.length!==3)return null;
 return {name,trait:str(c.trait,80),house:c.house,wood:c.wood,core:c.core,stats,spells,item:c.item,fear:c.fear};
}
function addPlayer(S,id,c){
 const ch=checkChar(c);if(!ch)return 'Personnage incomplet.';
 const old=S.players[id];
 if(old&&S.phase!=='lobby')return null;
 if(!old&&S.order.length>=MAXP)return 'La table est complète : dix joueurs au maximum.';
 const p={id,...ch};
 if(S.order.some(i=>i!==id&&S.players[i].name.toLowerCase()===p.name.toLowerCase()))return 'Ce nom est déjà pris à cette table.';
 p.max=14+2*statOf(p,'volonte')+(p.house==='poufsouffle'?4:0)+(S.bonusHp||0);p.hp=p.max;
 p.luck=2+(p.core==='phenix'?1:0)+(S.bonusLuck||0);p.itemUsed=false;p.dead=false;p.kills=0;
 S.players[id]=p;if(!old)S.order.push(id);return null;
}
function hurt(S,p,n){ // renvoie 'mort' | 'bezoard' | ''
 if(p.dead||n<=0)return '';
 p.hp-=n;
 if(p.hp>0)return '';
 if(p.item==='bezoard'&&!p.itemUsed){p.itemUsed=true;p.hp=1;return 'bezoard'}
 p.hp=0;p.dead=true;p.diedAt=S.scene;p.whisper=false;return 'mort';
}
const heal=(p,n)=>{if(!p.dead)p.hp=Math.min(p.max,p.hp+n)};
function applyFx(S,fx,failed){
 if(!fx)return [];const out=[];
 const h=(p,n)=>{const r=hurt(S,p,n);if(r==='mort')out.push(p.name+' meurt.');if(r==='bezoard')out.push(p.name+' avale son bézoard et survit de justesse.')};
 if(fx.doom)S.doom=Math.max(0,Math.min(13,S.doom+fx.doom));
 if(fx.dmg)(failed||[]).forEach(p=>h(p,fx.dmg));
 if(fx.dmgAll)living(S).forEach(p=>h(p,fx.dmgAll));
 if(fx.heal)living(S).forEach(p=>heal(p,fx.heal));
 if(fx.hpmax){living(S).forEach(p=>{p.max+=fx.hpmax;p.hp+=fx.hpmax});S.bonusHp=(S.bonusHp||0)+fx.hpmax}
 if(fx.luck){living(S).forEach(p=>p.luck+=fx.luck);S.bonusLuck=(S.bonusLuck||0)+fx.luck}
 if(fx.flag)S.flags[fx.flag]=1;
 return out;
}
function show(S,text,who,extra){S.act=null;S.tv={n:S.tv.n+1,text,who:who||'',...(extra||{})}}
var goScene=function(S,id){
 const sc=sceneOf(id);S.phase='play';if(!S.startAt)S.startAt=Date.now();
 S.scene=id;S.sceneAt=Date.now();S.act=null;S.priv={};
 applyFx(S,sc.enter);
 S.tv={n:S.tv.n+1,title:1};
};
/* --- Épreuves --- */
function startTest(S,t,who){
 S.priv={};
 S.act={k:'test',id:t.id,label:t.label,stat:t.stat,dc:t.dc,spell:t.spell||null,fear:t.fear||0,who,rolls:{},whispers:{},done:false};
}
function testMod(S,p,a){
 let m=statOf(p,a.stat);
 if(p.house==='serdaigle'&&(a.stat==='savoir'||a.stat==='ruse'))m+=2;
 if(a.spell&&p.spells.includes(a.spell))m+=4;
 if(Object.values(a.whispers).includes(p.id))m+=3;
 return m;
}
function setRoll(a,r){r.tot=r.d+r.mod+(r.add||0);r.ok=r.d===20||(r.d!==1||r.add?r.tot>=a.dc:false)}
function doRoll(S,p,re){
 const a=S.act;if(!a||a.k!=='test'||a.done||!a.who.includes(p.id)||p.dead)return;
 const old=a.rolls[p.id];
 if(re){if(!old||old.ok||p.luck<1||old.re)return;p.luck--}else if(old)return;
 const r={d:rnd(20),mod:testMod(S,p,a),re:!!re,n:(old?old.n:0)+1};setRoll(a,r);a.rolls[p.id]=r;
}
function useMirror(S,p){const a=S.act;if(!a||a.k!=='test'||a.done||p.dead||p.item!=='miroir'||p.itemUsed)return;const r=a.rolls[p.id];if(!r||r.ok)return;p.itemUsed=true;r.add=10;r.n++;setRoll(a,r)}
function whisper(S,p,to){
 const a=S.act;if(!p.dead||!a||a.done)return;const t=S.players[to];if(!t||t.dead)return;
 if(a.k==='test'){if(a.who.includes(to)&&!a.rolls[to]&&!a.whispers[p.id])a.whispers[p.id]=to}
}
function closeTest(S){
 const a=S.act;if(!a||a.k!=='test'||a.done)return;
 const def=findAct(S,a.id);
 a.who.forEach(i=>{if(!a.rolls[i])doRoll(S,S.players[i])});
 const ps=a.who.map(i=>S.players[i]).filter(p=>a.rolls[p.id]);
 const ok=ps.filter(p=>a.rolls[p.id].ok),ko=ps.filter(p=>!a.rolls[p.id].ok);
 a.done=true;a.ok=ok.length*2>=ps.length;
 if(a.fear)ko.forEach(p=>S.priv[p.id]=FEARS[p.fear].t);
 if(def){const r=a.ok?def.ok:def.ko;a.text=r.t;
  let notes=applyFx(S,r.fx,ko);
  if(a.ok&&ko.length&&def.ko.fx.dmg)notes=notes.concat(applyFx(S,{dmg:Math.ceil(def.ko.fx.dmg/2)},ko));
  a.notes=notes;S.done[a.id]=1}
 else a.text='';
}
function findAct(S,id){const sc=sceneOf(S.scene);return sc&&sc.acts.find(x=>x.id===id)}
/* --- Votes --- */
function startVote(S,v){S.priv={};S.act={k:'vote',id:v.id,q:v.q,opts:v.opts.map((o,i)=>({i,l:o.l,s:o.s||''})).filter(o=>!v.opts[o.i].iff||S.flags[v.opts[o.i].iff]),votes:{},done:false}}
function closeVote(S,i){
 const a=S.act;if(!a||a.k!=='vote'||a.done)return;
 const v=findAct(S,a.id);a.done=true;a.win=i;S.done[a.id]=1;
 if(!v){a.text='';return}
 const o=v.opts[i];a.text=o.t;a.notes=applyFx(S,o.fx);
 if(o.goto)S.goto=o.goto;if(o.end)S.nextEnd=o.end;
}
function voteLead(a){const c={};a.opts.forEach(o=>c[o.i]=0);Object.values(a.votes).forEach(v=>c[v]++);let b=a.opts[0].i;a.opts.forEach(o=>{if(c[o.i]>c[b])b=o.i});return {c,b,tie:a.opts.filter(o=>c[o.i]===c[b]).length>1}}
/* --- Combat --- */
function startFight(S,f){
 const n=living(S).length,foes=[];let k=0;
 f.foes.forEach(([t,mult,unless])=>{
  if(unless&&S.flags[unless])return;const b=FOES[t];
  const cnt=b.boss?1:Math.max(1,Math.round(n*mult));
  for(let i=0;i<cnt;i++){let hp=b.boss?16+7*n:b.hp,def=b.def;
   if(t==='bella'&&S.flags.regulus){hp=Math.round(hp*.75);def--}
   foes.push({id:'f'+(k++),t,n:cnt>1?b.n+' '+['I','II','III','IV','V','VI','VII','VIII','IX','X'][i]:b.n,hp,max:hp,def,weak:0,skip:0})}});
 S.priv={};S.act={k:'fight',id:f.id,label:f.label,bell:!!f.bell,round:1,foes,choices:{},events:[],ev:0,done:false};
}
const mySpells=p=>['stupefix','protego',...p.spells,'impardonnable'];
function needsTarget(sp){return sp.kind==='atk'||sp.kind==='foe'?'foe':sp.kind==='ally'?'ally':null}
function setChoice(S,p,c){
 const a=S.act;if(!a||a.k!=='fight'||a.done||!c)return;
 if(p.dead){
  if(c.g==='hanter'&&a.foes.some(f=>f.id===c.to&&f.hp>0))a.choices[p.id]={g:'hanter',to:c.to};
  if(c.g==='murmure'&&S.players[c.to]&&!S.players[c.to].dead)a.choices[p.id]={g:'murmure',to:c.to};
  return}
 if(c.item){const it=p.item;if(p.itemUsed||c.item!==it)return;
  if(it==='dictame'&&S.players[c.to]&&!S.players[c.to].dead)a.choices[p.id]={item:it,to:c.to};
  if(it==='poudre')a.choices[p.id]={item:it};return}
 if(!mySpells(p).includes(c.sp))return;const t=needsTarget(SPELLS[c.sp]);
 if(t==='foe'&&!a.foes.some(f=>f.id===c.to&&f.hp>0))return;
 if(t==='ally'&&(!S.players[c.to]||S.players[c.to].dead))return;
 a.choices[p.id]={sp:c.sp,to:t?c.to:null};
}
function resolveRound(S){
 const a=S.act;if(!a||a.k!=='fight'||a.done)return;
 const ev=[],P=S.players,snap=()=>{const h={};S.order.forEach(i=>h[i]=P[i].hp);a.foes.forEach(f=>h[f.id]=f.hp);return h};
 const start=snap();
 const say=(t,c)=>ev.push({t,c:c||'',hp:snap(),doom:S.doom});
 const up=()=>a.foes.filter(f=>f.hp>0);
 const shield={},whis={};let maxima=false,hitAll=0,dark=0;
 const get=p=>a.choices[p.id]||(p.dead?null:{sp:'protego',auto:1});
 const foe=id=>a.foes.find(f=>f.id===id&&f.hp>0)||pick(up());
 ghosts(S).forEach(p=>{const c=get(p);if(!c)return;
  if(c.g==='hanter'){const f=foe(c.to);if(f){f.weak+=4;say(`Le fantôme de ${p.name} traverse ${f.n}, qui frissonne.`,'ghost')}}
  if(c.g==='murmure'&&P[c.to]&&!P[c.to].dead){whis[c.to]=(whis[c.to]||0)+3;say(`${p.name} murmure à l'oreille de ${P[c.to].name}.`,'ghost')}});
 const L=living(S),rank=c=>c.item?0:({self:1,all:1,foe:2,ally:3,atk:4})[SPELLS[c.sp].kind];
 const q=L.map(p=>({p,c:get(p)})).sort((x,y)=>rank(x.c)-rank(y.c));
 for(const {p,c} of q){
  if(c.item){if(p.itemUsed)continue;p.itemUsed=true;
   if(c.item==='poudre'){dark=5;say(`${p.name} brise la poudre d'obscurité : la nuit tombe d'un bloc.`,'cast')}
   else{const t=P[c.to];heal(t,10);say(`${p.name} verse le dictame sur ${t===p?'ses plaies':t.name} : +10 PV.`,'heal')}continue}
  const s=SPELLS[c.sp];
  if(c.sp==='protego'){shield[p.id]=1;if(!c.auto)say(`${p.name} lève un bouclier.`,'cast');else say(`${p.name} hésite et se protège.`,'cast');continue}
  if(c.sp==='maxima'){maxima=true;say(`${p.name} déploie Protego Maxima sur le groupe.`,'cast');continue}
  if(c.sp==='revelio'){hitAll=2;say(`${p.name} : Revelio ! Les ennemis se découpent dans la nuit.`,'cast');continue}
  if(c.sp==='episkey'){const t=P[c.to]&&!P[c.to].dead?P[c.to]:p,n=rnd(6)+2+statOf(p,'savoir')+(p.house==='poufsouffle'?2:0);heal(t,n);say(`${p.name} soigne ${t===p?'ses blessures':t.name} : +${n} PV.`,'heal');continue}
  if(!up().length)continue;
  const f=foe(c.to);
  if(c.sp==='finite'){f.def-=f.open?0:3;f.open=1;say(`${p.name} défait les protections de ${f.n}.`,'cast');continue}
  if(c.sp==='legilimens'){f.weak+=4;say(`${p.name} fouille l'esprit de ${f.n}, qui vacille.`,'cast');continue}
  const d=rnd(20),hit=d+(s.st?statOf(p,s.st):0)+(s.mal?-s.mal:0)+(p.core==='licorne'?1:0)+2+hitAll+(whis[p.id]||0);
  const crit=d===20||(p.house==='serpentard'&&d>=18);
  if(!s.dark&&d!==20&&(d===1||hit<f.def)){say(`${p.name} : ${s.n}... ${f.n} esquive.`,'miss');continue}
  let n=0;
  if(s.die){n=rnd(s.die)+s.plus+(p.core==='dragon'?1:0)+(S.flags.maugrey?1:0)+(p.house==='gryffondor'&&p.hp*2<=p.max?3:0);
   if(s.vs&&FOES[f.t].tags.includes(s.vs))n*=2;if(crit)n*=2;f.hp=Math.max(0,f.hp-n)}
  if(s.fx==='weak')f.weak+=4;
  if(s.fx==='skip'){if(FOES[f.t].boss)f.weak+=4;else f.skip=1}
  if(s.dark)S.doom=Math.min(13,S.doom+1);
  if(!f.hp)p.kills++;
  say(s.die?`${p.name} : ${s.n} ! ${crit&&!s.dark?'Coup critique ! ':''}${f.n} perd ${n} PV${f.hp?'':' et tombe'}.${s.dark?' La cloche a entendu.':''}`:`${p.name} : ${s.n} ! ${f.n} se fige.`,s.dark?'dark':crit?'crit':'hit');
 }
 const N=L.length;
 for(const f of up()){
  const b=FOES[f.t];
  if(f.skip){f.skip=0;say(`${f.n} ne peut pas bouger.`,'miss');continue}
  const times=b.boss?(N>=8?3:N>=5?2:1):1;const w=f.weak;f.weak=0;
  for(let i=0;i<times;i++){
   const T=living(S);if(!T.length)break;const p=pick(T);
   const d=rnd(20),df=defOf(p)+(shield[p.id]?5:0);
   if(d!==20&&(d===1||d+b.atk-w-dark<df)){say(`${f.n} manque ${p.name}.`,'miss');continue}
   let n=rnd(b.dmg[0])+b.dmg[1];if(maxima)n-=2;if(shield[p.id])n=Math.ceil(n/2);n=Math.max(1,n);
   const r=hurt(S,p,n);
   say(`${f.n} touche ${p.name} : -${n} PV.${r==='bezoard'?' Un bézoard, avalé de justesse.':''}`,'foe');
   if(r==='mort')say(`${p.name} ne se relève pas.`,'death');
  }
 }
 a.choices={};
 if(!up().length){a.done=true;a.won=true;const def=findAct(S,a.id);a.text=def?def.win.t:'';say('Le combat est gagné.','win');applyFx(S,def&&def.win.fx);S.done[a.id]=1}
 else if(!living(S).length){a.done=true;a.won=false;S.nextEnd='morts';a.text='Plus personne ne tient debout. La cloche, elle, continue.'}
 else{if(a.bell){S.doom=Math.min(13,S.doom+1);say(`La cloche sonne. Coup ${S.doom} sur treize.`,'bell')}a.round++}
 a.events=ev;a.start=start;a.ev++;
 return ev;
}
function stopFight(S){const a=S.act;if(!a||a.k!=='fight')return;a.done=true;a.won=true;a.events=[];const d=findAct(S,a.id);a.text=d.win.t;applyFx(S,d.win.fx);S.done[a.id]=1}
function finish(S,id){S.phase='end';S.end=id;S.endAt=Date.now();S.act=null;S.tv={n:S.tv.n+1,end:0}}
function endPages(S){
 const E=ENDINGS[S.end];
 const c=(S.end==='morts'?[]:CODAS.filter(c=>(c.iff&&S.flags[c.iff])||(c.not&&!S.flags[c.not]))).map(c=>c.t);
 if(S.end==='treize')c.length=0;
 return [...E.t,...c,'*'];
}
