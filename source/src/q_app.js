/* ===== Meurtre au niveau neuf : interface ===== */
let cdN=0,cdEnd=0;function cdSet(S){if(!S.cd){cdN=0;cdEnd=0}else if(S.cd.n!==cdN){cdN=S.cd.n;cdEnd=Date.now()+S.cd.s*1000}}
setInterval(()=>{const e=$('#cd');if(!e)return;const s=Math.max(0,Math.ceil((cdEnd-Date.now())/1000));e.textContent=cdEnd&&!e.dataset.p&&s?`${s} s`:''},400);
const ICON={lettre:'M8 16h48v32H8zM8 16l24 19 24-19',marteau:'M14 20l12-12 16 16-12 12zM30 32l22 22M10 54h26',dossier:'M8 14h18l5 6h25v32H8zM16 30h32M16 38h24',sphere:'M32 10a18 18 0 1 0 .1 0M20 52h24M24 46h16M24 22a10 10 0 0 1 8-5',lanterne:'M22 20h20v26H22zM26 20c0-12 12-12 12 0M18 50h28M32 26v12'};
const icon=(k,c='')=>`<svg class="ic ${c}" viewBox="0 0 64 64" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;
const rune=(l,c='')=>`<svg class="ru ${c}" viewBox="-1 0 22 24" aria-label="rune"><path d="${RUNES[l]}"/></svg>`;
const dial=t=>{const m=t%60*6,h=(t/60%12)*30;return `<svg class="dial" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29"/>${[...Array(12)].map((_,i)=>`<path d="M32 6v4" transform="rotate(${i*30} 32 32)"/>`).join('')}<path class="hh" d="M32 34V18" transform="rotate(${h} 32 32)"/><path class="mm" d="M32 35V11" transform="rotate(${m} 32 32)"/></svg>`};
const pcol=p=>`style="--h:${HOUSES[p.house].c}"`;
/* visuels d'énigmes */
const VIS={
 bougie:()=>`<svg class="vis" viewBox="0 0 420 200"><g class="rul">${[...Array(13)].map((_,i)=>`<path d="M60 ${180-i*13}h${i%2?10:18}"/>${i%2?'':`<text x="50" y="${184-i*13}">${i}</text>`}`).join('')}<path d="M60 24v156"/></g><rect class="wx" x="100" y="${180-8*13}" width="46" height="${8*13}"/><path class="wk" d="M123 ${180-8*13}v-9"/><path class="sk" d="M123 62c-8-12 8-18 0-32"/><text class="lb" x="123" y="198">Ce qu'il reste</text><g transform="translate(300 98)"><circle class="wa" r="52"/>${[...Array(12)].map((_,i)=>`<path class="wt" d="M0-46v7" transform="rotate(${i*30})"/>`).join('')}<path class="wh" d="M0 0V-26" transform="rotate(${(23+10/60)*30})"/><path class="wh" d="M0 0V-38" transform="rotate(60)"/><path class="cr" d="M-30-40 4-6-8 12 22 44"/></g><text class="lb" x="300" y="176">Montre arrêtée</text><text class="lb" x="300" y="194">à 23 h 10</text></svg>`,
 poison:()=>`<div class="rap"><b>Observations sur le corps</b><ul><li>Lèvres violettes</li><li>Odeur de menthe</li><li>Tasse à peine vidée : mort en une minute environ</li></ul></div>`,
 runes:()=>`<div class="rl2">${PHRASE.split(' ').map(w=>`<span>${[...w].map(l=>rune(l)).join('')}</span>`).join('')}</div>`,
 asc:()=>`<div class="rap"><b>Niveaux du ministère</b><ul><li>Niveau 8 : l'Atrium, où se tient le gala</li><li>Niveau 9 : le bureau de Vale et la salle des sphères</li></ul><p>Heure du meurtre : 22 h 40</p></div>`,
 photo:()=>{const row=(e)=>`<svg class="ph2" viewBox="0 0 400 150">${[...Array(8)].map((_,i)=>{const x=27+i*49.5,gone=e&&(i===3||i===6),h=[0,14,4,9,17,2,12,6][i];return `<path class="ch" d="M${x-17} 146V84h34v62M${x-17} 100h34"/>${gone?'':`<g class="pp"><circle cx="${x}" cy="${64-h/3}" r="12.5"/><path d="M${x-20} 128q0-46 20-46t20 46z"/>${[1,2,5].includes(i)?`<path d="M${x-17} ${54-h/3}h34l-17-${20+h}z"/>`:i%3===0?`<path d="M${x-14} ${56-h/3}h28v-9q-14-9-28 0z"/>`:`<circle cx="${x+9}" cy="${54-h/3}" r="7"/>`}</g>`}`}).join('')}</svg>`;return `<div class="phs"><figure>${row(0)}<figcaption>22 h 30</figcaption></figure><figure>${row(1)}<figcaption>22 h 40</figcaption></figure></div><p class="su">Les places se comptent de 1 à 8, de gauche à droite.</p>`}};
const cards=(L,cls='')=>`<div class="cl ${cls}">${L.map((k,i)=>`<div class="cc" style="animation-delay:${i*.25}s"><b>${fr(CLUES[k].t)}</b><p>${fr(CLUES[k].x)}</p></div>`).join('')}</div>`;

const HELP=[
 ['Le but','<p>Un archiviste, Edgar Vale, a été assassiné au ministère de la Magie. Avant six heures du matin, votre groupe doit désigner <b>le coupable</b> et <b>son mobile</b>. Vous n\'aurez qu\'une seule accusation.</p>'],
 ['Comment se déroule la nuit','<ol><li><b>La scène du crime</b> : trouver l\'heure et la cause de la mort.</li><li><b>Les interrogatoires</b> : trois suspects au choix.</li><li><b>Ce que Vale avait compris</b> : deux énigmes décisives.</li><li><b>Le noir</b> : deux choix qui changent la fin.</li><li><b>Le dernier tour</b> : deux autres suspects et une photo.</li><li><b>L\'accusation</b> : un vote secret, puis la vérité.</li></ol>'],
 ['La télé et le téléphone','<ul><li><b>La télé</b> raconte, montre l\'heure et l\'objectif du chapitre.</li><li><b>Onglet Action</b> : ce que vous devez faire maintenant.</li><li><b>Onglet Dossier</b> : les indices classés par thème, une fiche par suspect, les heures et le rappel de l\'histoire. Vous pouvez marquer un indice comme important.</li><li><b>Onglet Moi</b> : votre talent et votre mission secrète. Ne montrez pas cet écran.</li></ul>'],
 ['Résoudre une énigme','<ol><li>La télé montre un document et pose une question.</li><li>Chaque téléphone affiche un morceau différent de la solution.</li><li>Lisez votre morceau à voix haute et raisonnez ensemble.</li><li>N\'importe qui peut envoyer la réponse.</li></ol><p>Une mauvaise réponse coûte 5 minutes, un indice 10 minutes. Vous ne pouvez pas rester bloqués.</p>'],
 ['Interroger un suspect','<p>Votez pour un suspect, puis pour les questions. Vous avez quatre questions. Certaines n\'apparaissent que si vous avez trouvé la bonne preuve. Écoutez bien : ce qu\'un suspect sait sans devoir le savoir vaut une preuve.</p>'],
 ['Jeux d\'adresse','<ul><li><b>Tracer</b> : suivez le dessin d\'un seul geste du doigt.</li><li><b>Réflexe</b> : touchez l\'écran quand il s\'allume, jamais avant.</li><li><b>Mémoire</b> : reproduisez l\'ordre des lumières.</li></ul><p>Le groupe réussit si au moins la moitié des joueurs réussit. Vous pouvez passer votre tour sans pénaliser personne.</p>'],
 ['Le complice caché (option)','<p>Si l\'option est activée, l\'un de vous travaille pour le tueur. Son téléphone le lui dit. Il gagne si le groupe accuse la mauvaise personne, et peut faire perdre du temps deux fois. Avant l\'accusation, le groupe vote pour le démasquer.</p>'],
 ['En cas de problème','<ul><li><b>« Recherche de la partie... »</b> : l\'écran principal doit rester ouvert et allumé. Vérifiez le code, puis rechargez.</li><li><b>« Connexion... »</b> : changez de réseau, par exemple un partage 4G ou 5G.</li><li><b>Page fermée</b> : rouvrez le même lien, tout est conservé.</li></ul>']];
const HELPGM=['Pour le maître du jeu','<ol><li>Votre écran montre le texte de chaque étape et la solution. Ne le laissez pas voir.</li><li>Lisez à voix haute, jouez les suspects, puis touchez « Suivant ».</li><li>Pendant les votes et les énigmes, laissez parler les joueurs. Vous pouvez trancher ou donner un indice.</li></ol>'];
function help(gm){let d=$('#help');if(!d){d=document.createElement('dialog');d.id='help';document.body.append(d)}d.innerHTML=`<div class="hd"><h2>Mode d'emploi</h2>${btn('helpx','','Fermer','pri sm')}</div>${(gm?[HELPGM,...HELP]:HELP).map(([t,h],i)=>`<details ${i<2?'open':''}><summary>${t}</summary>${h}</details>`).join('')}`;d.showModal();d.scrollTop=0}
H.help=x=>help(x==='gm');H.helpx=()=>$('#help').close();

/* ---------- Accueil ---------- */
function home(){
 const sv=store.get('mini-host');document.body.className='home';let comp=0;
 app.innerHTML=`<main class="hm"><p><a href="./">Tous les scénarios</a></p><p class="ov">Ministère de la Magie, 1979</p><h1>Meurtre au niveau neuf</h1><p class="lead">Un archiviste est mort. Cinq suspects sont enfermés avec vous. Vous avez jusqu'à l'aube. Une enquête d'environ 1 h 30, pour 4 à 10 joueurs.</p>
 <form id="jf" class="jf"><label for="code">Rejoindre une partie</label><div class="row"><input id="code" autocomplete="off" autocapitalize="characters" maxlength="5" placeholder="Code à 5 lettres"><button class="b pri">Rejoindre</button></div></form>
 <h2>Organiser une partie</h2><p class="mut">À faire sur l'appareil relié à la télé.</p>
 <label class="chk"><input type="checkbox" id="cmp"><span><b>Ajouter un complice caché</b><br>Un joueur tiré au sort aide le tueur en secret. À partir de 4 joueurs.</span></label>
 <div class="two"><div>${btn('auto','','Jouer sans maître','pri')}<p>Le narrateur automatique lit et enchaîne tout. Tout le monde joue.</p></div><div>${btn('create','','Jouer avec un maître')}<p>L'un de vous raconte et incarne les suspects.</p></div></div>
 <div class="row wrap">${sv?btn('resume','',`Reprendre la partie ${esc(sv.code)}`):''}${btn('astv','','Utiliser cet écran comme télé','lnk')}${btn('help','','Mode d\'emploi','lnk')}</div>
 <p class="fine">Jeu privé non officiel, créé par des amateurs. L'univers de Harry Potter appartient à ses ayants droit.</p></main>`;
 $('#jf').onsubmit=e=>{e.preventDefault();const c=cleanCode($('#code').value);if(c.length<5)return toast('Le code compte cinq lettres.');location.hash='j-'+c};
 const mk=auto=>host({...newGame(newCode()),auto,complice:$('#cmp').checked?1:0});
 H.create=()=>mk(0);H.auto=()=>mk(1);H.resume=()=>host(store.get('mini-host'));
 H.astv=()=>{const c=cleanCode($('#code').value);if(c.length<5){$('#code').focus();return toast('Saisissez d\'abord le code de la partie.')}location.hash='tv-'+c};
}
/* ---------- Appareil principal ---------- */
function host(S){
 document.body.className='gm';document.title='Meurtre au niveau neuf';S.sid=S.sid||rid();S.net=0;S.netko=0;if(S.dir)S.dir.seen=Date.now();history.replaceState(null,'',baseUrl()+'#maitre');
 const link=baseUrl()+'#j-'+S.code,done=new Set(),hist=[];let n=0,q=false;
 const push=()=>{S.v++;store.set('mini-host',S);render();if(!q){q=true;queueMicrotask(()=>{q=false;net.send({k:'S',s:S})})}};
 const op=f=>{hist.push(JSON.stringify(S));if(hist.length>25)hist.shift();f();tick(S,Date.now());push()};
 const net=new Net(S.code,'host',m=>{
  if(m.k==='H'){net.send({k:'S',s:S});return}
  if(m.k!=='X'||typeof m.pid!=='string'||!/^[a-z0-9]{8,20}$/.test(m.pid))return;
  if(done.has(m.id)){net.send({k:'A',id:m.id,e:done[m.id]});return}
  done.add(m.id);const a=m.a||{},p=S.players[m.pid];let e=null;
  if(a.t==='vox')S.vox=1;else if(a.t==='spoken')S.spoken=a.n;
  else if(a.t==='join')e=addPlayer(S,m.pid,a.c);
  else if(p){if(S.auto&&a.t==='pause')S.paused=!S.paused;else if(S.auto&&a.t==='skip'){if(S.dir&&!voting(S)&&!(['skill','code','talk','accuse'].includes(step(S).t)&&S.st===1))S.dir.skip=1}else e=act(S,p,a)||null}
  done[m.id]=e;net.send({k:'A',id:m.id,e});if(a.t!=='spoken'&&a.t!=='vox')push();
 },k=>{n=k;const el=$('#net');if(el){el.className=k?'ok':'ko';el.textContent=k?'En ligne':'Connexion...'}if(!S.net!==!k){S.net=k;push()}});
 setTimeout(()=>{if(!n){const e=$('#net');if(e)e.textContent='Pas de connexion : changez de réseau';S.netko=1;push()}},15000);
 setInterval(()=>net.send({k:'S',s:S}),8000);setInterval(()=>{if(tick(S,Date.now()))push()},400);awake();
 app.innerHTML=`<header class="gh"><div class="gt"><strong>${esc(S.code)}</strong><span id="net" class="ko">Connexion...</span><span id="gck"></span></div><div class="row wrap">${btn('tv','','Ouvrir l\'écran télé','pri sm')}${btn('link','','Copier le lien joueurs','sm')}${btn('undo','','Annuler','sm')}${btn('voice','','Voix','sm')}${btn('help','gm','Mode d\'emploi','sm')}</div></header><div class="gb"><section id="gmain"></section><aside id="gside"></aside></div>`;
 function render(){
  const o=$('#ov');if(o)o.classList.toggle('off',!S.auto);
  put('#gck',S.phase==='play'?`Nuit : <b>${clock(S.time)}</b>${S.startAt?` · Partie commencée à ${new Date(S.startAt).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}`:''}`:'');
  put('#gmain',main());
  put('#gside',`<h3>Joueurs <small>${S.order.length} sur ${MAXP}</small></h3>${S.order.map(i=>{const p=S.players[i];return `<div class="gp" ${pcol(p)}><b>${esc(p.name)}</b><small>${TALENTS[p.talent].n}${p.used?' (utilisé)':''}${!S.auto&&p.mission?'<br>Mission : '+fr(MISSIONS[p.mission].x):''}${!S.auto&&p.role?'<br><b class="bad">Complice</b>':''}</small>${S.phase==='lobby'?btn('out',i,'Retirer','sm'):''}</div>`}).join('')||'<p class="mut">Personne pour l\'instant.</p>'}${S.phase==='play'&&!S.auto?`<h3>Preuves trouvées</h3>${S.clues.slice().reverse().map(k=>`<p class="gc"><b>${fr(CLUES[k].t)}</b> ${fr(CLUES[k].x)}</p>`).join('')}<h3>Corriger</h3><div class="row wrap">${btn('tm',-10,'-10 min','sm')}${btn('tm',10,'+10 min','sm')}</div><p class="lab">Aller à un chapitre</p><div class="row wrap">${[1,2,3,4,5,6].map(c=>btn('jump',c,String(c),'sm')).join('')}</div>`:''}${S.phase!=='lobby'?`<div class="hr"></div>`:''}${btn('quit','','Quitter et effacer la partie','sm dan')}`)}
 function main(){
  if(S.auto&&S.phase!=='lobby')return `<h2>Narrateur automatique</h2><p>${S.paused?'La partie est en pause.':'Le jeu avance seul.'}</p><div class="col nar">${btn('amenu','','Revenir à l\'écran télé','pri')}${btn('apause','',S.paused?'Reprendre':'Mettre en pause')}${btn('take','','Devenir maître du jeu')}</div>`;
  if(S.phase==='lobby')return `<h2>Réunissez l'équipe</h2>${location.protocol==='file:'?'<p class="warn">Ce fichier est ouvert depuis votre appareil : les téléphones ne peuvent pas l\'atteindre. Mettez-le d\'abord en ligne.</p>':''}<ol class="steps"><li>Ouvrez l'écran télé et affichez-le sur la télé, puis touchez-le pour activer le son.</li><li>Les joueurs scannent le code affiché, ou reçoivent ce lien :<br><a href="${esc(link)}" target="_blank" rel="noopener">${esc(link)}</a></li><li>Chacun choisit son nom et son talent.</li></ol><p>${S.complice?'Complice caché : activé.':'Complice caché : désactivé.'} ${btn('comp','',S.complice?'Désactiver':'Activer','sm')}</p>${S.auto?`<p>La partie démarre quand tous les joueurs sont prêts.</p>${btn('amenu','','Revenir à l\'écran télé','pri')}`:btn('begin','','Commencer l\'enquête','pri big',S.order.length<2)}`;
  if(S.phase==='end')return `<h2>Enquête terminée</h2><p>Le bilan est affiché à la télé.</p>`;
  const p=step(S),o=voting(S)?options(S):null;let h='';
  const txt=S.say&&S.say.t?`<div class="read2">${S.say.w?`<b>${fr(S.say.w)}</b>`:''}<p>${fr(S.say.t)}</p></div>`:'';
  h+=`<p class="lab">Chapitre ${chap(S)||'0 : présentation'}${chap(S)?' : '+CH[chap(S)]:''}</p><p class="obj">${fr(objective(S))}</p>${txt}`;
  if(o){const {c,m,top}=tally(S);h+=`<h3>Vote en cours (${Object.keys(S.votes).length} sur ${S.order.length})</h3><div class="col">${o.map(x=>btn('force',x.k,`${fr(x.l)} <small>${c[x.k]} voix</small>`,m&&top.length===1&&top[0]===x.k?'pri':'')).join('')}</div><p class="mut">Touchez le choix à retenir.</p>${p.t==='itw'?`<p>Questions restantes : ${S.itw.left}. ${btn('next','','Finir l\'interrogatoire','sm')}</p>`:''}`}
  else if(p.t==='code'&&S.st===1)h+=`<h3>Solution : ${fr(p.sol)}</h3><ul>${p.h.map((x,i)=>`<li class="${S.hint>i?'mut':''}">${fr(x)}</li>`).join('')}</ul>${S.bad.length?`<p>Essais : ${S.bad.map(b=>esc(b.g)).join(', ')}</p>`:''}<div class="row wrap">${btn('hint','','Donner un indice (+10 min)','',S.hint>=p.h.length)}${btn('next','','Révéler la solution','')}</div>`;
  else if(p.t==='skill'&&S.st===1)h+=`<p>${Object.keys(S.sk).length} joueurs sur ${S.order.length} ont terminé.</p>${btn('next','','Clore et révéler','pri')}`;
  else if(p.t==='accuse'&&S.st===1)h+=`<p>${Object.keys(S.votes).length} bulletins sur ${S.order.length}.</p>${btn('next','','Dépouiller','pri',!Object.keys(S.votes).length)}`;
  else h+=btn('next','','Suivant','pri big');
  return h}
 Object.assign(H,{
  tv:()=>{window.open(baseUrl()+'#tv-'+S.code,'mini-tv','width=1280,height=720')},
  link:async()=>{try{await navigator.clipboard.writeText(link);toast('Lien copié.')}catch(e){prompt('Lien à envoyer aux joueurs :',link)}},
  undo:()=>{if(!hist.length)return toast('Rien à annuler.');const v=S.v,pl=S.players,or=S.order;S=JSON.parse(hist.pop());S.v=v;or.forEach(i=>{if(!S.players[i]){S.players[i]=pl[i];S.order.push(i)}});S.cd=null;push();toast('Étape précédente rétablie.')},
  begin:()=>op(()=>{begin(S);S.dir={at:Date.now(),seen:Date.now()}}),next:()=>op(()=>{S.dir=S.dir||{at:Date.now(),seen:Date.now()};S.dir.skip=1}),force:k=>op(()=>{S.force=k}),
  hint:()=>op(()=>{const p=step(S);if(p.t==='code'&&S.hint<p.h.length){S.hint++;S.time+=10}}),
  tm:x=>op(()=>{S.time=Math.max(0,S.time+ +x)}),jump:c=>op(()=>{S.i=SCRIPT.findIndex(p=>p.ch===+c);S.itw=null;enter(S);S.dir={at:Date.now(),seen:Date.now()}}),
  comp:()=>{S.complice=S.complice?0:1;push()},out:i=>{if(!confirm(`Retirer ${S.players[i].name} ?`))return;delete S.players[i];S.order=S.order.filter(x=>x!==i);push()},
  voice:()=>{S.voice=!S.voice;push();toast(S.voice?'La télé lira les textes.':'Voix coupée.')},apause:()=>{S.paused=!S.paused;push()},amenu:()=>$('#ov').classList.toggle('mini'),
  take:()=>{if(!confirm('Un joueur devient maître et continue à la main. Continuer ?'))return;S.auto=0;S.paused=0;S.cd=null;push()},
  quit:()=>{if(!confirm('Effacer définitivement cette partie ?'))return;store.del('mini-host');location.href=baseUrl()}});
 if(S.auto){const o=document.createElement('div');o.id='ov';o.innerHTML=`<iframe src="${esc(baseUrl())}#tv-${S.code}" allow="fullscreen; autoplay; screen-wake-lock" title="Écran télé"></iframe><button type="button" data-a="amenu" class="b sm">Menu</button>`;document.body.append(o)}
 render();store.set('mini-host',S);window.__S=()=>S;
}
/* ---------- Télé ---------- */
function tv(code){
 document.body.className='tv';
 app.innerHTML=`<canvas id="cv"></canvas><div class="vig"></div><header id="tt"></header><div id="ts"></div><footer id="tf"></footer><div id="tx" role="status"></div><button id="tstart" type="button"><strong>Meurtre au niveau neuf</strong><span>Touchez l'écran pour activer le son et le plein écran</span></button>`;
 const st=new Stage2($('#cv'));let S=null,key='',sn=null,hr=null,al=null,keep=[],scale=1,fk='';
 $('#tstart').onclick=()=>{Snd.start();awake();document.documentElement.requestFullscreen?.().catch(()=>{});$('#tstart').remove();draw()};
 const SS=window.speechSynthesis;SS&&SS.getVoices();
 const V={'Alastor Maugrey':[.55,.98],'Arthur Weasley':[1.05,1.05],'Séraphine Loxley':[1.3,.92],'Bartemius Croupton':[.7,.95],'Dolores Ombrage':[1.65,.95],'Augustus Rookwood':[.75,.85],'Hector Brume':[.8,.88]};
 function speak(){if(!S.say||S.say.n===sn)return;sn=S.say.n;if(!SS)return;SS.cancel();if(!S.say.t||$('#tstart')||!(S.auto||S.voice))return;
  const vs=SS.getVoices().filter(v=>/^fr/i.test(v.lang)),v=vs.find(v=>/natural|enhanced|premium|google/i.test(v.name))||vs.find(v=>/^fr.FR/i.test(v.lang))||vs[0];if(!v)return;const n=sn,[pi,ra]=V[S.say.w]||[.95,.97];
  keep=(S.say.t.replace(/[«»]/g,'').match(/[^.!?:]+[.!?:]*/g)||[]).map(x=>x.trim()).filter(Boolean).map((x,i,l)=>{const u=new SpeechSynthesisUtterance(x);u.voice=v;u.lang=v.lang;u.pitch=pi;u.rate=ra;if(!i)u.onstart=()=>cl.act({t:'vox'});if(i===l.length-1)u.onend=()=>{if(sn===n)cl.act({t:'spoken',n})};SS.speak(u);return u})}
 const fit=k=>{const e=$('#ts');if(k!==fk){fk=k;scale=1}e.style.fontSize=scale+'em';while(scale>.42&&e.scrollHeight>e.clientHeight+2){scale-=.04;e.style.fontSize=scale+'em'}};addEventListener('resize',()=>fit('r'+Math.random()));
 const names=L=>L.map(i=>`<span ${pcol(S.players[i])}>${esc(S.players[i].name.split(' ')[0])}</span>`).join('');
 const fresh=()=>S.fresh&&S.fresh.length?cards(S.fresh):'';
 const waitN=S=>`<p class="su">${S.order.filter(i=>S.ok[i]).length} sur ${S.order.length} ont lu</p>`;
 function body(){
  if(S.phase==='lobby'){const u=baseUrl()+'#j-'+S.code,qr=qrcode(0,'M');qr.addData(u);qr.make();return `<div class="lb"><div><p class="ov">Ministère de la Magie, 1979</p><h1>Meurtre au niveau neuf</h1><p>${S.netko&&!S.net?'<b class="bad">Pas de connexion au jeu : essayez un autre réseau, par exemple un partage 4G ou 5G.</b>':'Scannez avec l\'appareil photo, ou ouvrez le site et saisissez le code'}</p><div class="cde">${esc(S.code)}</div></div><div class="qr">${qr.createSvgTag({cellSize:4,margin:2,scalable:true})}</div><ul>${S.order.map(i=>`<li ${pcol(S.players[i])}>${esc(S.players[i].name)}<small>${S.ready[i]?'prêt':'se prépare'}</small></li>`).join('')||'<li class="wait">En attente des enquêteurs...</li>'}</ul></div>`}
  const p=step(S);
  if(S.phase==='end'){const {L,t}=score(S);return `<div class="bi"><h1>${rang(t)}</h1><p class="big">${t} points sur 100</p><div class="b2"><ul>${L.map(x=>`<li>${x[0]}<b>${x[1]} / ${x[2]}</b></li>`).join('')}</ul><ul>${S.order.map(i=>{const q=S.players[i],ok=q.role==='complice'?!S.juste:MISSIONS[q.mission]&&MISSIONS[q.mission].f(S,q);return `<li><span ${pcol(q)}>${esc(q.name)}</span><small>${q.role==='complice'?'Complice : '+(ok?'a sauvé le tueur':'a échoué'):fr(MISSIONS[q.mission].x)}</small><b class="${ok?'good':'mut'}">${ok?'réussi':'raté'}</b></li>`}).join('')}</ul></div></div>`}
  switch(p.t){
  case'title':return `<div class="ti"><h1>${fr(p.x)}</h1><p>${fr(p.s)}</p></div>`;
  case'card':return `<div class="ti"><p class="ov">Chapitre ${p.ch} sur 6</p><h1>${CH[p.ch]}</h1><p class="objb"><b>Votre objectif</b>${fr(p.o)}</p></div>`;
  case'intro':return `<div class="in3"><h2>${fr(p.h)}</h2><p class="go">${fr(p.x)}</p><div class="${p.eq?'eq':(p.c3||[]).length>3?'many':''}">${p.eq?S.order.map((i,n)=>`<p style="--h:${HOUSES[S.players[i].house].c};animation-delay:${n*.35}s"><b>${esc(S.players[i].name)}</b>${TALENTS[S.players[i].talent].n}</p>`).join(''):p.c3.map((c,n)=>`<p style="animation-delay:${n*.5+.4}s"><b>${fr(c[0])}</b>${fr(c[1])}</p>`).join('')}</div>${waitN(S)}</div>`;
  case'secret':return `<div class="te"><h2>Votre secret</h2><p class="go">${fr(p.x)}</p>${waitN(S)}</div>`;
  case'sus':{const k=SK[S.sub],s=SUS[k];return `<div class="sp">${icon(s.i,'xl')}<div><p class="ov">Suspect ${S.sub+1} sur 5</p><h1>${fr(s.n)}</h1><h3>${fr(s.r)}</h3><p>${fr(s.d)}</p><p class="al"><b>À 22 h 40</b>${fr(s.ou)}</p></div></div>`.replace('À 22 h 40','Son alibi')}
  case'recap':return `<div class="rc"><h2>Faisons le point</h2><ol>${p.k.map(x=>`<li>${fr(x)}</li>`).join('')}</ol><p class="qq">${fr(p.q)}</p></div>`;
  case'talk':return `<div class="te"><h2>À vous de parler</h2><p class="go">${fr(p.x)}</p><p class="nmz">${names(S.order.filter(i=>S.ok[i]))}</p></div>`;
  case'say':return `<div class="st">${p.w?`<h3>${fr(p.w)}</h3>`:''}<p>${fr(S.say.t)}</p></div>${fresh()}`;
  case'skill':if(S.st<2)return `<div class="te"><h2>${fr(p.l)}</h2><p class="go">${fr(p.g)}</p><p class="su">La moitié du groupe doit réussir.${p.m?` En cas d'échec : ${p.m} minutes perdues.`:''}</p><p class="nmz">${S.order.map(i=>`<span class="${S.sk[i]==null?'at':''}" ${pcol(S.players[i])}>${esc(S.players[i].name.split(' ')[0])}</span>`).join('')}</p></div>`;
   return `<div class="te"><h2 class="${S.res.ok?'good':'bad'}">${S.res.ok?'Réussi':'Raté'} <small>${S.res.w} sur ${S.res.n}</small></h2><p class="go">${fr(S.res.t)}</p></div>${fresh()}`;
  case'code':if(S.st<3)return `<div class="te en"><h2>${fr(p.l)}</h2>${VIS[p.vis]()}<p class="qq">${fr(p.q)}</p><p class="su">Lisez à voix haute le morceau affiché sur votre téléphone.</p>${S.hint?`<p class="hi"><b>Indice</b> ${fr(p.h[S.hint-1])}</p>`:''}${S.bad.length?`<p class="su">Déjà essayé : ${S.bad.map(b=>`<s>${esc(b.g)}</s>`).join(' ')}</p>`:''}</div>`;
   return `<div class="te"><h2 class="${S.solver?'good':''}">${S.solver?'Résolu par '+esc(S.solver):'La solution'}</h2><p class="solu">${fr(p.sol)}</p><p class="go">${fr(p.r)}</p></div>${fresh()}`;
  case'choice':case'pick':case'comp':if(S.st<2||!S.res){const o=options(S);return `<div class="te"><h2 class="${p.q&&p.q.length>90?'lg':''}">${fr(p.q||'Qui voulez-vous interroger ?')}</h2><div class="vo ${p.t}">${o.map(x=>`<div>${p.t==='pick'?icon(SUS[x.k].i):''}<b>${fr(x.l)}</b>${x.s?`<small>${fr(x.s)}</small>`:''}<p class="nmz">${p.t==='comp'?'':names(S.order.filter(i=>S.votes[i]===x.k))}</p></div>`).join('')}</div><p class="su">${p.t==='comp'?`Vote secret : ${Object.keys(S.votes).length} sur ${S.order.length}`:'Votez sur votre téléphone. La majorité décide.'}</p></div>`}
   return `<div class="te"><h2>${fr(S.res.l)}</h2><p class="go">${fr(S.res.t)}</p></div>${fresh()}`;
  case'itw':{if(!S.itw)return '';const s=SUS[S.itw.s];if(S.st===2&&S.log)return `<div class="iw">${icon(s.i,'xl')}<div><h3>${fr(s.n)}</h3><p class="qe">${fr(S.log.q)}</p><p class="an">${fr(S.log.a)}</p></div></div>${fresh()}`;return `<div class="iw">${icon(s.i,'xl')}<div><h3>${fr(s.n)}</h3><p class="su">${S.itw.left} question${S.itw.left>1?'s':''} restante${S.itw.left>1?'s':''}. Votez pour la prochaine.</p><ul class="ql">${qsOf(S,S.itw.s).map(q=>`<li class="${q.need?'nw':''}">${fr(q.q)}<span class="nmz">${names(S.order.filter(i=>S.votes[i]===String(q.i)))}</span></li>`).join('')}</ul></div></div>`}
  case'accuse':return `<div class="te"><h2>L'accusation</h2><p class="go">Chacun vote en secret sur son téléphone : le coupable, puis le mobile.</p><div class="vo pick">${SK.map(k=>`<div>${icon(SUS[k].i)}<b>${fr(SUS[k].n)}</b></div>`).join('')}</div><p class="su">${Object.keys(S.votes).length} bulletins sur ${S.order.length}</p></div>`;
  case'verdict':return `<div class="ti"><p>Le groupe accuse</p><h1>${fr(SUS[S.accuse].n)}</h1><p>${fr(WHY[S.mobile])}</p></div>`;
  case'proofs':return `<div class="rc"><h2>Ce qui la trahissait</h2><ol>${PROOFS.map((x,i)=>`<li style="animation-delay:${i*2.2}s" class="ap">${fr(x[1])}</li>`).join('')}</ol></div>`}
  return ''}
 function draw(){
  if(!S)return;cdSet(S);speak();const p=S.phase==='play'?step(S):null;
  st.set(S.phase==='lobby'?'atrium':S.phase==='end'?'aube':p.bg||'atrium');document.body.classList.toggle('lob',S.phase==='lobby');
  put('#tt',S.phase==='play'?`<div><b>${chap(S)?`Chapitre ${chap(S)} sur 6`:'Présentation'}</b> ${CH[chap(S)]||''}</div><div class="ck">${S.paused?'<b class="ov">Pause</b>':''}<span id="cd"></span>${dial(S.time)}<span><b>${clock(S.time)}</b><small>Ouverture à 6 h</small></span></div>`:'');
  put('#tf',S.phase==='play'&&objective(S)&&p.t!=='card'?`<b>Objectif</b> ${fr(objective(S))}`:'');
  const h=body(),k=[S.phase,S.i,S.st>1?S.st:0,S.sub,S.log?S.log.q:''].join();const ch=put('#ts',h);if(ch||k!==key)fit(k);
  if(k!==key){$('#ts').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:800,easing:'ease-out'});
   if(p){if(p.t==='card'||p.t==='title'||p.t==='verdict')Snd.gong();if(p.fx==='noir'&&S.st<2){Snd.play('death');st.shake=1}if(S.res&&S.st>=2&&(p.t==='skill'||p.t==='code'))S.res.ok?Snd.good():Snd.bad();else if(S.fresh&&S.fresh.length)Snd.clue()}key=k}
  if(hr!==null&&Math.floor(S.time/60)>Math.floor(hr/60))Snd.tone(330,.08,2.5);hr=S.time;
  if(S.alert&&S.alert.n!==al){const f=al!==null;al=S.alert.n;if(f){put('#tx',`<p>${fr(S.alert.t)}</p>`);Snd.bad();clearTimeout(tv.o);tv.o=setTimeout(()=>put('#tx',''),6500)}}else if(al===null)al=0}
 const cl=new Client(code,'tv',rid(),s=>{S=s;draw()});cl.onnet=()=>{if(!S)put('#ts',`<div class="st"><p>Recherche de la partie ${esc(code)}...</p></div>`)};
}
/* ---------- Jeux d'adresse ---------- */
const SHAPES={spirale:[...Array(60)].map((_,i)=>{const a=i/59*Math.PI*3.6,r=.06+i/59*.32;return [.5+Math.cos(a)*r,.5+Math.sin(a)*r]}),eclair:(()=>{const P=[[.62,.1],[.3,.5],[.66,.5],[.36,.9]],o=[];for(let s=0;s<3;s++)for(let i=0;i<20;i++){const t=i/20;o.push([P[s][0]+(P[s+1][0]-P[s][0])*t,P[s][1]+(P[s+1][1]-P[s][1])*t])}o.push(P[3]);return o})()};
function game(el,p,tries,end){
 let left=tries;el.innerHTML=`<div class="gz"><p class="gi">${p.k==='trace'?'Suivez le tracé doré d\'un seul geste, sans lever le doigt. Partez du point clair.':p.k==='reflexe'?'L\'écran va s\'allumer trois fois. Touchez-le aussitôt, jamais avant. Il faut réussir deux fois.':'Cinq lumières vont s\'allumer. Retenez l\'ordre, puis reproduisez-le.'}</p><button type="button" class="b pri big go1">Commencer</button><button type="button" class="b lnk ps">Passer mon tour</button></div>`;
 const z=el.querySelector('.gz');let over=false;const fin=v=>{if(over)return;if(!v&&--left>0){z.innerHTML='<p class="gi bad">Raté. Votre talent vous donne un second essai.</p><button type="button" class="b pri big go1">Réessayer</button>';z.querySelector('.go1').onclick=go;return}over=true;end(v)};
 z.querySelector('.ps').onclick=()=>{over=true;end(2)};z.querySelector('.go1').onclick=go;
 function go(){
  if(p.k==='trace'){z.innerHTML='<canvas class="tc" width="600" height="600"></canvas><p class="gi">Tracez maintenant.</p>';const cv=z.firstChild,c=cv.getContext('2d'),G=SHAPES[p.sh],P=[];let on=false;
   const line=(L,w,col)=>{c.lineWidth=w;c.strokeStyle=col;c.lineCap=c.lineJoin='round';c.beginPath();L.forEach(([x,y],i)=>i?c.lineTo(x*600,y*600):c.moveTo(x*600,y*600));c.stroke()};
   const dr=()=>{c.clearRect(0,0,600,600);line(G,34,'#e0b25a22');line(G,5,'#e0b25a');c.fillStyle='#fff3cf';c.beginPath();c.arc(G[0][0]*600,G[0][1]*600,15,0,7);c.fill();if(P.length>1)line(P,12,'#9fe3c5')};dr();
   const at=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
   cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}on=true;P.length=0;P.push(at(e));dr()};cv.onpointermove=e=>{if(on){P.push(at(e));dr()}};
   cv.onpointerup=cv.onpointercancel=()=>{if(!on)return;on=false;if(P.length<8){P.length=0;dr();return}const D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);const F=[];P.forEach((q,i)=>{const o=P[i-1];if(o){const n=Math.ceil(D(o,q)/.02);for(let k=1;k<=n;k++)F.push([o[0]+(q[0]-o[0])*k/n,o[1]+(q[1]-o[1])*k/n])}});const cov=G.filter(g=>F.some(q=>D(g,q)<.075)).length/G.length,off=F.reduce((s,q)=>s+Math.min(...G.map(g=>D(g,q))),0)/F.length;setTimeout(()=>fin(cov>.82&&off<.05?1:0),350)};window.__trace=()=>G}
  if(p.k==='reflexe'){let r=0,ok=0;z.innerHTML='<button type="button" class="rf"><span>Attendez...</span></button><p class="gi">Lumière 1 sur 3</p>';const b=z.firstChild,i=z.lastChild;let t0=0,tm;
   const rnd=()=>{t0=0;b.className='rf';b.firstChild.textContent='Attendez...';i.textContent=`Lumière ${r+1} sur 3`;tm=setTimeout(()=>{t0=performance.now();b.className='rf li';b.firstChild.textContent='Maintenant !';tm=setTimeout(()=>res(0,'Trop tard'),900)},1400+Math.random()*2600)};
   const res=(v,x)=>{clearTimeout(tm);ok+=v;r++;t0=-1;b.className='rf '+(v?'gd':'bd');b.firstChild.textContent=x;setTimeout(()=>r<3?rnd():fin(ok>=2?1:0),900)};
   b.onpointerdown=e=>{e.preventDefault();if(t0<0)return;if(!t0)res(0,'Trop tôt');else res(1,Math.round(performance.now()-t0)+' ms')};rnd()}
  if(p.k==='memoire'){z.innerHTML=`<div class="mm9">${[...Array(9)].map((_,i)=>`<button type="button" data-i="${i}" aria-label="Globe ${i+1}"></button>`).join('')}</div><p class="gi">Regardez...</p>`;const B=[...z.querySelectorAll('.mm9 button')],i=z.lastChild,Q=[];while(Q.length<5){const x=Math.floor(Math.random()*9);if(x!==Q[Q.length-1])Q.push(x)}window.__memo=Q;let k=-1;
   Q.forEach((x,j)=>setTimeout(()=>{B[x].classList.add('li');setTimeout(()=>B[x].classList.remove('li'),480)},700+j*720));setTimeout(()=>{k=0;i.textContent='À vous.'},700+5*720);
   B.forEach((b,x)=>b.onclick=()=>{if(k<0)return;b.classList.add('li');setTimeout(()=>b.classList.remove('li'),220);if(x!==Q[k]){k=-1;b.classList.add('bd');setTimeout(()=>fin(0),500);return}if(++k===5){k=-1;setTimeout(()=>fin(1),350)}})}
 }
}
/* ---------- Joueur ---------- */
function player(code){
 document.body.className='pl';document.title='Enquête '+code;
 let pid=store.get('mini-pid');if(!pid||!/^[a-z0-9]{8,20}$/.test(pid)){pid=rid();store.set('mini-pid',pid)}
 let S=null,tab='a',gk='',ck='',edit=false,shown=false,ac={},acw='',seen=0;let c=store.get('mini-char')||{name:'',house:'gryffondor',talent:'legilimens'};
 app.innerHTML=`<header id="ph"></header><nav id="pn"></nav><main id="pm"></main><div id="pg"></div><div id="pc"></div>`;
 const cl=new Client(code,'player',pid,s=>{S=s;draw()});cl.onnet=()=>{document.body.classList.toggle('off',!!S&&!cl.ok);if(!S)draw()};
 const me=()=>S&&S.players[pid],go=(a,cb)=>cl.act(a,e=>{if(e)toast(e);cb&&cb(e)});
 Object.assign(H,{
  tab:x=>{tab=x;if(x!=='m')shown=false;if(x==='d'){rub='i';open=null}draw();scrollTo(0,0)},set:x=>{const [k,v]=x.split('|');c[k]=v;grab();ck='';draw()},
  join:()=>{grab();if(!c.name)return toast('Donnez un nom à votre personnage.');go({t:'join',c},e=>{if(!e)edit=false;draw()})},edit:()=>{edit=true;ck='';draw()},
  rnd:()=>{const u=S?S.order.map(i=>S.players[i].name):[];$('#cn').value=pick(NAMES.filter(n=>!u.includes(n)));grab()},
  ready:v=>go({t:'ready',v:v==='1'}),vote:k=>go({t:'vote',k}),ok:()=>go({t:'ok'}),hint:()=>go({t:'hint'}),pause:()=>go({t:'pause'}),skip:()=>go({t:'skip'}),
  talent:()=>go({t:'talent'}),sab:()=>{go({t:'sab'});toast('C\'est fait. Personne ne sait que c\'est vous.')},show:()=>{shown=!shown;draw()},
  ans:k=>go({t:'ans',x:k}),acw:k=>{ac.w=k;draw()},acy:k=>{ac.y=+k;draw()},acc:()=>go({t:'acc',...ac})});
 const grab=()=>{const e=$('#cn');if(e)c.name=e.value.trim();store.set('mini-char',c)};
 document.addEventListener('submit',e=>{if(e.target.id==='af'){e.preventDefault();const i=$('#ai');if(i.value.trim())go({t:'ans',x:i.value},er=>{if(er)i.value=''})}});
 const opt=(a,x,t,d,on,ex='')=>`<button type="button" class="op ${on?'on':''}" data-a="${a}" data-x="${esc(x)}" aria-pressed="${!!on}" ${ex}><b>${t}</b>${d?`<span>${d}</span>`:''}</button>`;
 const create=()=>`<div class="wz"><h2>Qui êtes-vous ?</h2><p class="mut">Une jeune recrue de Maugrey, sortie de Poudlard depuis peu.</p><label for="cn">Nom</label><div class="row"><input id="cn" maxlength="24" value="${esc(c.name)}" autocomplete="off" placeholder="Prénom et nom">${btn('rnd','','Au hasard')}</div><h3>Votre talent</h3>${Object.entries(TALENTS).map(([k,v])=>opt('set','talent|'+k,v.n,fr(v.d),c.talent===k)).join('')}<h3>Votre ancienne maison</h3><p class="mut">Elle choisit votre couleur à la télé.</p><div class="g2">${Object.entries(HOUSES).map(([k,v])=>opt('set','house|'+k,v.n,'',c.house===k,`style="--h:${v.c}"`)).join('')}</div>${btn('join','','Rejoindre l\'enquête','pri big')}</div>`;
 const look=t=>`<div class="card quiet"><p>${t}</p></div>`;
 function action(p){
  if(S.phase==='lobby')return `<div class="card"><h2>Vous êtes de l'équipe</h2><p>${S.auto?'L\'enquête commence quand tous les joueurs sont prêts. Attendez que tout le monde soit arrivé.':'Regardez la télé. Le maître lancera l\'enquête.'}</p>${S.auto?S.ready[pid]?btn('ready','0','Prêt ! Toucher pour annuler','on'):btn('ready','1','Prêt à enquêter','pri big'):''}${btn('help','','Lire le mode d\'emploi (2 min)')}${btn('edit','','Modifier mon personnage')}</div>`;
  if(S.phase==='end')return `<div class="card"><h2>${S.juste?'Affaire résolue':'Affaire classée'}</h2><p>Votre bulletin : ${p.good===2?'coupable et mobile exacts':p.good?'à moitié juste':'à côté'}.</p><p class="mut">Le bilan complet est à la télé.</p></div>`;
  const s=step(S),pr=S.priv[pid]?`<div class="card priv"><p class="lab">Vous seul voyez ceci</p><p>${fr(S.priv[pid])}</p></div>`:'';
  const lu=S.ok[pid]?'<p class="good">C\'est noté. En attente des autres.</p>':btn('ok','','J\'ai lu, on continue','pri big');
  if(s.t==='intro')return `<div class="card act"><h2>${fr(s.h)}</h2><p>${fr(s.x)}</p>${s.eq?S.order.map(i=>`<p class="ic3" ${pcol(S.players[i])}><b>${esc(S.players[i].name)}${i===pid?' (vous)':''}</b>${TALENTS[S.players[i].talent].n} : ${fr(TALENTS[S.players[i].talent].d)}</p>`).join(''):s.c3.map(c=>`<p class="ic3"><b>${fr(c[0])}</b>${fr(c[1])}</p>`).join('')}${lu}</div>`;
  if(s.t==='secret'){const t=TALENTS[p.talent];return `<div class="card act"><h2>${esc(p.name)}</h2><p>Recrue d'Alastor Maugrey. Vous aidez le groupe à trouver l'assassin d'Edgar Vale.</p><p class="ic3"><b>Votre talent : ${t.n}</b>${fr(t.d)}</p>${shown?secretTxt(p):'<p class="mut">Cachez votre écran avant de continuer.</p>'+btn('show','','Révéler mon secret','pri')}${shown||S.ok[pid]?lu:''}</div>`}
  if(s.t==='sus'){const x=SUS[SK[S.sub]];return `<div class="card act"><div class="fh">${icon(x.i)}<div><h2>${fr(x.n)}</h2><small>${fr(x.r)}</small></div></div><p>${fr(x.d)}</p><p class="ic3"><b>Son alibi</b>${fr(x.ou)}</p>${lu}</div>`}
  if(s.t==='code'&&S.st<3){const F=fragsOf(S,s,pid);return pr+`<div class="card act"><h2>${fr(s.l)}</h2><p class="lab">Votre morceau de la solution, à lire aux autres</p>${s.fr==='runes'?`<div class="rk">${F.map(l=>`<span>${rune(l)}<b>${l}</b></span>`).join('')}</div>`:F.map(x=>`<p class="fg">${fr(x)}</p>`).join('')}<p><b>${fr(s.q)}</b></p>${S.hint?s.h.slice(0,S.hint).map(x=>`<p class="tip">Indice : ${fr(x)}</p>`).join(''):''}</div>`}
  if(s.t==='skill')return S.st<2?(S.sk[pid]==null?`<div class="card act"><h2>${fr(s.l)}</h2><p>${fr(s.g)}</p></div>`:`<div class="card act"><h2 class="${S.sk[pid]===1?'good':S.sk[pid]===2?'':'bad'}">${S.sk[pid]===1?'Réussi !':S.sk[pid]===2?'Tour passé':'Raté'}</h2><p>Attendez les autres. L'issue sera à la télé.</p></div>`):look('L\'issue est à la télé.');
  if(voting(S)){const o=options(S).filter(x=>!(s.t==='comp'&&x.k===pid));return pr+`<div class="card act"><h2>${s.t==='pick'?'Qui interroger ?':s.t==='itw'?'Quelle question poser ?':fr(s.q)}</h2>${s.t==='itw'?`<p class="lab">${fr(SUS[S.itw.s].n)} · ${S.itw.left} question${S.itw.left>1?'s':''} restante${S.itw.left>1?'s':''}</p>`:''}${o.map(x=>opt('vote',x.k,fr(x.l),fr(x.s||''),S.votes[pid]===x.k)).join('')}<p class="mut">${S.votes[pid]!=null?'Vote enregistré. Vous pouvez encore changer.':'La majorité décide.'}</p></div>`}
  if(s.t==='talk')return `<div class="card act"><h2>À vous de parler</h2><p>${fr(s.x)}</p><p class="mut">Consultez l'onglet Dossier pendant la discussion.</p>${S.ok[pid]?'<p class="good">Vous êtes prêt. En attente des autres.</p>':btn('ok','','Je suis prêt à continuer','pri big')}</div>`;
  if(s.t==='accuse'&&S.st===1){const v=S.votes[pid];if(v)return `<div class="card act"><h2>Bulletin déposé</h2><p>${fr(SUS[v.w].n)}<br>${fr(WHY[v.y])}</p><p class="mut">Il est secret. Attendez le dépouillement.</p></div>`;return `<div class="card act"><h2>Votre bulletin secret</h2><h3>Qui a tué Edgar Vale ?</h3>${SK.map(k=>opt('acw',k,fr(SUS[k].n),fr(SUS[k].r),ac.w===k)).join('')}<h3>Pourquoi ?</h3>${WHY.map((w,i)=>opt('acy',i,fr(w),'',ac.y===i)).join('')}${btn('acc','','Déposer mon bulletin','pri big',!ac.w||ac.y==null)}</div>`}
  if(s.t==='itw'&&S.st===2&&S.log)return pr+`<div class="card"><p class="lab">${fr(SUS[S.itw.s].n)}</p><p><b>${fr(S.log.q)}</b></p><p class="cit">${fr(S.log.a)}</p></div>`;
  return pr+look(S.fresh&&S.fresh.length?'Nouvelle preuve ajoutée au dossier.':'Écoutez et regardez la télé.')}
 /* Dossier : quatre rubriques, une fiche à la fois */
 let rub='i',open=null,cat='tout',notes=store.get('mini-notes-'+code)||{s:{},f:{},v:[]};const keepN=()=>store.set('mini-notes-'+code,notes);
 const AV=['À voir','Innocent','Suspect'];
 const listOf=()=>{const L=S.clues.slice().reverse();return cat==='tout'?L:cat==='fav'?L.filter(k=>notes.f[k]):L.filter(k=>CX[k][0]===cat)};
 Object.assign(H,{rub:x=>{rub=x;open=null;draw();scrollTo(0,0)},cat:x=>{cat=x;draw()},fiche:x=>{open=x;if(!SUS[x]&&!notes.v.includes(x)){notes.v.push(x);keepN()}draw();scrollTo(0,0)},ferme:()=>{open=null;draw();scrollTo(0,0)},
  fav:k=>{notes.f[k]=!notes.f[k];keepN();draw()},avis:x=>{const [k,v]=x.split('|');notes.s[k]=+v;keepN();draw()},versS:k=>{rub='s';open=k;draw();scrollTo(0,0)}});
 const ligne=k=>`<button type="button" class="li ${notes.v.includes(k)?'':'nv'}" data-a="fiche" data-x="${k}"><b>${fr(CLUES[k].t)}</b>${notes.f[k]?'<i>Important</i>':notes.v.includes(k)?'':'<i>Nouveau</i>'}</button>`;
 function dossier(){
  const nv=S.clues.filter(k=>!notes.v.includes(k)).length;
  const nav=`<div class="rb">${[['i',`Indices${nv?` <i>${nv}</i>`:''}`],['s','Suspects'],['c','Heures'],['h','Histoire']].map(([k,l])=>`<button type="button" class="${rub===k?'on':''}" data-a="rub" data-x="${k}">${l}</button>`).join('')}</div>`;
  if(rub==='i'){
   if(open&&CLUES[open]&&S.clues.includes(open)){const L=listOf(),i=L.indexOf(open),k=open,su=CX[k].slice(1);return nav+`<div class="fc"><p class="lab">${CATS.find(c=>c[0]===CX[k][0])[1]}${i>=0?` · ${i+1} sur ${L.length}`:''}</p><h2>${fr(CLUES[k].t)}</h2><p>${fr(CLUES[k].x)}</p></div>${su.length?`<p class="lab">Concerne</p><div class="row wrap">${su.map(s=>btn('versS',s,fr(SUS[s].n),'sm')).join('')}</div>`:''}<div class="g2 pv">${btn('fiche',L[i-1]||'','Précédent','',!(L[i-1]))}${btn('fiche',L[i+1]||'','Suivant','',!(L[i+1]))}</div><div class="g2">${btn('fav',k,notes.f[k]?'Retirer des importants':'Marquer important',notes.f[k]?'on':'')}${btn('ferme','','Tous les indices')}</div>`}
   const L=listOf(),n=c=>S.clues.filter(k=>CX[k][0]===c).length;
   return nav+(S.clues.length?`<div class="ch">${[['tout','Tous'],...(S.clues.some(k=>notes.f[k])?[['fav','Importants']]:[]),...CATS.filter(c=>n(c[0])).map(c=>[c[0],`${c[1]} (${n(c[0])})`])].map(([k,l])=>`<button type="button" class="${cat===k?'on':''}" data-a="cat" data-x="${k}">${l}</button>`).join('')}</div>${cat==='tout'?CATS.filter(c=>n(c[0])).map(c=>`<h3>${c[1]}</h3>${L.filter(k=>CX[k][0]===c[0]).map(ligne).join('')}`).join(''):L.map(ligne).join('')||'<p class="mut">Rien dans cette rubrique.</p>'}`:'<p class="mut">Aucun indice pour l\'instant. Ils apparaîtront ici au fil de l\'enquête.</p>')}
  if(rub==='s'){
   if(open&&SUS[open]){const k=open,x=SUS[k],C=S.clues.filter(c=>CX[c].includes(k)),a=notes.s[k]||0;return nav+`<div class="fh">${icon(x.i)}<div><h2>${fr(x.n)}</h2><small>${fr(x.r)}</small></div></div><p>${fr(x.d)}</p><p class="ic3"><b>Son alibi</b>${fr(x.ou)}</p><p class="lab">Votre avis, visible de vous seul</p><div class="g3">${AV.map((t,i)=>btn('avis',k+'|'+i,t,a===i?'on':'')).join('')}</div>${C.length?`<h3>Indices liés</h3>${C.map(c=>`<p class="ic3"><b>${fr(CLUES[c].t)}</b>${fr(CLUES[c].x)}</p>`).join('')}`:''}${(S.asked[k]||[]).length?`<details><summary>Ses réponses (${S.asked[k].length})</summary>${S.asked[k].map(i=>`<p class="qa"><b>${fr(ITW[k][i].q)}</b><br>${fr(ITW[k][i].a)}</p>`).join('')}</details>`:'<p class="mut">Pas encore interrogé.</p>'}${btn('ferme','','Tous les suspects')}`}
   return nav+SK.map(k=>`<button type="button" class="li su2" data-a="fiche" data-x="${k}">${icon(SUS[k].i)}<span><b>${fr(SUS[k].n)}</b><small>${fr(SUS[k].r)}</small></span>${notes.s[k]?`<i class="a${notes.s[k]}">${AV[notes.s[k]]}</i>`:''}</button>`).join('')}
  if(rub==='c'){const T=[['21 h','Début du gala dans l\'Atrium.'],...S.clues.filter(k=>CLUES[k].h).map(k=>[CLUES[k].h,CLUES[k].e,CLUES[k].k])].filter((x,i,a)=>a.findIndex(y=>y[0]===x[0]&&y[1]===x[1])===i);const v=h=>{const m=h.split(' h');return +m[0]*60+(+m[1]||0)};if(!S.clues.includes('discours'))T.push(['22 h 30','Discours de Croupton.']);if(!S.clues.includes('toast'))T.push(['23 h 10','Toast général.']);T.sort((a,b)=>v(a[0])-v(b[0]));return nav+`<ol class="tm">${T.map(x=>`<li class="${x[2]?'key':''}"><b>${x[0]}</b><span>${fr(x[1])}</span></li>`).join('')}</ol><p class="mut">En doré : les faits décisifs.</p>`}
  const R=SCRIPT.slice(0,S.i).filter(p=>p.t==='recap').flatMap(p=>p.k),o=objective(S);
  return nav+`<p class="ic3"><b>Votre rôle</b>Vous êtes de jeunes recrues de l'Auror Alastor Maugrey, chargées de l'enquête cette nuit.</p><p class="ic3"><b>Votre but</b>Trouver qui a tué Edgar Vale, et pourquoi, avant six heures du matin.</p><p class="ic3"><b>La victime</b>Edgar Vale, 61 ans, archiviste au niveau neuf. Il savait qui consultait les dossiers secrets.</p>${o?`<p class="ic3 go2"><b>En ce moment</b>${fr(o)}</p>`:''}${R.length?`<h3>Ce que vous avez établi</h3><ul>${R.map(x=>`<li>${fr(x)}</li>`).join('')}</ul>`:''}<details><summary>Les mots à connaître</summary>${SCRIPT.find(p=>p.h==='Le monde en 1979').c3.map(c=>`<p class="ic3"><b>${c[0]}</b>${fr(c[1])}</p>`).join('')}<p class="ic3"><b>Langue-de-plomb</b>Employé du niveau neuf. Il n'a pas le droit de parler de son travail.</p></details>${btn('help','','Mode d\'emploi')}`}
 const secretTxt=p=>p.role==='complice'?`<h2 class="bad">Vous êtes le complice</h2><p>Le tueur est <b>Séraphine Loxley</b>. Vous gagnez si le groupe accuse quelqu'un d'autre. Semez le doute sans vous faire remarquer.</p>`:p.mission?`<h2>Votre mission secrète</h2><p>${fr(MISSIONS[p.mission].x)}</p><p class="mut">Elle s'ajoute à l'enquête et sera dévoilée à la fin. N'en parlez pas.</p>`:'<p>Votre mission arrivera au début de l\'enquête.</p>';
 function moi(p){const t=TALENTS[p.talent];return `<div class="card"><p class="lab">Votre talent</p><h2>${t.n}</h2><p>${fr(t.d)}</p>${p.talent==='duelliste'?'':p.used?'<p class="mut">Déjà utilisé.</p>':btn('talent','','Utiliser maintenant','pri',S.phase!=='play')}${S.priv[pid]?`<p class="cit">${fr(S.priv[pid])}</p>`:''}</div><div class="card"><p class="lab">Secret : cachez votre écran</p>${shown?`${secretTxt(p)}${p.role==='complice'?btn('sab','',`Faire perdre 15 minutes (${p.sab} restants)`,'',!p.sab):''}${btn('show','','Cacher')}`:btn('show','','Révéler mon secret')}</div>`}
 function inputs(){const s=S.phase==='play'&&step(S);if(tab!=='a'||!s)return '';
  if(s.t==='code'&&S.st===1){const f=s.kind==='choix'?s.opts.map((o,i)=>opt('ans',i,fr(o),'',false)).join(''):s.kind==='sus'?SK.map(k=>opt('ans',k,fr(SUS[k].n),'',false)).join(''):`<form id="af" class="row"><input id="ai" autocomplete="off" ${s.kind==='mot'?'autocapitalize="characters" placeholder="Votre mot"':`inputmode="numeric" placeholder="${s.kind==='heure'?'Ex. : 21 h 05':'Ex. : 1 et 2'}"`} aria-label="Votre réponse" maxlength="16"><button class="b pri">Répondre</button></form>`;return `<div class="card act rep"><h3>La réponse du groupe</h3><p class="mut">Mettez-vous d'accord : une erreur coûte 5 minutes.</p>${f}${btn('hint','','Demander un indice (10 minutes)','sm',S.hint>=s.h.length)}</div>`}
  return ''}
 function draw(){
  if(!S){put('#pm',`<div class="card quiet"><p>Recherche de la partie ${esc(code)}...</p><p class="mut">Vérifiez que l'écran principal est ouvert.</p><a href="${esc(baseUrl())}">Saisir un autre code</a></div>`);return}
  cdSet(S);const p=me();
  if(!p||edit&&S.phase==='lobby'){['#ph','#pn','#pg','#pc'].forEach(e=>put(e,''));if(ck!=='c'){ck='c';$('#pm')._h=null;put('#pm',create())}return}
  ck='';edit=false;if(S.phase!=='play'&&tab!=='a')tab='a';
  const s=S.phase==='play'?step(S):{},ak=S.phase+S.i+'.'+(s.t==='sus'?S.sub:'')+(S.st===1?1:0)+(S.log?S.log.i:'');if(ak!==draw.k){draw.k=ak;const need=S.phase==='play'&&S.st===1&&['code','skill','choice','pick','itw','comp','accuse','talk','intro','secret','sus'].includes(s.t);if(need){if(tab!=='d'||s.t!=='talk')tab='a';navigator.vibrate?.(60);scrollTo(0,0)}if(s.t!=='accuse')ac={}}
  put('#ph',`<div class="ph" ${pcol(p)}><b>${esc(p.name)}</b><span><span id="cd"></span>${S.phase==='play'?clock(S.time):''}</span></div>`);
  put('#pn',S.phase==='play'?[['a','Action'],['d','Dossier'],['m','Moi']].map(([k,l])=>`<button type="button" class="${tab===k?'on':''}" data-a="tab" data-x="${k}">${l}${k==='d'&&S.clues.some(c=>!notes.v.includes(c))?`<i>${S.clues.filter(c=>!notes.v.includes(c)).length}</i>`:''}</button>`).join(''):'');if(tab==='d')seen=S.clues.length;
  put('#pm',tab==='d'?dossier():tab==='m'?moi(p):action(p));
  const sg=S.phase==='play'&&s.t==='skill'&&S.st===1&&S.sk[pid]==null;const g=$('#pg');
  if(sg){const k='g'+S.i;if(gk!==k){gk=k;g._h=null;g.innerHTML='';game(g,s,p.talent==='duelliste'?2:1,v=>{go({t:'sk',v});g.innerHTML='<p class="mut">Envoi...</p>'})}g.hidden=tab!=='a'}
  else{if(gk){gk='';g._h=null;g.innerHTML=''}g.hidden=false;put(g,inputs())}
  const canSkip=S.auto&&!voting(S)&&!(['skill','code','talk','accuse'].includes(s.t)&&S.st===1);
  put('#pc',S.phase==='play'?`<div class="row wrap ctl">${S.auto?btn('pause','',S.paused?'Reprendre':'Pause',S.paused?'pri sm':'sm')+(canSkip?btn('skip','','Passer le texte','sm'):''):''}${btn('help','','Mode d\'emploi','sm')}</div>`:'')}
 draw();awake();window.__pl=()=>S;
}
function route(){const h=location.hash.slice(1);let m;const o=/^(?:j|tv)-([A-Za-z])/.exec(h),want=o&&{G:'glas.html',M:'enquete.html'}[o[1].toUpperCase()];if(want&&!location.pathname.endsWith(want)&&!location.pathname.endsWith(want.replace('.html',''))){location.replace(want+location.hash);return}if(m=/^j-([A-Za-z]{5})$/.exec(h))player(m[1].toUpperCase());else if(m=/^tv-([A-Za-z]{5})$/.exec(h))tv(m[1].toUpperCase());else if(h==='maitre'&&store.get('mini-host'))host(store.get('mini-host'));else home()}
addEventListener('hashchange',()=>{if(location.hash!=='#maitre')location.reload()});route();
