/* ===== Interface ===== */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* espaces insécables avant la ponctuation haute française */
const fr=s=>esc(s).replace(/ (?=[:;!?»%])/g,'\u00a0').replace(/« /g,'«\u00a0');
const put=(el,h)=>{if(typeof el==='string')el=$(el);if(!el||el._h===h)return false;el._h=h;el.innerHTML=h;return true};
const app=$('#app'),H={};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const f=H[b.dataset.a];if(f){f(b.dataset.x,b)}});
const btn=(a,x,l,c='',dis)=>`<button type="button" class="b ${c}" data-a="${a}" data-x="${esc(x)}" ${dis?'disabled':''}>${l}</button>`;
const ALPHA='BCDFGHJKLMNPQRSTVWXZ';
const newCode=()=>'G'+[...crypto.getRandomValues(new Uint8Array(4))].map(b=>ALPHA[b%20]).join('');
const cleanCode=s=>String(s||'').toUpperCase().replace(/[^A-Z]/g,'').slice(0,5);
const baseUrl=()=>location.href.split('#')[0];
let wl=null;const awake=async()=>{try{if(navigator.wakeLock&&!document.hidden)wl=await navigator.wakeLock.request('screen')}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&wl)awake()});
let toastT;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),3200)}
const hpBar=(hp,max,c)=>`<i class="hp ${c||''} ${hp*3<=max?'low':''}"><b style="width:${Math.max(0,hp/max*100)}%"></b></i>`;
const candle=(i,on)=>`<svg class="cd ${on?'on':''}" viewBox="0 0 30 90" aria-hidden="true"><path class="wax" d="M7 ${34+(i*7)%19}q8-5 16 0V90H7z"/><path class="wick" d="M15 ${32+(i*7)%19}v-7"/><path class="fl" style="animation-delay:-${(i*.37)%2}s" d="M15 ${5+(i*7)%19}c7 10 6 21 0 21s-7-11 0-21z"/><path class="sm" d="M15 ${23+(i*7)%19}c-5-8 5-11 0-20"/></svg>`;
const candles=d=>[...Array(13)].map((_,i)=>candle(i,i>=d)).join('');

function help(gm){let d=$('#help');if(!d){d=document.createElement('dialog');d.id='help';document.body.append(d)}d.innerHTML=`<div class="hd"><h2>Mode d'emploi</h2>${btn('helpx','','Fermer','pri sm')}</div>${helpHtml(gm)}`;d.showModal();d.scrollTop=0}
H.help=x=>help(x==='gm');H.helpx=()=>$('#help').close();
/* compte à rebours local */
let cdN=0,cdEnd=0;function cdSet(S){if(!S.cd){cdN=0;cdEnd=0}else if(S.cd.n!==cdN){cdN=S.cd.n;cdEnd=Date.now()+S.cd.s*1000}}
setInterval(()=>{const e=$('#cd');if(!e)return;const s=Math.max(0,Math.ceil((cdEnd-Date.now())/1000));e.textContent=cdEnd&&!e.dataset.p?(s?`Temps restant : ${s} s`:''):''},500);
/* ---------- Accueil ---------- */
function home(){
 const sv=store.get('glas-host');
 document.body.className='home';
 app.innerHTML=`<main class="hm"><p><a href="./">Tous les scénarios</a></p><h1>Le Glas de Hollowmere</h1><p class="lead">Une nuit d'hiver 1979. Treize coups de cloche. De quatre à dix joueurs, un maître du jeu, une télé.</p>
 <form id="jf" class="jf"><label for="code">Code de la partie</label><div class="row"><input id="code" autocomplete="off" autocapitalize="characters" maxlength="5" placeholder="5 lettres"><button class="b pri">Rejoindre</button></div></form>
 <div class="hr"></div><h2>Organiser une partie</h2><p>À faire sur l'appareil relié à la télé.</p><div class="two"><div>${btn('auto','','Jouer sans maître','pri')}<p>Le narrateur automatique lit l'histoire à voix haute, explique et enchaîne les défis. Tout le monde joue.</p></div><div>${btn('create','','Jouer avec un maître','')}<p>L'un de vous raconte et décide, avec un écran de contrôle à lui.</p></div></div><div class="row wrap">${sv?btn('resume','',`Reprendre la partie ${esc(sv.code)}`):''}${btn('astv','','Utiliser cet écran comme télé','lnk')}${btn('help','','Mode d\'emploi','lnk')}</div>
 <p class="fine">Jeu privé non officiel, créé par des amateurs. L'univers de Harry Potter appartient à ses ayants droit.</p></main>`;
 $('#jf').onsubmit=e=>{e.preventDefault();const c=cleanCode($('#code').value);if(c.length<5)return toast('Le code compte cinq lettres.');location.hash='j-'+c};
 H.create=()=>host(newGame(newCode()));H.auto=()=>host({...newGame(newCode()),auto:1});
 H.resume=()=>host(store.get('glas-host'));
 H.astv=()=>{const c=cleanCode($('#code').value);if(c.length<5){$('#code').focus();return toast('Saisissez d\'abord le code affiché chez le maître.')}location.hash='tv-'+c};
}

/* ---------- Maître ---------- */
function host(S){
 document.body.className='gm';document.title='Maître du jeu';S.sid=S.sid||rid();history.replaceState(null,'',baseUrl()+'#maitre');
 const hist=[];let sel=new Set(),pend=null,done=new Set(),n=0;
 const link=baseUrl()+'#j-'+S.code;
 const pub=()=>{const {asks,...r}=S;return r};
 let q=false;const push=()=>{S.v++;store.set('glas-host',S);render();if(!q){q=true;queueMicrotask(()=>{q=false;net.send({k:'S',s:pub()})})}};
 const op=f=>{hist.push(JSON.stringify(S));if(hist.length>30)hist.shift();f();push()};
 const net=new Net(S.code,'host',m=>{
  if(m.k==='H'){net.send({k:'S',s:pub()});return}
  if(m.k!=='X'||typeof m.pid!=='string'||!/^[a-z0-9]{8,20}$/.test(m.pid))return;
  const a0=m.a||{};if(a0.t==='vox'||a0.t==='spoken'){if(!done.has(m.id)){done.add(m.id);if(a0.t==='vox')S.vox=1;else S.spoken=a0.n}net.send({k:'A',id:m.id});return}
  if(done.has(m.id)){net.send({k:'A',id:m.id});return}
  done.add(m.id);let e=null;const a=m.a||{},p=S.players[m.pid];
  if(a.t==='join')e=addPlayer(S,m.pid,a.c);
  else if(p){
   if(a.t==='roll')doRoll(S,p);if(a.t==='luck')doRoll(S,p,1);if(a.t==='mirror')useMirror(S,p);
   if(a.t==='vote'&&S.act&&S.act.k==='vote'&&!S.act.done&&S.act.opts.some(o=>o.i===a.i))S.act.votes[p.id]=a.i;
   if(a.t==='fight')setChoice(S,p,a.c);if(a.t==='whisper')whisper(S,p,a.to);
   if(a.t==='heal'&&p.item==='dictame'&&!p.itemUsed&&!p.dead&&!(S.act&&S.act.k==='fight'&&!S.act.done)){const t=S.players[a.to];if(t&&!t.dead){p.itemUsed=true;heal(t,10)}}
   if(a.t==='ready'&&S.phase==='lobby'){S.ready=S.ready||{};S.ready[p.id]=a.v?1:0}
   if(S.auto){if(a.t==='pause')S.paused=!S.paused;if(a.t==='skip'&&S.dir){S.dir.skip=1;S.say={n:((S.say&&S.say.n)||0)+1,t:''}}
    if(a.t==='skiptuto'&&(S.scene==='tuto'||S.scene==='intro')){S.goto=null;S.dir={i:0,s:0,at:Date.now()};S.cd=null;goScene(S,'planque')}}
   if((a.t==='yes'||a.t==='no')&&S.act&&S.act.k==='vol'&&!p.dead){delete S.act.yes[p.id];delete S.act.no[p.id];S.act[a.t][p.id]=1}
   if(a.t==='ask'&&a.x){S.asks.push({id:rid(),n:p.name,p:p.id,x:String(a.x).slice(0,240)});if(S.asks.length>20)S.asks.shift()}
  }
  net.send({k:'A',id:m.id,e});push();
 },k=>{n=k;$('#net')&&($('#net').className=k?'ok':'ko',$('#net').textContent=k?'En ligne':'Connexion...');if(!S.net!==!k){S.net=k;push()}});
 setTimeout(()=>{if(!n&&$('#net')){$('#net').textContent='Pas de connexion : changez de réseau (4G ou 5G par exemple)';S.net=0;S.netko=1;push()}},15000);
 setInterval(()=>net.send({k:'S',s:pub()}),8000);awake();S.net=0;S.netko=0;
 app.innerHTML=`<header class="gh"><div class="gt"><strong>${esc(S.code)}</strong><span id="net" class="ko">Connexion...</span><span id="clock"></span></div><div class="gd" id="gdoom"></div><div class="row wrap">${btn('tv','','Ouvrir l\'écran télé','pri sm')}${btn('link','','Copier le lien joueurs','sm')}${btn('undo','','Annuler la dernière action','sm')}${btn('voice','','Voix','sm')}${btn('help','gm','Mode d\'emploi','sm')}</div></header>
 <div class="gb"><section id="gmain"></section><aside><div id="gparty"></div><div id="gasks"></div>
 <details class="tool"><summary>Improviser</summary>
  <label>Texte affiché à la télé<textarea id="ft" rows="3" placeholder="Décrivez la scène..."></textarea></label>
  <label>Qui parle ?<select id="fw"><option value="">Narration</option>${NPCS.map(x=>`<option>${esc(x)}</option>`).join('')}</select></label>${btn('free','','Afficher à la télé','sm')}
  <div class="hr"></div><label>Épreuve improvisée<input id="fl" placeholder="Ex. : crocheter la serrure"></label><div class="row"><select id="fs" aria-label="Caractéristique">${Object.entries(STATS).map(([k,v])=>`<option value="${k}">${v.n}</option>`).join('')}</select><select id="fd" aria-label="Difficulté"><option value="9">Facile (9)</option><option value="12" selected>Moyenne (12)</option><option value="15">Difficile (15)</option><option value="18">Folle (18)</option></select></div>${btn('freetest','','Choisir qui lance','sm')}
  <div class="hr"></div><p class="lab">Imprévus</p><div class="col">${TWISTS.map((t,i)=>btn('twist',i,fr(t.l)+(t.fx.doom?' <small>glas +1</small>':t.fx.heal?' <small>soin 3</small>':t.fx.dmgAll?' <small>2 dégâts à tous</small>':''),'sm')).join('')}</div>
 </details>
 <details class="tool"><summary>Corriger</summary><div class="row wrap">${btn('doom',-1,'Glas -1','sm')}${btn('doom',1,'Glas +1','sm')}</div><div id="gfix"></div><p class="lab">Aller directement à une scène</p><div class="col">${SCENES.map(s=>btn('jump',s.id,fr(s.title),'sm')).join('')}</div><div class="hr"></div>${btn('quit','','Quitter et effacer cette partie','sm dan')}</details></aside></div>`;
 const mm=ms=>{const s=Math.max(0,Math.floor(ms/1000));return Math.floor(s/60)+' min '+String(s%60).padStart(2,'0')};
 setInterval(()=>{if(S.startAt&&S.phase==='play'){const sc=sceneOf(S.scene),el=Date.now()-S.sceneAt;$('#clock').innerHTML=`Partie : ${mm(Date.now()-S.startAt)} · <span class="${el>sc.min*60000?'late':''}">Scène : ${mm(el)} sur ${sc.min} conseillées</span>`}},1000);
 function render(){
  put('#gdoom',`<span>Glas ${S.doom} / 13</span><i class="dm"><b style="width:${S.doom/13*100}%"></b></i>`);
  put('#gparty',`<h3>Joueurs <small>${S.order.length} sur ${MAXP}</small></h3>${S.order.length?S.order.map(i=>{const p=S.players[i];return `<div class="gp ${p.dead?'dead':''}" style="--h:${HOUSES[p.house].c}"><b>${esc(p.name)}</b><span>${p.dead?'Fantôme':p.hp+' / '+p.max+' PV'}</span>${hpBar(p.hp,p.max)}<small>${Object.keys(STATS).map(k=>STATS[k].n.slice(0,3)+' '+statOf(p,k)).join(' · ')} · Chance ${p.luck}<br>${p.spells.map(s=>SPELLS[s].n).join(', ')}<br>${esc(ITEMS[p.item].n)}${p.itemUsed?' (utilisé)':''} · Peur : ${FEARS[p.fear].n.toLowerCase()}${p.trait?'<br>'+esc(p.trait):''}</small></div>`}).join(''):'<p class="mut">Personne pour l\'instant.</p>'}`);
  put('#gasks',S.asks.length?`<h3>Les joueurs tentent</h3>${S.asks.slice().reverse().map(a=>`<div class="ask"><p><b>${esc(a.n)}</b> ${esc(a.x)}</p><div class="row wrap">${btn('asktest',a.id,'Demander un jet','sm')}${btn('askok',a.id,'Fait','sm')}</div></div>`).join('')}`:'');
  put('#gfix',S.order.map(i=>{const p=S.players[i];return `<div class="row fx"><span>${esc(p.name)}</span>${p.dead?btn('fix',i+'|res','Ranimer','sm'):btn('fix',i+'|-2','-2 PV','sm')+btn('fix',i+'|2','+2 PV','sm')}${btn('fix',i+'|out','Retirer','sm')}</div>`}).join(''));
  put('#gmain',mainHtml());
 }
 function mainHtml(){
  if(S.auto)return `<h2>Narrateur automatique</h2><p class="brief">${S.paused?'La partie est en pause.':S.phase==='lobby'?'La partie commence quand tous les joueurs ont touché « Prêt à jouer ».':'Le jeu avance seul. Les joueurs peuvent aussi mettre en pause depuis leur téléphone.'}</p><p>Lien des joueurs : <a href="${esc(link)}">${esc(link)}</a></p><div class="col">${btn('amenu','','Revenir à l\'écran télé','pri')}${btn('apause','',S.paused?'Reprendre':'Mettre en pause')}${btn('askip','','Passer le texte en cours')}${btn('takeover','','Devenir maître du jeu')}</div>`;
  if(S.phase==='lobby')return `<h2>Réunissez la table</h2>${location.protocol==='file:'?'<p class="warn">Ce fichier est ouvert depuis votre ordinateur : les téléphones ne peuvent pas l\'atteindre. Mettez-le d\'abord en ligne, puis ouvrez son adresse https ici.</p>':''}<ol class="steps"><li>Ouvrez l'écran télé, glissez la fenêtre sur la télé, puis cliquez dessus pour activer le son et le plein écran.</li><li>Les joueurs scannent le code affiché, ou reçoivent ce lien :<br><a href="${esc(link)}" target="_blank" rel="noopener">${esc(link)}</a></li><li>Chacun crée son personnage. Comptez dix minutes.</li></ol><p>${S.order.length<4?`Le jeu est équilibré pour quatre joueurs ou plus. Il en manque ${4-S.order.length}.`:'Tout le monde est là ? La nuit peut commencer.'}</p><div class="row wrap">${btn('intro','','Commencer par la présentation (5 min)','pri big',!S.order.length)}${btn('tuto','','Passer à l\'entraînement (8 min)','big',!S.order.length)}${btn('begin','','Aller directement à l\'histoire','big',!S.order.length)}</div>`;
  if(S.phase==='end'){const pg=endPages(S);return `<h2>Fin : ${fr(ENDINGS[S.end].title)}</h2>${pg.map((t,i)=>`<div class="read ${S.tv.end===i+1?'now':S.tv.end>i+1?'was':''}"><p>${t==='*'?'<em>Le bilan : les survivants, les morts, les exploits.</em>':fr(t)}</p>${btn('epage',i+1,'Afficher','sm')}</div>`).join('')}`}
  const sc=sceneOf(S.scene);let h='';
  if(pend)h+=picker();
  else if(S.act)h+=actHtml();
  if(S.nextEnd&&S.act&&S.act.done||(!living(S).length))h+=`<div class="live end"><p>${living(S).length?'L\'histoire touche à sa fin.':'Tous les personnages sont morts.'}</p>${btn('end',living(S).length?S.nextEnd:'morts','Lancer la fin','pri big')}</div>`;
  else if(S.doom>=13&&!S.flags.victoire)h+=`<div class="live end"><p>La cloche a sonné treize fois. Vous pouvez conclure ici, ou laisser une dernière chance au groupe.</p>${btn('end','treize','Lancer la fin « Le treizième coup »','pri')}</div>`;
  h+=`<div class="sc"><p class="lab">${fr(sc.place)}</p><h2>${fr(sc.title)}</h2><p class="brief">${fr(sc.brief)}</p><h3>À lire à voix haute</h3>${sc.read.map((r,i)=>`<div class="read ${S.reads[S.scene+i]?'was':''} ${!S.act&&S.tv.rd===S.scene+i?'now':''}"><p>${r[0]?`<b>${fr(r[0])}</b><br>`:''}${fr(r[1])}</p>${btn('read',i,'Afficher','sm')}</div>`).join('')}${sc.names?btn('names',sc.names,sc.names==='stele'?'Afficher les noms sur les stèles':'Afficher les noms dans le registre'):''}
  <h3>Épreuves et choix</h3><div class="acts">${sc.acts.filter(a=>!a.iff||S.flags[a.iff]).map(a=>`<div class="ac ${S.done[a.id]?'was':''}"><p><b>${fr(a.label)}</b>${goal(a).g?`<span class="gl">${fr(goal(a).g)}</span>`:''}<small>${a.k==='test'?`${STATS[a.stat].n}, difficulté ${a.dc} · ${a.who==='tous'?'tout le groupe':'un ou plusieurs volontaires'}${a.spell?' · +4 avec '+SPELLS[a.spell].n:''}`:a.k==='vote'?'Vote du groupe':a.k==='fight'?'Combat':a.k==='sacrifice'?'Un joueur donne sa vie':'Effet : glas '+a.fx.doom}</small></p>${btn('act',a.id,S.done[a.id]?'Relancer':'Lancer',S.done[a.id]?'sm':'pri sm',a.k==='fx'?!!S.done[a.id]:!!(S.act&&!S.act.done))}</div>`).join('')}</div>
  ${sc.next.length?`<h3>Scène suivante</h3><div class="row wrap">${sc.next.filter(i=>!S.goto||!sc.next.includes(S.goto)||S.goto===i).map(i=>btn('next',i,fr(sceneOf(i).title)+' <small>glas +1</small>','pri',!!(S.act&&!S.act.done))).join('')}</div>`:''}</div>`;
  return h}
 function picker(){const L=living(S);return `<div class="live"><h3>${fr(pend.label)}</h3><p>${pend.k==='sacrifice'?'Qui se propose ? Son personnage mourra.':'Qui tente l\'épreuve ? Il faut qu\'au moins la moitié des participants réussissent.'}</p><div class="row wrap">${L.map(p=>btn('sel',p.id,esc(p.name)+(pend.stat?` <small>+${testMod(S,p,{stat:pend.stat,spell:pend.spell,whispers:{}})}</small>`:''),sel.has(p.id)?'on':'')).join('')}</div><div class="row wrap">${btn('go','',pend.k==='sacrifice'?'Confirmer':'Lancer l\'épreuve','pri',!sel.size)}${pend.k==='sacrifice'?'':btn('all','','Tout le groupe')}${btn('nopick','','Fermer','lnk')}</div></div>`}
 function actHtml(){const a=S.act;
  if(a.k==='test'){const r=a.who.filter(i=>a.rolls[i]).length;return `<div class="live"><h3>${fr(a.label)}</h3><p>${STATS[a.stat].n}, difficulté ${a.dc}. ${a.done?(a.ok?'<b class="good">Réussite du groupe</b>':'<b class="bad">Échec du groupe</b>'):`${r} jet${r>1?'s':''} sur ${a.who.length}`}</p><ul class="rl">${a.who.map(i=>{const p=S.players[i],x=a.rolls[i];return `<li>${esc(p.name)} <b class="${x?x.ok?'good':'bad':''}">${x?x.tot:'...'}</b></li>`}).join('')}</ul>${a.done?`<p>${fr(a.text||'')}</p>${(a.notes||[]).map(t=>`<p class="bad">${fr(t)}</p>`).join('')}${btn('close','','Retirer de la télé')}`:`<p class="mut">Laissez à ceux qui ont échoué le temps d'utiliser leur Chance.</p>${btn('reveal','',r<a.who.length?'Révéler (lancer pour les absents)':'Révéler l\'issue','pri')}`}</div>`}
  if(a.k==='vote'){const {c,b,tie}=voteLead(a);const nv=Object.keys(a.votes).length;return `<div class="live"><h3>${fr(a.q)}</h3>${a.done?`<p>${fr(a.text)}</p>${btn('close','','Retirer de la télé')}`:`<p>${nv} vote${nv>1?'s':''} sur ${S.order.length}${tie&&nv?' · égalité, à vous de trancher':''}</p><div class="col">${a.opts.map(o=>btn('pickv',o.i,`${fr(o.l)} <small>${c[o.i]} voix</small>`,o.i===b&&nv&&!tie?'pri':'')).join('')}</div><p class="mut">Cliquez sur le choix à retenir.</p>`}</div>`}
  const L=living(S),rdy=L.filter(p=>a.choices[p.id]).length;
  return `<div class="live"><h3>${fr(a.label)} <small>round ${a.round}</small></h3><div class="foes">${a.foes.map(f=>`<div class="${f.hp?'':'dead'}"><b>${esc(f.n)}</b> ${f.hp} / ${f.max}${hpBar(f.hp,f.max,'foe')}</div>`).join('')}</div>${a.done?`<p>${fr(a.text)}</p>${btn('close','','Retirer de la télé')}`:`<p>${rdy} joueur${rdy>1?'s':''} prêt${rdy>1?'s':''} sur ${L.length}${rdy<L.length?'. En attente : '+L.filter(p=>!a.choices[p.id]).map(p=>esc(p.name)).join(', '):''}</p><div class="row wrap">${btn('resolve','',rdy<L.length?'Résoudre sans attendre':'Résoudre le round','pri big')}${btn('stopf','','Terminer le combat (victoire)','lnk')}</div>`}${a.events.length?`<details ${a.done?'':'open'}><summary>Dernier round</summary><ol class="lg">${a.events.map(e=>`<li class="${e.c}">${fr(e.t)}</li>`).join('')}</ol></details>`:''}</div>`}
 Object.assign(H,{
  tv:()=>{window.open(baseUrl()+'#tv-'+S.code,'glas-tv','width=1280,height=720')},
  link:async()=>{try{await navigator.clipboard.writeText(link);toast('Lien copié.')}catch(e){prompt('Lien à envoyer aux joueurs :',link)}},
  undo:()=>{if(!hist.length)return toast('Rien à annuler.');const v=S.v,asks=S.asks;S=JSON.parse(hist.pop());S.v=v;S.asks=asks;pend=null;push();toast('Action annulée.')},
  begin:()=>op(()=>goScene(S,'planque')),
  next:x=>op(()=>{pend=null;S.goto=null;goScene(S,x)}),jump:x=>op(()=>{pend=null;S.goto=null;goScene(S,x)}),
  read:i=>op(()=>{const r=sceneOf(S.scene).read[i];show(S,r[1],r[0],{rd:S.scene+i,c3:r[2]});if(S.voice)say(S,r[1],r[0]);S.reads[S.scene+i]=1}),
  names:x=>op(()=>show(S,'','',{names:x})),
  act:id=>{const a=findAct(S,id);
   if(a.k==='test'){if(a.who==='tous')op(()=>startTest(S,a,living(S).map(p=>p.id)));else{pend=a;sel=new Set();render()}}
   if(a.k==='vote')op(()=>startVote(S,a));if(a.k==='fight')op(()=>startFight(S,a));
   if(a.k==='fx')op(()=>{applyFx(S,a.fx);S.done[a.id]=1;const keep=S.act&&S.act.k==='fight'&&!S.act.done;if(!keep)show(S,a.t);else S.tv={n:S.tv.n+1,over:a.t}});
   if(a.k==='sacrifice'){pend=a;sel=new Set();render()}
   window.scrollTo({top:0,behavior:'smooth'})},
  sel:x=>{if(pend.k==='sacrifice')sel=new Set([x]);else sel.has(x)?sel.delete(x):sel.add(x);render()},
  all:()=>{living(S).forEach(p=>sel.add(p.id));H.go()},nopick:()=>{pend=null;render()},
  go:()=>{const a=pend,w=[...sel];pend=null;if(a.k==='sacrifice')op(()=>{const p=S.players[w[0]];p.hp=0;p.dead=true;p.diedAt=S.scene;p.gave=1;S.done[a.id]=1;S.nextEnd=a.end;show(S,p.name+'. '+a.t);S.act={k:'vote',id:a.id,q:p.name,opts:[{i:0,l:p.name,s:''}],votes:{},done:true,win:0,text:a.t}});else op(()=>startTest(S,a,w))},
  reveal:()=>op(()=>{closeTest(S);if(S.voice)say(S,S.act.text)}),pickv:i=>op(()=>{closeVote(S,+i);if(S.voice)say(S,S.act.text)}),close:()=>op(()=>{S.act=null;S.priv={};S.tv={n:S.tv.n+1,idle:1}}),
  resolve:()=>op(()=>resolveRound(S)),stopf:()=>op(()=>stopFight(S)),
  end:x=>op(()=>finish(S,x)),epage:i=>op(()=>{S.tv={n:S.tv.n+1,end:+i};const t=endPages(S)[i-1];if(S.voice&&t!=='*')say(S,t)}),
  free:()=>{const t=$('#ft').value.trim();if(!t)return;op(()=>{const w=$('#fw').value;if(S.act&&!S.act.done)S.tv={n:S.tv.n+1,over:t,who:w};else show(S,t.slice(0,600),w)});$('#ft').value=''},
  freetest:()=>{if(S.phase!=='play')return toast('Commencez d\'abord l\'histoire.');if(S.act&&!S.act.done)return toast('Terminez d\'abord l\'épreuve en cours.');pend={k:'test',id:'x'+rid(),label:$('#fl').value.trim()||'Épreuve',stat:$('#fs').value,dc:+$('#fd').value};sel=new Set();render();window.scrollTo({top:0,behavior:'smooth'})},
  twist:i=>{if(S.phase!=='play')return;const t=TWISTS[i];op(()=>{applyFx(S,t.fx);if(S.act&&!S.act.done)S.tv={n:S.tv.n+1,over:t.t};else show(S,t.t)})},
  doom:x=>op(()=>applyFx(S,{doom:+x})),
  fix:x=>{const [i,k]=x.split('|'),p=S.players[i];if(k==='out'&&!confirm(`Retirer ${p.name} de la partie ?`))return;op(()=>{if(k==='res'){p.dead=false;p.hp=Math.ceil(p.max/2)}else if(k==='out'){delete S.players[i];S.order=S.order.filter(q=>q!==i);if(S.act){if(S.act.who)S.act.who=S.act.who.filter(q=>q!==i);if(S.act.votes)delete S.act.votes[i];if(S.act.choices)delete S.act.choices[i]}}else if(+k>0)heal(p,+k);else hurt(S,p,-k)})},
  askok:x=>{S.asks=S.asks.filter(a=>a.id!==x);push()},
  asktest:x=>{const a=S.asks.find(a=>a.id===x);if(!a||S.phase!=='play')return;if(S.act&&!S.act.done)return toast('Terminez d\'abord l\'épreuve en cours.');const d=document.querySelectorAll('.tool')[0];d.open=true;$('#fl').value=a.x.slice(0,80);d.scrollIntoView({behavior:'smooth',block:'center'});toast('Choisissez la caractéristique et la difficulté.');S.asks=S.asks.filter(q=>q.id!==x);push()},
  quit:()=>{if(!confirm('Effacer définitivement cette partie ?'))return;store.del('glas-host');location.href=baseUrl()}
 });
 Object.assign(H,{
  voice:()=>{S.voice=!S.voice;push();toast(S.voice?'La télé lira les textes à voix haute.':'Voix coupée.')},
  apause:()=>{S.paused=!S.paused;push()},askip:()=>{if(S.dir)S.dir.skip=1;say(S,'');push()},
  amenu:()=>{$('#ov').classList.toggle('mini')},
  takeover:()=>{if(!confirm('Un joueur devient maître et continue la partie à la main. Continuer ?'))return;S.auto=0;S.paused=0;S.cd=null;if(S.act&&S.act.k==='vol')S.act=null;S.dir=null;$('#ov')?.remove();push()},
  intro:()=>op(()=>goScene(S,'intro')),tuto:()=>op(()=>goScene(S,'tuto'))});
 if(S.auto){const o=document.createElement('div');o.id='ov';o.innerHTML=`<iframe src="${esc(baseUrl())}#tv-${S.code}" allow="fullscreen; autoplay; screen-wake-lock" title="Écran télé"></iframe><button type="button" data-a="amenu" class="b sm">Menu</button>`;document.body.append(o);
  S.dir&&(S.dir.seen=Date.now());setInterval(()=>{if(S.auto&&director(S,Date.now()))push()},400)}
 render();store.set('glas-host',S);window.__S=()=>S;
}

/* ---------- Télé ---------- */
function tv(code){
 document.body.className='tv';document.title='Le Glas de Hollowmere';
 app.innerHTML=`<canvas id="cv"></canvas><div class="vig"></div><div id="tt"></div><div id="ts"></div><div id="tp"></div><div id="tc">${candles(0)}</div><div id="tx"></div><div id="tb"><span id="cd"></span><b id="tpz"></b></div><button id="tstart" type="button"><strong>Le Glas de Hollowmere</strong><span>Touchez l'écran pour activer le son et le plein écran</span></button>`;
 const st=new Stage($('#cv'));let S=null,doom=null,key='',evN=0,playing=false,hpv=null,timers=[];
 $('#tstart').onclick=()=>{Snd.start();awake();document.documentElement.requestFullscreen?.().catch(()=>{});$('#tstart').remove();Snd.bell();draw()};
 const setDoom=d=>{if(doom===d)return;const old=doom;doom=d;document.querySelectorAll('#tc .cd').forEach((e,i)=>e.classList.toggle('on',i>=d));if(old!==null&&d>old){Snd.bell();st.shake=1;st.swing=.3;document.body.animate([{filter:'brightness(.45)'},{filter:'none'}],{duration:1500})}};
 const party=()=>{if(!S||S.phase!=='play'){put('#tp','');return}put('#tp',S.order.map(i=>{const p=S.players[i],hp=hpv&&hpv[i]!=null?hpv[i]:p.hp;const a=S.act,r=a&&!a.done&&(a.k==='fight'?a.choices[i]:a.k==='vote'?a.votes[i]!=null:a.k==='test'?a.rolls[i]:0);return `<div class="pc ${hp<=0?'dead':''} ${r&&!playing?'rdy':''}" style="--h:${HOUSES[p.house].c}" data-p="${i}"><b>${esc(S.order.length>6?p.name.split(' ')[0]:p.name)}</b>${hpBar(hp,p.max)}<span>${hp<=0?'fantôme':hp}</span></div>`}).join(''))};
 const howTo=a=>{const f=findAct(S,a.id),g=goal(a);return `${g.g?`<p class="go">${fr(g.g)}</p>`:''}<p class="su">Dé à 20 faces + ${STATS[a.stat].n} : il faut <b>${a.dc}</b> ou plus.${a.who&&a.who.length>1?' La moitié du groupe doit réussir.':''}${a.spell?' '+SPELLS[a.spell].n+' : +4.':''}</p>${f?`<div class="gn"><p><b>Réussite</b>${fr(g.w||'')}</p><p><b>Échec</b>${fr(riskTxt(f.ko.fx))}</p></div>`:''}`};
 function foesHtml(a){return `<div class="tf n${Math.min(6,a.foes.length)}">${a.foes.map(f=>{const hp=hpv&&hpv[f.id]!=null?hpv[f.id]:f.hp;return `<div class="${hp?'':'dead'} ${FOES[f.t].boss?'boss':''}" data-p="${f.id}"><b>${esc(f.n)}</b>${hpBar(hp,f.max,'foe')}<span>${hp} PV</span></div>`}).join('')}</div>`}
 function replay(a){
  playing=true;hpv=a.start;timers.forEach(clearTimeout);timers=[];const step=stepMs(a.events);
  const line=i=>{const e=a.events[i];if(!e){playing=false;hpv=null;draw(true);return}
   const prev=hpv;hpv=e.hp;party();put('#ts',foesHtml(a)+`<ol class="tl">${a.events.slice(Math.max(0,i-3),i+1).map((x,j,l)=>`<li class="${x.c} ${j===l.length-1?'new':''}">${fr(x.t)}</li>`).join('')}</ol>`);fit('rep'+a.ev);
   Snd.play(e.c);if(e.c==='foe'||e.c==='crit'||e.c==='dark')st.shake=.7;if(e.c==='death')st.shake=1.2;if(e.doom!=null)setDoom(e.doom);
   for(const k in e.hp)if(e.hp[k]!==prev[k]){const el=document.querySelector(`[data-p="${CSS.escape(k)}"]`);el&&el.animate([{transform:'translateX(-7px)',filter:'brightness(2)'},{transform:'translateX(5px)'},{transform:'none',filter:'none'}],{duration:380})}
   timers.push(setTimeout(()=>line(i+1),e.c==='death'?2600:step))};line(0)}
 let fk='',fs=1;
 function fit(k){const e=$('#ts');if(k!==fk){fk=k;fs=1}e.style.fontSize=fs+'em';while(fs>.45&&e.scrollHeight>e.clientHeight+2){fs-=.04;e.style.fontSize=fs+'em'}}
 addEventListener('resize',()=>{fk='';fit('r')});
 function draw(force){
  if(!S)return;const a=S.act;cdSet(S);$('#tpz').textContent=S.paused?'Pause':'';$('#cd').dataset.p=S.paused||playing?'1':'';speak();
  if(playing&&!force){if(a&&a.k==='fight'&&a.ev===evN)return;timers.forEach(clearTimeout);playing=false;hpv=null}
  st.set(S.phase==='lobby'?'village':S.phase==='end'?ENDINGS[S.end].bg:sceneOf(S.scene).bg);
  if(a&&a.k==='fight'&&a.ev!==evN&&a.events.length&&!force){const first=key==='';evN=a.ev;if(!first){key='f'+a.id+a.ev;put('#tt','');return replay(a)}}
  if(!a||a.k!=='fight')evN=0;
  setDoom(S.phase==='lobby'?0:S.doom);party();
  document.body.classList.toggle('lob',S.phase==='lobby');document.body.classList.toggle('pres',S.phase==='play'&&S.scene==='intro');
  const sc=S.scene&&sceneOf(S.scene);put('#tt',S.phase==='play'&&!S.tv.title?`${fr(sc.title)}<small>${fr(OBJ[sc.id]||'')}</small>`:'');
  let h='',k='';
  if(S.phase==='lobby'){const u=baseUrl()+'#j-'+S.code,qr=qrcode(0,'M');qr.addData(u);qr.make();k='lobby';
   h=`<div class="lb"><div><h1>Le Glas de<br>Hollowmere</h1><p>${S.netko&&!S.net?'<b class="bad">Pas de connexion internet au jeu : essayez un autre réseau, par exemple un partage 4G ou 5G.</b>':'Scannez avec l\'appareil photo du téléphone, ou ouvrez le site et saisissez le code'}</p><div class="cde">${esc(S.code)}</div></div><div class="qr">${qr.createSvgTag({cellSize:4,margin:2,scalable:true})}</div><ul>${S.order.map(i=>{const p=S.players[i];return `<li style="--h:${HOUSES[p.house].c}">${esc(p.name)}<small>${S.auto&&S.ready&&S.ready[i]?'prêt':HOUSES[p.house].n}</small></li>`}).join('')||'<li class="wait">Les chaises sont vides...</li>'}</ul></div>`}
  else if(S.phase==='end'){const E=ENDINGS[S.end],pg=endPages(S),i=S.tv.end||0;k='end'+i;
   if(!i)h=`<div class="ti"><p>Fin</p><h1>${fr(E.title)}</h1></div>`;
   else if(pg[i-1]==='*'){const best=S.order.map(i=>S.players[i]).sort((x,y)=>y.kills-x.kills)[0];h=`<div class="fin"><h2>${fr(E.title)}</h2><ul>${S.order.map(i=>{const p=S.players[i];return `<li class="${p.dead?'dead':''}" style="--h:${HOUSES[p.house].c}"><b>${esc(p.name)}</b><span>${p.dead?(p.gave?'A donné son nom':'Mort'+(p.diedAt?' : '+fr(sceneOf(p.diedAt).title):'')):'A survécu'}</span></li>`}).join('')}</ul>${best&&best.kills?`<p>${esc(best.name)} a fait tomber le plus d'adversaires : ${best.kills}.</p>`:''}</div>`}
   else h=`<div class="st"><p>${fr(pg[i-1])}</p></div>`}
  else if(a){
   if(a.k==='test'){k='t'+a.id;h=`<div class="te"><h2>${fr(a.label)}</h2>${a.done?'':howTo(a)}<div class="dr ${a.who.length>5&&a.done?'many':''}">${a.who.map(i=>{const r=a.rolls[i];return `<div class="di ${r?r.ok?'ok':'ko':''}" style="--h:${HOUSES[S.players[i].house].c}"><svg viewBox="0 0 100 100"><path d="M50 3 92 27v46L50 97 8 73V27z"/><path class="f" d="M50 3 24 63h52zM8 27l16 36L8 73M92 27 76 63l16 10M24 63l26 34 26-34M8 27l42-24 42 24"/></svg><b>${r?r.d:''}</b><span>${esc(S.players[i].name)}</span><em>${r?r.d+' + '+(r.mod+(r.add||0))+' = '+r.tot:'...'}</em></div>`}).join('')}</div>${a.done?`<div class="oc ${a.ok?'ok':'ko'}"><strong>${a.ok?'Réussite':'Échec'}</strong><p>${fr(a.text||'')}</p>${(a.notes||[]).map(t=>`<p class="nt">${fr(t)}</p>`).join('')}</div>`:''}</div>`}
   if(a.k==='vol'){k='o'+a.id;h=`<div class="te"><h2>${fr(a.label)}</h2>${a.sac?`<p class="go">${fr(goal(a).g)} Le personnage du volontaire mourra.</p>`:howTo(a)}<div class="rd"><strong>Qui se propose ?</strong><p>${Object.keys(a.yes).map(i=>S.players[i]?esc(S.players[i].name):'').join(', ')||'Répondez sur votre téléphone'}</p></div></div>`}
   if(a.k==='vote'){k='v'+a.id;h=`<div class="te"><h2>${fr(a.q)}</h2>${a.done?`<div class="oc"><strong>${fr((a.opts.find(o=>o.i===a.win)||{}).l)}</strong><p>${fr(a.text)}</p></div>`:`<p class="su">Chacun vote sur son téléphone. La majorité décide.</p><div class="vo">${a.opts.map(o=>`<div><b>${fr(o.l)}</b><small>${fr(o.s)}</small><p>${S.order.filter(i=>a.votes[i]===o.i).map(i=>`<span style="--h:${HOUSES[S.players[i].house].c}">${esc(S.players[i].name)}</span>`).join('')}</p></div>`).join('')}</div>`}</div>`}
   if(a.k==='fight'){k='f'+a.id;const L=living(S),r=L.filter(p=>a.choices[p.id]).length;h=foesHtml(a)+(a.done?`<div class="te"><div class="oc"><strong>${a.won?'Victoire':'Le silence retombe'}</strong><p>${fr(a.text)}</p></div></div>`:`<div class="rd"><strong>Round ${a.round}</strong><p>${r===L.length?'Tout le monde est prêt.':'Choisissez votre action : '+r+' sur '+L.length}</p>${a.round===1?`<p class="go">${fr(goal(a).g||'')} Vos sorts partent d'abord, puis les ennemis ripostent.<br>${[...new Set(a.foes.map(f=>f.t))].map(t=>`<b>${esc(FOES[t].n)}</b> : ${fr(FOES[t].hint||'')}`).join('<br>')}</p>`:''}</div>`)}
  }else{const t=S.tv;k='x'+t.n;
   if(t.title)h=`<div class="ti"><p>${fr(sc.place)}</p><h1>${fr(sc.title)}</h1></div>`;
   else if(t.names)h=`<div class="nm ${t.names}">${S.order.map((i,j)=>`<span style="animation-delay:${j*.9+.6}s">${esc(S.players[i].name)}${t.names==='stele'?'<small>1979</small>':''}</span>`).join('')}</div>`;
   else if(t.c3)h=`<div class="in3"><p class="go">${fr(t.text)}</p><div class="${t.c3!=='eq'&&t.c3.length>3?'many':''}">${t.c3==='eq'?S.order.map((i,n)=>`<p style="--h:${HOUSES[S.players[i].house].c};animation-delay:${n*.35}s"><b>${esc(S.players[i].name)}</b>${HOUSES[S.players[i].house].n}${S.players[i].trait?'. '+esc(S.players[i].trait):''}</p>`).join(''):t.c3.map((c,n)=>`<p style="animation-delay:${n*.5+.4}s"><b>${fr(c[0])}</b>${fr(c[1])}</p>`).join('')}</div></div>`;
   else if(t.text)h=`<div class="st">${t.who?`<h3>${fr(t.who)}</h3>`:''}<p>${fr(t.text)}</p></div>`}
  const ch=put('#ts',h);if(ch)fit(k+(a?a.done:''));if(ch&&k!==key){$('#ts').animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:900,easing:'ease-out'})}
  if(ch&&a&&a.k==='test'&&k===key)Snd.play('dice');key=k;
  const o=S.tv.over&&S.act&&S.act.k?S.tv:null;put('#tx',o?`<div class="st">${o.who?`<h3>${fr(o.who)}</h3>`:''}<p>${fr(o.over)}</p></div>`:'');
  if(o){clearTimeout(tv.o);tv.o=setTimeout(()=>put('#tx',''),16000)}
 }
 const V={'Albus Dumbledore':[.8,.88],'Minerva McGonagall':[1.15,.95],'Alastor Maugrey':[.55,.95],'Bellatrix Lestrange':[1.5,1.05],'Regulus Black':[1.05,.95],'Severus Rogue':[.7,.82],'Elspeth Marrow':[1.2,.8],"L'aubergiste":[.9,.85]};
 let sn=null,keep=[];const SS=window.speechSynthesis;SS&&SS.getVoices();
 function speak(){if(!S.say||S.say.n===sn)return;const first=sn===null;sn=S.say.n;if(!SS||first&&S.dir&&S.dir.s)return;SS.cancel();if(!S.say.t||$('#tstart'))return;
  const vs=SS.getVoices().filter(v=>/^fr/i.test(v.lang)),v=vs.find(v=>/natural|enhanced|premium|google/i.test(v.name))||vs.find(v=>/^fr.FR/i.test(v.lang))||vs[0];if(!v)return;
  const n=sn,[pi,ra]=V[S.say.w]||[.92,.94],parts=S.say.t.replace(/[«»]/g,'').match(/[^.!?:]+[.!?:]*/g)||[];
  keep=parts.map(x=>x.trim()).filter(x=>/\S/.test(x)).map((x,i,l)=>{const u=new SpeechSynthesisUtterance(x);u.voice=v;u.lang=v.lang;u.pitch=pi;u.rate=ra;if(!i)u.onstart=()=>cl.act({t:'vox'});if(i===l.length-1)u.onend=()=>{if(sn===n)cl.act({t:'spoken',n})};SS.speak(u);return u})}
 const cl=new Client(code,'tv',rid(),s=>{S=s;draw()});
 cl.onnet=()=>{if(!S)put('#ts',`<div class="st"><p>Recherche de la partie ${esc(code)}...</p></div>`)};
 window.__tv={st,draw};
}

/* ---------- Joueur ---------- */
const NAMES=['Ambrose Thackeray','Ottilie Vane','Cassius Wren','Isolde Farrow','Barnaby Croft','Marguerite Lisle','Silas Penhallow','Winifred Ash','Edmund Quill','Rosalind Thorne','Lucian Harrow','Agathe Merrow'];
const TRAITS=['A quitté le Ministère en claquant la porte','Doit la vie à une personne détestable','N\'a pas dormi une nuit entière depuis l\'été','Rit toujours au mauvais moment','Écrit chaque semaine à une sœur qui ne répond plus','A menti pour entrer dans l\'Ordre','Collectionne les clés de portes disparues','A juré de ne plus jamais fuir'];
function player(code){
 document.body.className='pl';document.title='Partie '+code;
 let pid=store.get('glas-pid');if(!pid||!/^[a-z0-9]{8,20}$/.test(pid)){pid=rid();store.set('glas-pid',pid)}
 let S=null,step=0,sp=null,sent=false,shown='',rollAt=0,ev=0;
 let c=store.get('glas-char')||{name:'',trait:'',house:'gryffondor',wood:'chene',core:'phenix',stats:{courage:2,ruse:1,savoir:1,volonte:2},spells:[],item:'dictame',fear:'noir'};
 app.innerHTML=`<header id="ph"></header><p id="cd" class="mut"></p><main id="pm"></main><div id="pc"></div><section id="ps"></section><form id="pa" class="pa" hidden><label for="ask">Tenter autre chose</label><div class="row"><input id="ask" maxlength="240" placeholder="Je fouille le tiroir..."><button class="b">Proposer</button></div></form>`;
 const cl=new Client(code,'player',pid,s=>{const f=!S;S=s;if(f&&S.players[pid]&&S.phase==='lobby')c={...pickc(S.players[pid])};draw()});
 const pickc=p=>({name:p.name,trait:p.trait,house:p.house,wood:p.wood,core:p.core,stats:{...p.stats},spells:[...p.spells],item:p.item,fear:p.fear});
 cl.onnet=()=>{const l=!!S&&!cl.ok;document.body.classList.toggle('off',l);if(!S)draw()};
 const me=()=>S&&S.players[pid];
 const sum=()=>Object.values(c.stats).reduce((a,b)=>a+b,0);
 $('#pa').onsubmit=e=>{e.preventDefault();const x=$('#ask').value.trim();if(!x)return;cl.act({t:'ask',x});$('#ask').value='';toast('Proposé au maître du jeu.')};
 const opt=(k,v,t,d,on,extra='')=>`<button type="button" class="op ${on?'on':''}" data-a="set" data-x="${k}|${v}" aria-pressed="${!!on}" ${extra}><b>${t}</b><span>${d}</span></button>`;
 const T=['Qui êtes-vous ?','Votre ancienne maison','Votre baguette','Vos forces','Vos sortilèges','Dans votre manteau'];
 function create(){
  let h='';
  if(step===0)h=`<p>Vous avez une vingtaine d'années et vous avez rejoint l'Ordre du Phénix. Inventez quelqu'un.</p><label>Nom<input id="cn" maxlength="24" value="${esc(c.name)}" autocomplete="off" placeholder="Prénom et nom"></label><label>Un trait, une phrase<input id="ct" maxlength="80" value="${esc(c.trait)}" autocomplete="off" placeholder="Ce que les autres remarquent d'abord"></label><h3>Première partie ? Partez d'un profil</h3><p class="mut">Il remplit tout le reste. Vous pourrez le modifier.</p><div class="g2">${Object.entries(ARCH).map(([k,v])=>`<button type="button" class="op ${c.arch===k?'on':''}" data-a="arch" data-x="${k}"><b>${v.n}</b><span>${v.d}</span></button>`).join('')}</div>${btn('rand','','Tirer un personnage au hasard')}`;
  if(step===1)h='<p class="tip">Chaque maison donne un avantage permanent.</p>'+Object.entries(HOUSES).map(([k,v])=>opt('house',k,v.n,`<em>${v.p}.</em> ${fr(v.d)}`,c.house===k,`style="--h:${v.c}"`)).join('');
  if(step===2)h=`<p class="tip">Conseil : prenez le bois de la caractéristique que vous voulez pousser.</p><h3>Bois</h3><div class="g2">${Object.entries(WOODS).map(([k,v])=>opt('wood',k,v.n,'+1 '+STATS[v.s].n,c.wood===k)).join('')}</div><h3>Cœur</h3>${Object.entries(CORES).map(([k,v])=>opt('core',k,v.n,v.d,c.core===k)).join('')}`;
  if(step===3)h=`<p class="tip">Ces points s'ajoutent au dé. Avec 3 en Savoir, un 10 au dé vaut 13. Mieux vaut exceller quelque part qu'être moyen partout.</p><p class="pts">Points à répartir : <b>${POINTS-sum()}</b></p>${Object.entries(STATS).map(([k,v])=>`<div class="stt"><div><b>${v.n}</b><span>${fr(v.d)}</span></div>${btn('st',k+'|-1','−','rnd',c.stats[k]<=0)}<strong>${c.stats[k]}</strong>${btn('st',k+'|1','+','rnd',c.stats[k]>=3||sum()>=POINTS)}</div>`).join('')}<p class="mut">Trois points au maximum par caractéristique. Le bois de votre baguette s'ajoute ensuite.</p>`;
  if(step===4)h=`<p>Choisissez-en trois : <b>${c.spells.length} sur 3</b>. Tout le monde connaît déjà Stupéfix (attaque) et Protego (bouclier).</p><p class="tip">Un bon trio : une attaque liée à votre meilleure caractéristique, une aide au groupe, un sort utile hors combat.</p>${Object.entries(SPELLS).filter(([,v])=>!v.base).map(([k,v])=>opt('spell',k,v.n+(v.st?` <small>${STATS[v.st].n}</small>`:''),fr(v.d),c.spells.includes(k))).join('')}`;
  if(step===5)h=`<h3>Un objet, une seule fois</h3>${Object.entries(ITEMS).map(([k,v])=>opt('item',k,v.n,fr(v.d),c.item===k)).join('')}<h3>Ce qui vous fait peur</h3><p class="mut">Seul le maître le saura.</p><div class="g2">${Object.entries(FEARS).map(([k,v])=>opt('fear',k,v.n,'',c.fear===k)).join('')}</div>`;
  const last=step===5;
  return `<div class="wz"><p class="lab">Étape ${step+1} sur 6</p><h2>${T[step]}</h2>${h}<div class="nav">${step?btn('back','','Retour'):'<span></span>'}${btn(last?'join':'fwd','',last?(sent?'Envoi...':'Rejoindre la table'):'Continuer','pri',last&&sent)}</div></div>`}
 const grab=()=>{if($('#cn')){c.name=$('#cn').value.trim();c.trait=$('#ct').value.trim()}store.set('glas-char',c)};
 let edit=false;
 function bad(){if(!c.name){step=0;return 'Donnez un nom à votre personnage.'}if(sum()<POINTS){step=3;return 'Il reste des points à répartir.'}if(c.spells.length!==3){step=4;return 'Choisissez trois sortilèges.'}}
 Object.assign(H,{
  set:x=>{const [k,v]=x.split('|');if(k==='spell'){if(c.spells.includes(v))c.spells=c.spells.filter(s=>s!==v);else if(c.spells.length<3)c.spells.push(v);else return toast('Trois sortilèges au maximum. Retirez-en un.')}else c[k]=v;grab();draw()},
  st:x=>{const [k,d]=x.split('|');c.stats[k]+=+d;grab();draw()},
  fwd:()=>{grab();if(step===0&&!c.name)return toast('Donnez un nom à votre personnage.');if(step===3&&sum()<POINTS)return toast('Il reste des points à répartir.');if(step===4&&c.spells.length<3)return toast('Choisissez trois sortilèges.');step++;draw();scrollTo(0,0)},
  back:()=>{grab();step--;draw();scrollTo(0,0)},
  rand:()=>{const st={courage:0,ruse:0,savoir:0,volonte:0};for(let i=0;i<POINTS;){const k=pick(Object.keys(st));if(st[k]<3){st[k]++;i++}}const sh=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);const u=S?S.order.map(i=>S.players[i].name):[];
   c={name:pick(NAMES.filter(n=>!u.includes(n))),trait:pick(TRAITS),house:pick(Object.keys(HOUSES)),wood:pick(Object.keys(WOODS)),core:pick(Object.keys(CORES)),stats:st,spells:sh(Object.keys(SPELLS).filter(s=>!SPELLS[s].base)).slice(0,3),item:pick(Object.keys(ITEMS)),fear:pick(Object.keys(FEARS))};store.set('glas-char',c);draw();toast('Tout reste modifiable aux étapes suivantes.')},
  arch:k=>{grab();const {n,d,...v}=ARCH[k];c={...c,...clone(v),arch:k};if(!c.name){const u=S?S.order.map(i=>S.players[i].name):[];c.name=pick(NAMES.filter(n=>!u.includes(n)))}store.set('glas-char',c);draw();toast('Profil '+n+' choisi.')},
  ready:v=>cl.act({t:'ready',v:v==='1'}),pause:()=>cl.act({t:'pause'}),skip:()=>cl.act({t:'skip'}),skiptuto:()=>{if(confirm('Passer la présentation et l\'entraînement pour tout le groupe ?'))cl.act({t:'skiptuto'})},yes:()=>cl.act({t:'yes'}),no:()=>cl.act({t:'no'}),
  join:()=>{grab();const b=bad();if(b){draw();return toast(b)}sent=true;draw();cl.act({t:'join',c},e=>{sent=false;if(e)toast(e);else edit=false;draw()})},
  edit:()=>{edit=true;step=0;draw()},
  roll:()=>{rollAt=Date.now();navigator.vibrate?.(30);cl.act({t:'roll'});draw()},
  luck:()=>{rollAt=Date.now();cl.act({t:'luck'});draw()},mirror:()=>cl.act({t:'mirror'}),
  vote:i=>cl.act({t:'vote',i:+i}),
  spell:x=>{sp=x;const t=x[0]==='!'?(x==='!dictame'?'ally':null):x==='hanter'?'foe':x==='murmure'?'ally':needsTarget(SPELLS[x]);if(!t)H.target('');else draw()},
  target:t=>{const x=sp;sp=null;const cc=x[0]==='!'?{item:x.slice(1),to:t}:(x==='hanter'||x==='murmure')?{g:x,to:t}:{sp:x,to:t||null};cl.act({t:'fight',c:cc});draw()},
  cancel:()=>{sp=null;draw()},
  whisper:t=>cl.act({t:'whisper',to:t}),
  healto:t=>{sp=null;cl.act({t:'heal',to:t})},healopen:()=>{sp='heal';draw()}
 });
 function describe(ch){if(ch.g)return (ch.g==='hanter'?'Hanter ':'Murmurer à ')+nm(ch.to);if(ch.item)return ITEMS[ch.item].n+(ch.to?' sur '+nm(ch.to):'');return SPELLS[ch.sp].n+(ch.to?' sur '+nm(ch.to):'')}
 const nm=i=>i===pid?'vous':S.players[i]?S.players[i].name:((S.act&&S.act.foes||[]).find(f=>f.id===i)||{}).n||'...';
 const duel=(p,a)=>{const n=need(p,a),f=findAct(S,a.id);return `<div class="du"><p><b>Votre calcul</b> : dé + ${testMod(S,p,{whispers:{},...a})}, pour atteindre ${a.dc}.</p><p>Il vous faut <b>${needTxt(n)}</b> au dé, soit <b>${odds(n)} % de chances</b>.</p>${a.spell?`<p class="mut">${p.spells.includes(a.spell)?SPELLS[a.spell].n+' : +4 déjà compté.':SPELLS[a.spell].n+' donnerait +4, mais vous ne le connaissez pas.'}</p>`:''}${f?`<p class="mut">En cas d'échec : ${fr(riskTxt(f.ko.fx).toLowerCase().replace(/pv/g,'PV'))}</p>`:''}</div>`};
 function prompt_(p){const a=S.act;
  if(S.phase==='lobby')return `<div class="card"><h2>Vous êtes à la table</h2><p>${S.auto?'La partie commence quand tous les joueurs sont prêts (deux au minimum, quatre conseillés). Attendez que toute la bande soit arrivée.':'Regardez la télé. Le maître lancera la partie.'}</p>${S.auto?(S.ready&&S.ready[pid]?btn('ready','0','Prêt ! Toucher pour annuler','on'):btn('ready','1','Prêt à jouer','pri big')):''}${btn('help','','Lire le mode d\'emploi (2 min)')}${btn('edit','','Modifier mon personnage')}</div>`;
  if(S.phase==='end')return `<div class="card"><h2>${p.dead?'On vous attend encore':'Vous avez survécu'}</h2><p>${p.dead?'On a laissé votre chaise.':'Il y a des noms que vous ne prononcerez plus.'}</p></div>`;
  let pre=S.priv[pid]?`<div class="card fear"><p class="lab">Vous seul voyez ceci</p><p>${fr(S.priv[pid])}</p></div>`:'';
  if(a&&a.k==='vol'){const g=goal(a),n=a.sac?0:need(p,a);return pre+`<div class="card act"><h2>${fr(a.label)}</h2><p>${fr(g.g||'')}</p>${p.dead?'<p>Les vivants décident qui se propose.</p>':a.sac?`<p class="bad">Votre personnage mourra. Le village, lui, reviendra.</p>`:duel(p,a)}${p.dead?'':a.yes[pid]?'<p><b class="good">Vous vous proposez.</b></p>'+btn('no','','Finalement, non'):a.no[pid]?'<p>Vous laissez les autres essayer.</p>'+btn('yes','','Finalement, je me propose'):btn('yes','',a.sac?'Donner mon nom':'Je me propose','pri')+btn('no','','Je passe mon tour')}</div>`}
  if(a&&a.k==='test'){const r=a.rolls[pid],mine=a.who.includes(pid);
   if(mine&&!p.dead){const spin=r?Date.now()-rollAt<900:Date.now()-rollAt<4000;if(spin)setTimeout(draw,r?950-(Date.now()-rollAt):1000);
    if(!r||spin)return pre+`<div class="card act"><h2>${fr(a.label)}</h2><p>${fr(goal(a).g||'')}</p>${duel(p,a)}<button type="button" class="die ${spin?'spin':''}" data-a="roll" ${spin?'disabled':''}><svg viewBox="0 0 100 100"><path d="M50 3 92 27v46L50 97 8 73V27z"/><path class="f" d="M50 3 24 63h52zM8 27l16 36L8 73M92 27 76 63l16 10M24 63l26 34 26-34M8 27l42-24 42 24"/></svg><b>${spin?'?':'Lancer'}</b></button></div>`;
    return pre+`<div class="card act"><h2>${fr(a.label)}</h2><div class="res ${r.ok?'ok':'ko'}"><b>${r.tot}</b><span><b class="w">${r.ok?'Réussi':'Raté'}</b> ${r.d} au dé + ${r.mod+(r.add||0)} de bonus = ${r.tot}. Il fallait ${a.dc}.</span></div>${!r.ok&&!a.done?`${p.luck&&!r.re?btn('luck','',`Relancer avec la Chance (${p.luck})`,'pri'):''}${p.item==='miroir'&&!p.itemUsed?btn('mirror','','Éclat de miroir : +10','pri'):''}`:''}${a.done?'<p>L\'issue est à la télé.</p>':'<p class="mut">Le maître va révéler l\'issue.</p>'}</div>`}
   if(p.dead&&!a.done){const w=a.whispers[pid],T=a.who.filter(i=>!a.rolls[i]&&!S.players[i].dead);return `<div class="card act"><h2>${fr(a.label)}</h2>${w?`<p>Vous murmurez à ${esc(nm(w))} : +3 à son jet.</p>`:T.length?`<p>À qui murmurez-vous ? Il gagnera +3.</p>${T.map(i=>btn('whisper',i,esc(nm(i)))).join('')}`:'<p>Les dés sont jetés.</p>'}</div>`}
   return pre+`<div class="card"><h2>${fr(a.label)}</h2><p>${a.done?'L\'issue est à la télé.':'Vos compagnons tentent l\'épreuve.'}</p></div>`}
  if(a&&a.k==='vote'&&!a.done)return pre+`<div class="card act"><h2>${fr(a.q)}</h2>${a.opts.map(o=>`<button type="button" class="op ${a.votes[pid]===o.i?'on':''}" data-a="vote" data-x="${o.i}"><b>${fr(o.l)}</b><span>${fr(o.s)}</span></button>`).join('')}${a.votes[pid]!=null?'<p class="mut">Vous pouvez encore changer d\'avis.</p>':''}</div>`;
  if(a&&a.k==='fight'&&!a.done){const ch=a.choices[pid],up=a.foes.filter(f=>f.hp>0);
   if(sp&&sp!=='heal'){const al=sp==='!dictame'||sp==='murmure'||(SPELLS[sp]&&SPELLS[sp].kind==='ally');return `<div class="card act"><h2>${al?'Sur qui ?':'Quelle cible ?'}</h2>${(al?living(S).map(q=>[q.id,q.id===pid?'Vous':q.name,q.hp,q.max]):up.map(f=>[f.id,f.n,f.hp,f.max])).map(([i,n,h,m])=>`<button type="button" class="op tg" data-a="target" data-x="${i}"><b>${esc(n)}</b><span>${h} / ${m} PV${al||!SPELLS[sp]||SPELLS[sp].kind!=='atk'?'':SPELLS[sp].dark?'. Touche toujours':`. Touche avec ${needTxt(hitNeed(p,SPELLS[sp],a.foes.find(f=>f.id===i)))} au dé`}</span>${hpBar(h,m,al?'':'foe')}</button>`).join('')}${btn('cancel','','Changer d\'action')}</div>`}
   if(ch&&sp===null)return `<div class="card act"><h2>${esc(describe(ch))}</h2><p>C'est décidé. Attendez les autres.</p>${btn('spell_','','Changer d\'action')}</div>`;
   if(p.dead)return `<div class="card act"><h2>Que fait votre fantôme ?</h2><button type="button" class="op" data-a="spell" data-x="hanter"><b>Hanter un ennemi</b><span>Il aura -4 à sa prochaine attaque.</span></button><button type="button" class="op" data-a="spell" data-x="murmure"><b>Murmurer à un vivant</b><span>Il aura +3 pour toucher ce round.</span></button></div>`;
   return `<div class="card act"><h2>Round ${a.round} : votre action</h2><p class="tip">${p.hp<=6?'Vous êtes en danger : pensez à Protego ou à un soin.':a.round===1?'Touchez un sort, puis sa cible. Le nombre à côté du sort s\'ajoute au dé.':'Visez à plusieurs le même ennemi pour le faire tomber avant sa riposte.'}</p>${mySpells(p).map(k=>`<button type="button" class="op ${SPELLS[k].dark?'dark':''}" data-a="spell" data-x="${k}"><b>${SPELLS[k].n}${SPELLS[k].st&&SPELLS[k].kind==='atk'?` <small>+${statOf(p,SPELLS[k].st)}</small>`:''}</b><span>${fr(SPELLS[k].d)}</span></button>`).join('')}${!p.itemUsed&&(p.item==='dictame'||p.item==='poudre')?`<button type="button" class="op" data-a="spell" data-x="!${p.item}"><b>${ITEMS[p.item].n}</b><span>${fr(ITEMS[p.item].d)}</span></button>`:''}</div>`}
  if(sp==='heal'&&!p.dead&&!p.itemUsed)return `<div class="card act"><h2>Dictame : sur qui ?</h2>${living(S).map(q=>`<button type="button" class="op tg" data-a="healto" data-x="${q.id}"><b>${q.id===pid?'Vous':esc(q.name)}</b><span>${q.hp} / ${q.max} PV</span>${hpBar(q.hp,q.max)}</button>`).join('')}${btn('cancel','','Fermer')}</div>`;
  if(S.tv.c3)return `<div class="card act"><p>${fr(S.tv.text)}</p>${S.tv.c3==='eq'?S.order.map(i=>`<p class="ic3" style="--h:${HOUSES[S.players[i].house].c}"><b>${esc(S.players[i].name)}${i===pid?' (vous)':''}</b>${esc(S.players[i].trait||HOUSES[S.players[i].house].n)}</p>`).join(''):S.tv.c3.map(c=>`<p class="ic3"><b>${fr(c[0])}</b>${fr(c[1])}</p>`).join('')}</div>`;
  return pre+`<div class="card quiet"><p>${p.dead?'Vous flottez parmi les vivants. Parlez-leur : ils vous entendent à moitié.':'Écoutez, regardez la télé, parlez entre vous.'}</p></div>`}
 H.spell_=()=>{sp='';draw()};
 let actKey='';
 function draw(){
  if(!S){put('#pm',`<div class="card quiet"><p>Recherche de la partie ${esc(code)}...</p><p class="mut">Vérifiez que le maître du jeu a bien ouvert la partie.</p><a href="${esc(baseUrl())}">Saisir un autre code</a></div>`);return}
  const p=me(),k=S.act?S.act.k+S.act.id+(S.act.round||'')+S.act.done:S.scene||'';if(k!==actKey){actKey=k;sp=null;if(p&&S.act&&!S.act.done){navigator.vibrate?.(60);scrollTo(0,0)}}
  $('#pa').hidden=!(p&&S.phase==='play'&&!S.auto);cdSet(S);
  if(!p||edit&&S.phase==='lobby'){if(!p&&S.phase!=='lobby'&&S.order.length>=MAXP){put('#pm','<div class="card"><h2>La table est complète</h2></div>');return}
   put('#ph','');put('#ps','');put('#pc','');put('#pm',create());return}
  edit=false;
  put('#ph',`<div class="ph ${p.dead?'dead':''}" style="--h:${HOUSES[p.house].c}"><div><b>${esc(p.name)}</b><span>${p.dead?'Fantôme':`${p.hp} / ${p.max} PV`}</span></div>${hpBar(p.hp,p.max)}<div class="mc" aria-label="Glas ${S.doom} sur 13">${[...Array(13)].map((_,i)=>`<i class="${i>=S.doom?'on':''}"></i>`).join('')}</div></div>`);
  put('#pm',prompt_(p));
  put('#pc',S.phase==='lobby'?'':`<div class="row wrap ctl">${S.auto&&S.phase==='play'?btn('pause','',S.paused?'Reprendre':'Pause',S.paused?'pri sm':'sm')+((!S.act||S.act.done)?btn('skip','','Passer le texte','sm'):'')+(S.scene==='tuto'||S.scene==='intro'?btn('skiptuto','','Aller à l\'histoire','sm'):''):''}${btn('help','','Mode d\'emploi','sm')}</div>`);
  put('#ps',`${S.phase==='play'?`<details class="sh"><summary>L'histoire jusqu'ici</summary><p class="ic3"><b>Votre but</b>Faire taire la cloche de Hollowmere avant le treizième coup.</p><p class="ic3"><b>En ce moment</b>${fr(OBJ[S.scene]||'')}</p>${(S.path||[]).filter(i=>FAIT[i]&&i!==S.scene).map(i=>`<p>${fr(FAIT[i])}</p>`).join('')}<details><summary>Qui est qui ?</summary>${sceneOf('intro').read[3][2].map(c=>`<p class="ic3"><b>${fr(c[0])}</b>${fr(c[1])}</p>`).join('')}</details></details>`:''}<details class="sh" ${S.phase==='lobby'?'open':''}><summary>Ma fiche</summary>${p.trait?`<p><em>${esc(p.trait)}</em></p>`:''}<div class="g4">${Object.keys(STATS).map(k=>`<div><strong>${statOf(p,k)}</strong>${STATS[k].n}</div>`).join('')}</div><p><b>Chance</b> : ${p.luck}. Relance un jet raté.</p><p><b>${HOUSES[p.house].n}, ${HOUSES[p.house].p.toLowerCase()}</b> : ${fr(HOUSES[p.house].d)}</p><p><b>${ITEMS[p.item].n}</b>${p.itemUsed?' (utilisé)':''} : ${fr(ITEMS[p.item].d)}</p>${p.item==='dictame'&&!p.itemUsed&&!p.dead&&S.phase==='play'&&!(S.act&&S.act.k==='fight'&&!S.act.done)?btn('healopen','','Utiliser le dictame'):''}<h3>Sortilèges</h3>${mySpells(p).map(k=>`<p><b>${SPELLS[k].n}</b> : ${fr(SPELLS[k].d)}</p>`).join('')}</details>`);
 }
 draw();awake();window.__pl={get S(){return S},pid};
}
function route(){const h=location.hash.slice(1);let m;const o=/^(?:j|tv)-([A-Za-z])/.exec(h),want=o&&{G:'glas.html',M:'enquete.html'}[o[1].toUpperCase()];if(want&&!location.pathname.endsWith(want)&&!location.pathname.endsWith(want.replace('.html',''))){location.replace(want+location.hash);return}if(m=/^j-([A-Za-z]{5})$/.exec(h))player(m[1].toUpperCase());else if(m=/^tv-([A-Za-z]{5})$/.exec(h))tv(m[1].toUpperCase());else if(h==='maitre'&&store.get('glas-host'))host(store.get('glas-host'));else home()}
addEventListener('hashchange',()=>{if(location.hash!=='#maitre')location.reload()});
route();
