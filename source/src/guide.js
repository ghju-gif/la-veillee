/* ===== Pédagogie : entraînement, objectifs, mode d'emploi ===== */
FOES.mannequin={n:'Mannequin',hp:8,def:9,atk:1,dmg:[1,0],tags:[],hint:'Cible d\'exercice : elle frappe à peine.'};
FOES.noye.hint='Craint le feu : Incendio lui fait le double de dégâts.';
FOES.mangemort.hint='Solide et précis. Expelliarmus ou Petrificus l\'empêchent de bien riposter.';
FOES.bella.hint='Frappe plusieurs fois par round quand le groupe est grand. Baissez sa défense avec Finite, puis attaquez tous ensemble.';
SCENES.unshift({id:'tuto',title:'L\'entraînement',place:'Pour apprendre, sans danger',bg:'maison',min:8,
 brief:'Partie d\'essai facultative : une épreuve, un vote et un petit combat. Tout est remis à neuf ensuite (points de vie, Chance, objets, glas). Laissez les joueurs poser leurs questions.',
 read:[
  ['Alastor Maugrey','« Avant de mourir bêtement, on s\'entraîne. Ici, rien ne compte : ni les blessures, ni les objets utilisés. Après, si. »'],
  ['','Trois choses à surveiller. Sous votre nom, vos points de vie : à zéro, votre personnage meurt. En bas, treize bougies : chacune est un coup de cloche, et à treize, tout est perdu. Dans votre main, votre téléphone : c\'est là que vous agissez.']],
 acts:[
  {k:'test',id:'t_calme',label:'Épreuve d\'essai : garder son calme',stat:'volonte',dc:10,who:'tous',
   ok:{t:'Bien. Au moins la moitié du groupe a atteint 10 : l\'épreuve est réussie. C\'est toujours ainsi que l\'on compte.',fx:{}},
   ko:{t:'Raté : moins de la moitié du groupe a atteint 10. Chaque joueur qui a échoué perd 1 point de vie. Dans l\'histoire, ce sera davantage.',fx:{dmg:1}}},
  {k:'vote',id:'t_vote',label:'Vote d\'essai',q:'Maugrey débouche deux flacons. Lequel boire ?',opts:[
   {l:'Le rouge',s:'Il fume un peu',t:'C\'était du sirop de cerise. Retenez la leçon : lisez l\'effet écrit sous chaque choix, discutez, puis votez. La majorité décide.',fx:{}},
   {l:'Le bleu',s:'Il murmure',t:'C\'était de l\'encre. Retenez la leçon : lisez l\'effet écrit sous chaque choix, discutez, puis votez. La majorité décide.',fx:{}}]},
  {k:'fight',id:'t_combat',label:'Combat d\'essai',foes:[['mannequin',0.5]],
   win:{t:'Les mannequins sont en miettes. Vous savez attaquer, vous protéger et vous entraider. Tout est remis à neuf : la vraie nuit commence.',fx:{}}}],
 next:['planque']});
SCENES.unshift({id:'intro',title:'Avant de commencer',place:'Présentation',bg:'maison',min:5,
 brief:'La présentation complète : le monde, le village, l\'équipe, les personnages, le but et les règles. Affichez les pages une à une. Elles apparaissent aussi sur les téléphones.',
 read:[
  ['','Nous sommes en 1979. La magie existe, cachée aux gens ordinaires, et depuis neuf ans une guerre secrète déchire les sorciers.',[['Voldemort','Un mage noir qui veut prendre le pouvoir. On n\'ose pas dire son nom.'],['Les Mangemorts','Ses partisans, masqués et sans pitié.'],['L\'Ordre du Phénix','Un petit groupe qui leur résiste en secret. Vous en faites partie.']]],
  ['','Il y a trois nuits, une cloche a sonné dans un village qui n\'en a jamais eu. Depuis, des habitants disparaissent.',[['Hollowmere','Un village isolé du nord de l\'Angleterre, au bord d\'un lac gelé.'],['La cloche','À chaque coup, quelqu\'un disparaît. Ses proches l\'oublient.'],['Le treizième coup','Personne ne sait ce qu\'il provoquera. Il ne doit pas sonner.']]],
  ['','Vous êtes de jeunes recrues de l\'Ordre, sorties de Poudlard depuis peu. Personne d\'autre n\'est disponible. Voici l\'équipe envoyée là-bas : présentez-vous à voix haute.','eq'],
  ['','Vous croiserez des visages connus. Tous ne sont pas dans votre camp.',[['Albus Dumbledore','Il dirige l\'Ordre et vous confie la mission.'],['Alastor Maugrey','Auror. Il vous entraîne, sans douceur.'],['Lily, Sirius, Remus, Peter','Vos camarades de l\'Ordre.'],['Regulus Black','Le petit frère de Sirius. Il a rejoint l\'ennemi.'],['Severus Rogue','Un Mangemort. Il a connu Lily autrefois.'],['Bellatrix Lestrange','La plus dangereuse des Mangemorts.']]],
  ['','Votre but : trouver la cloche et la faire taire avant le treizième coup. En bas de la télé, treize bougies comptent les coups.',[['Le glas avance','À chaque nouvelle scène, et après certains échecs.'],['Le glas recule','Grâce à certaines réussites.'],['C\'est perdu','Si la treizième bougie s\'éteint, ou si vous mourez tous.']]],
  ['','Le voyage se fait en six étapes. L\'objectif de chacune reste affiché en haut de la télé.',[['1. Londres','Recevoir la mission.'],['2. Le village','Comprendre ce qui s\'y passe.'],['3. L\'auberge ou le cimetière','Vous choisirez.'],['4. Le lac','Premier combat.'],['5. Le bois et la crypte','Trouver la femme de la cloche.'],['6. Le clocher','Combat final.']]],
  ['','Vous jouez avec votre téléphone. La télé raconte, et le téléphone vous dit quand agir.',[['Épreuves','Un dé, plus votre bonus. La moitié des participants doit réussir.'],['Votes','La majorité décide de la suite.'],['Combats','Chacun choisit un sort, puis les ennemis ripostent.'],['Points de vie','À zéro, vous mourez. Votre fantôme peut encore aider.']]]],
 acts:[],next:['tuto','planque']});
const OBJ={intro:'Découvrir l\'histoire et les règles.',tuto:'Apprendre à jouer, sans danger.',planque:'Écouter la mission et choisir une aide avant de partir.',village:'Comprendre où sont passés les habitants, puis choisir une piste.',auberge:'Aider l\'aubergiste et trouver un passage vers la cloche.',cimetiere:'Effacer vos noms des tombes et trouver un passage vers la cloche.',lac:'Survivre aux noyés pour atteindre le clocher.',bois:'Décider si l\'on peut faire confiance à Regulus Black.',crypte:'Libérer la femme qui a fondu la cloche et décider du sort du registre.',clocher:'Vaincre Bellatrix et faire taire la cloche.'};
const FAIT={planque:'L\'Ordre vous a envoyés à Hollowmere. La cloche se nourrit de noms.',village:'Le village est vide. Les habitants ont marché vers le lac.',auberge:'À l\'auberge, des villageois sans visage attendaient, assis à table.',cimetiere:'Au cimetière, vos propres noms étaient gravés sur les tombes.',lac:'Les noyés du lac se sont levés, et vous les avez affrontés.',bois:'Regulus Black vous a appris que l\'ennemi vous attendait : quelqu\'un a parlé.',crypte:'Elspeth Marrow a fondu la cloche pour entendre son fils mort. Le registre contient tous les noms.'};
/* g : objectif, w : ce qu'on gagne */
const GOALS={
 t_calme:{g:'Apprendre à lancer le dé, sans aucun risque.',w:'Vous avez compris la règle principale du jeu.'},
 t_combat:{g:'Mettre tous les mannequins à zéro point de vie.',w:'Vous êtes prêts pour l\'histoire.'},
 plomb:{g:'Découvrir de quoi la cloche se nourrit, avant de partir.',w:'Un indice, et le glas recule d\'un coup.'},
 rat:{g:'Repérer qui, dans la pièce, cache quelque chose.',w:'Un soupçon qui changera l\'épilogue.'},
 glas1:{g:'Garder son nom et sa mémoire malgré le son de la cloche.',w:'Le groupe tient bon, le glas n\'avance pas.'},
 portes:{g:'Trouver de l\'aide ou des indices dans les maisons vides.',w:'Un abri : tout le groupe récupère 3 PV.'},
 nom:{g:'Aider l\'aubergiste à se rappeler qui il est.',w:'Il révèle un passage, et le glas recule d\'un coup.'},
 convives:{g:'Traverser la salle en silence jusqu\'à la sortie.',w:'Personne n\'est attaqué, sauf les maladroits qui sont à peine touchés.'},
 stele:{g:'Effacer vos noms gravés sur les tombes.',w:'Un passage s\'ouvre, et le glas recule d\'un coup.'},
 mains:{g:'Se dégager des mains qui sortent de terre.',w:'Le groupe s\'échappe presque sans blessure.'},
 noyes:{g:'Éliminer tous les noyés qui sortent du lac.',w:'La voie est libre, et tout le groupe récupère 4 PV.'},
 souffle:{g:'Soigner le groupe avant la suite.',w:'Tout le groupe récupère 5 PV.'},
 sonder:{g:'Savoir si Regulus Black dit la vérité, avant de voter sur son sort.',w:'Vous saurez s\'il est sincère.'},
 detraq:{g:'Repousser le froid et le désespoir des Détraqueurs.',w:'Vos souvenirs restent à vous.'},
 rogue:{g:'Convaincre Severus Rogue de vous laisser passer sans se battre.',w:'Il s\'écarte, personne n\'est blessé.'},
 elspeth:{g:'Briser les chaînes de celle qui a fondu la cloche.',w:'Elspeth pourra faire reculer le glas pendant le combat final.'},
 ecriture:{g:'Reconnaître la main qui a trahi votre venue.',w:'Un indice sur le traître, utile pour l\'épilogue.'},
 final:{g:'Mettre Bellatrix et ses alliés à zéro PV avant le treizième coup.',w:'Vous déciderez du sort de la cloche.'},
 don:{g:'Rendre leurs noms aux habitants, au prix d\'une vie.',w:'Tout le village revient.'}};
const goal=a=>GOALS[a.id]||{};
function riskTxt(fx){const o=[];if(!fx)return 'Rien de grave.';
 if(fx.dmg)o.push(`chaque joueur qui rate perd ${fx.dmg} PV`);if(fx.dmgAll)o.push(`tout le groupe perd ${fx.dmgAll} PV`);
 if(fx.doom>0)o.push('le glas avance d\'un coup');if(fx.heal)o.push(`le groupe récupère seulement ${fx.heal} PV`);
 if(!o.length)return 'Vous n\'apprenez rien, mais sans blessure.';const s=o.join(', et ');return s[0].toUpperCase()+s.slice(1)+'.'}
const need=(p,a)=>a.dc-testMod({},p,{whispers:{},...a});
const odds=n=>Math.max(5,Math.min(95,(21-n)*5));
const needTxt=n=>n<=2?'n\'importe quel résultat sauf 1':n>=20?'un 20':`${n} ou plus`;
const hitNeed=(p,s,f)=>f.def-((s.st?statOf(p,s.st):0)-(s.mal||0)+(p.core==='licorne'?1:0)+2);
const ARCH={
 duelliste:{n:'Duelliste',d:'Frappe fort. Simple à jouer.',house:'gryffondor',wood:'chene',core:'dragon',stats:{courage:3,ruse:1,savoir:0,volonte:2},spells:['confringo','incendio','expelliarmus'],item:'dictame'},
 soigneur:{n:'Soigneur',d:'Garde le groupe en vie.',house:'poufsouffle',wood:'noyer',core:'phenix',stats:{courage:1,ruse:0,savoir:3,volonte:2},spells:['episkey','maxima','finite'],item:'dictame'},
 stratege:{n:'Stratège',d:'Gêne les ennemis et brille hors combat.',house:'serdaigle',wood:'ebene',core:'phenix',stats:{courage:0,ruse:3,savoir:2,volonte:1},spells:['petrificus','diffindo','revelio'],item:'miroir'},
 gardien:{n:'Gardien',d:'Résiste à la peur et aux Détraqueurs.',house:'serpentard',wood:'saule',core:'licorne',stats:{courage:1,ruse:2,savoir:0,volonte:3},spells:['patronum','legilimens','maxima'],item:'bezoard'}};
const HELP=[
 ['Le but','<p>Vous formez une seule équipe. Remontez la piste de la cloche de Hollowmere et faites-la taire <b>avant le treizième coup</b>. Chaque bougie éteinte sur la télé est un coup de cloche.</p>'],
 ['Qui fait quoi','<ul><li><b>La télé</b> raconte l\'histoire et montre les résultats. On n\'y touche pas.</li><li><b>Votre téléphone</b> sert à agir : lancer le dé, voter, choisir un sort. Il vibre quand c\'est à vous (sur Android).</li><li><b>Le maître</b> lit l\'histoire et lance les défis. Sans maître, le narrateur automatique s\'en charge.</li></ul>'],
 ['Réussir une épreuve','<ol><li>Lisez l\'objectif et la caractéristique demandée.</li><li>Touchez le dé : il donne un nombre de 1 à 20.</li><li>Le jeu ajoute votre bonus.</li><li>Si le total atteint la difficulté, c\'est réussi.</li></ol><div class="ex"><b>Exemple</b><p>Difficulté 12 en Savoir. Vous avez 3 en Savoir et vous faites 10 au dé : 10 + 3 = 13. Réussi !</p></div><p>À plusieurs, <b>il faut qu\'au moins la moitié réussisse</b>. Un 20 réussit toujours, un 1 échoue toujours. En cas de réussite du groupe, ceux qui ont raté perdent quand même la moitié des PV annoncés.</p>'],
 ['Sauver un jet raté','<ul><li><b>Chance</b> : un jeton relance le dé, une fois par épreuve.</li><li><b>Éclat de miroir</b> : ajoute 10 au résultat, une seule fois dans la partie.</li><li><b>Le bon sort</b> : si l\'épreuve cite un sort que vous connaissez, vous avez +4.</li></ul>'],
 ['Se battre','<ol><li>Tout le monde choisit une action en même temps, puis une cible.</li><li>Les boucliers et les soins passent en premier, puis les attaques.</li><li>Les ennemis encore debout ripostent.</li><li>On recommence jusqu\'à la victoire.</li></ol><p><b>Conseils</b> : visez le même ennemi à plusieurs. Avec moins de 6 PV, lancez Protego. Gardez un soigneur.</p><p>Le <b>sortilège impardonnable</b> touche toujours, mais il fait avancer le glas d\'un coup.</p>'],
 ['Vos caractéristiques','<ul>'+Object.values(STATS).map(s=>`<li><b>${s.n}</b> : ${s.d.toLowerCase().replace('pv','PV')}.</li>`).join('')+'</ul><p>La Ruse vous rend aussi plus difficile à toucher.</p>'],
 ['Si vous mourez','<p>La mort est définitive, mais vous restez dans la partie. Votre fantôme <b>murmure</b> à un vivant (+3 à son jet) ou <b>hante</b> un ennemi (-4 à son attaque).</p>'],
 ['En cas de problème','<ul><li><b>« Recherche de la partie... »</b> : l\'écran principal doit rester ouvert et allumé. Vérifiez le code, puis rechargez la page.</li><li><b>L\'écran principal reste sur « Connexion... »</b> : changez de réseau, par exemple en partage de connexion 4G ou 5G.</li><li><b>Vous avez fermé la page</b> : rouvrez le même lien, votre personnage est conservé.</li></ul>']];
const HELPGM=['Pour le maître du jeu','<ol><li>Lisez le conseil en haut de la scène.</li><li>Affichez chaque texte à la télé, en le lisant à voix haute.</li><li>Lancez les défis un par un, dans l\'ordre. La télé explique la règle aux joueurs.</li><li>Laissez le temps d\'utiliser la Chance, puis révélez l\'issue.</li><li>Passez à la scène suivante.</li></ol><p>Une erreur ? « Annuler la dernière action » revient en arrière. Un joueur a une idée imprévue ? Elle s\'affiche chez vous, avec un bouton pour demander un jet.</p>'];
const helpHtml=gm=>(gm?[HELPGM,...HELP]:HELP).map(([t,h],i)=>`<details ${i<3?'open':''}><summary>${t}</summary>${h}</details>`).join('');
/* --- entraînement : tout remettre à neuf --- */
const _go=goScene;
goScene=function(S,id){
 if(S.scene==='tuto'&&id!=='tuto'){S.order.forEach(i=>{const p=S.players[i];p.hp=p.max;p.dead=false;p.itemUsed=false;p.kills=0;p.luck=2+(p.core==='phenix'?1:0);delete p.diedAt});S.doom=0;S.flags={};S.done={};S.nextEnd=null;S.startAt=Date.now()}
 (S.path=S.path||[]).includes(id)||S.path.push(id);_go(S,id);if(S.voice||S.auto)say(S,(sceneOf(id).place+'. '+sceneOf(id).title+'.'))};
function say(S,t,w){S.say={n:((S.say&&S.say.n)||0)+1,t:t||'',w:w||''}}
const stepMs=ev=>Math.max(850,Math.min(1900,30000/ev.length));
const replayMs=ev=>ev.reduce((s,e)=>s+(e.c==='death'?2600:stepMs(ev)),0)+900;
/* ===== Narrateur automatique ===== */
function director(S,now){ // renvoie true si l'état a changé
 if(S.paused){if(S.dir)S.dir.lag=(S.dir.lag||0)+(now-(S.dir.seen||now));if(S.dir)S.dir.seen=now;return false}
 const d=S.dir||(S.dir={i:0,s:0,at:now});if(d.lag){d.at+=d.lag;d.lag=0}d.seen=now;
 const el=now-d.at,go=(s,ms)=>{d.s=s;d.at=now;d.skip=0;S.cd=ms?{n:((S.cd&&S.cd.n)||0)+1,s:Math.round(ms/1000)}:null;return true};
 const read=()=>{const L=(S.say&&S.say.t||'').length;if(d.skip)return true;if(S.say&&S.spoken===S.say.n)return d.spokeAt?now-d.spokeAt>1800:(d.spokeAt=now,false);return el>(S.vox?L*130+9000:L*72+3500)};
 const next=()=>{d.i++;d.spokeAt=0;return go(0)};
 if(S.phase==='lobby'){const n=S.order.length;if(n>=2&&S.order.every(i=>S.ready&&S.ready[i])){if(!d.s)return go(1,6000);if(el>6000){d.i=0;go(0);goScene(S,'intro');return true}}else if(d.s)return go(0);return false}
 if(S.phase==='end'){const pg=endPages(S);if(d.s===0){d.spokeAt=0;if(d.i===0){say(S,ENDINGS[S.end].title);return go(1)}if(d.i>pg.length)return false;S.tv={n:S.tv.n+1,end:d.i};if(pg[d.i-1]!=='*')say(S,pg[d.i-1]);return go(1)}
  if(d.i<=pg.length&&pg[d.i-1]!=='*'&&read())return next();return false}
 const sc=sceneOf(S.scene),st=['title',...sc.read.map((_,i)=>'r'+i),...(sc.names?['names']:[]),...(['intro','tuto','planque','clocher'].includes(sc.id)?[]:['twist']),...sc.acts.map(a=>'a:'+a.id),'next'];
 const end=x=>{d.i=0;go(0);finish(S,x);return true};
 const stop=()=>sc.id==='tuto'||sc.id==='intro'?null:!living(S).length?'morts':S.doom>=13&&!S.flags.victoire?'treize':null;
 const k=st[d.i];
 if(k==='title'){if(!d.s){d.spokeAt=0;return go(1)}return el>4000&&read()||d.skip?next():false}
 if(k[0]==='r'&&k!=='next'){const r=sc.read[+k.slice(1)];if(!d.s){show(S,r[1],r[0],{c3:r[2]});say(S,r[1]+(r[2]==='eq'?' '+S.order.map(i=>S.players[i].name).join('. ')+'.':(r[2]||[]).map(c=>' '+c[0]+' : '+c[1]).join('')),r[0]);S.reads[S.scene+k.slice(1)]=1;d.spokeAt=0;return go(1)}return read()?next():false}
 if(k==='names'){if(!d.s){show(S,'','',{names:sc.names});say(S,sc.names==='stele'?'Ce sont vos noms.':'Ce sont vos noms qui s\'écrivent.');return go(1)}return el>6000+S.order.length*900||d.skip?next():false}
 if(k==='twist'){if(!d.s){if(Math.random()>.35||stop())return next();const used=S.used||(S.used={}),L=TWISTS.filter((_,i)=>!used[i]);if(!L.length)return next();const t=pick(L);used[TWISTS.indexOf(t)]=1;applyFx(S,t.fx);show(S,t.t);say(S,t.t);d.spokeAt=0;return go(1)}return read()?next():false}
 if(k==='next'){const x=stop()||S.nextEnd;if(x)return end(x);const n=S.goto||sc.next[0];S.goto=null;if(!n)return end('brisee');d.i=0;go(0);goScene(S,n);return true}
 const a=findAct(S,k.slice(2)),A=S.act;
 if(d.s===0){d.spokeAt=0;
  if(stop())return end(stop());if((a.iff&&!S.flags[a.iff])||S.done[a.id]||a.k==='fx')return next();
  const g=goal(a);
  if(a.k==='test'&&a.who==='tous'){startTest(S,a,living(S).map(p=>p.id));say(S,`${a.label}. ${g.g||''} Il faut ${a.dc} en ${STATS[a.stat].n}. Lancez vos dés.`);return go(2,90000)}
  if(a.k==='test'||a.k==='sacrifice'){S.priv={};S.act={k:'vol',id:a.id,label:a.label,stat:a.stat,dc:a.dc,spell:a.spell||null,sac:a.k==='sacrifice',yes:{},no:{}};say(S,`${a.label}. ${g.g||''} Qui se propose ?`);return go(1,45000)}
  if(a.k==='vote'){startVote(S,a);say(S,a.q+' Votez sur vos téléphones.');return go(3,90000)}
  startFight(S,a);say(S,`${a.label}. ${g.g||''} Choisissez vos actions.`);return go(4,120000)}
 if(d.s===1){const L=living(S),all=L.every(p=>A.yes[p.id]||A.no[p.id]),y=L.filter(p=>A.yes[p.id]);
  if(a.k==='sacrifice'){if(y.length&&el>2500){const p=y[0];p.hp=0;p.dead=true;p.diedAt=S.scene;p.gave=1;S.done[a.id]=1;S.nextEnd=a.end;show(S,p.name+'. '+a.t);say(S,p.name+'. '+a.t);return go(9)}
   if(all||el>45000){S.nextEnd='brisee';S.done[a.id]=1;const t='Personne ne s\'avance, et personne ne vous le reproche. Vous levez vos baguettes : il faudra briser la cloche.';show(S,t);say(S,t);return go(9)}return false}
  if((all&&el>2000)||el>45000){const w=y.length?y:[L.slice().sort((p,q)=>need(p,a)-need(q,a))[0]];startTest(S,a,w.map(p=>p.id));say(S,(y.length?'':'Le sort désigne '+w[0].name+'. ')+'Lancez '+(w.length>1?'vos dés.':'le dé.'));return go(2,75000)}return false}
 if(d.s===2){const w=A.who.map(i=>S.players[i]).filter(p=>p&&!p.dead),all=w.every(p=>A.rolls[p.id]);
  if(all&&!d.all){d.all=now}const hope=w.some(p=>{const r=A.rolls[p.id];return r&&!r.ok&&((p.luck&&!r.re)||(p.item==='miroir'&&!p.itemUsed))});
  if((all&&now-d.all>(hope?13000:3500))||el>90000){d.all=0;closeTest(S);say(S,(A.ok?'Réussite. ':'Échec. ')+A.text+' '+(A.notes||[]).join(' '));return go(9)}return false}
 if(d.s===3){const n=S.order.filter(i=>A.votes[i]!=null).length;if((n===S.order.length&&el>4000)||el>90000){const {c}=voteLead(A),m=Math.max(...Object.values(c)),w=pick(A.opts.filter(o=>c[o.i]===m));closeVote(S,w.i);say(S,w.l+'. '+A.text);return go(9)}return false}
 if(d.s===4){if(A.done)return next();const L=living(S);
  if(A.bell&&S.doom>=10&&S.flags.elspeth&&!S.done.note){const n=findAct(S,'note');applyFx(S,n.fx);S.done.note=1;S.tv={n:S.tv.n+1,over:n.t};say(S,n.t);return go(6)}
  if(L.every(p=>A.choices[p.id])){if(!d.all)d.all=now}else d.all=0;
  if((d.all&&now-d.all>1500)||el>120000){d.all=0;const ev=resolveRound(S);d.rep=replayMs(ev);S.say={n:S.say.n+1,t:''};return go(5)}return false}
 if(d.s===5){if(el<d.rep)return false;if(A.done){say(S,A.text);return go(9)}if(stop())return end(stop());say(S,'Round '+A.round+'. Choisissez vos actions.');return go(4,100000)}
 if(d.s===6)return el>16000||d.skip?go(4,100000):false;
 if(d.s===9){if(!read())return false;const x=stop()||S.nextEnd;return x&&sc.id!=='tuto'?end(x):next()}
 return false;
}
