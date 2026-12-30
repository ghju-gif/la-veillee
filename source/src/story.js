/* ===== Règles et contenu ===== */
const STATS={courage:{n:'Courage',d:'Attaquer, foncer, tenir tête'},ruse:{n:'Ruse',d:'Tromper, esquiver, percer à jour'},savoir:{n:'Savoir',d:'Comprendre, soigner, désenvoûter'},volonte:{n:'Volonté',d:'Résister à la peur, endurer (+2 PV par point)'}};
const HOUSES={
 gryffondor:{n:'Gryffondor',c:'#c2483a',p:'Dos au mur',d:'+3 dégâts quand vous êtes à la moitié de vos PV ou moins.'},
 serpentard:{n:'Serpentard',c:'#4f9a78',p:'Coup calculé',d:'Coup critique (dégâts doublés) sur 18, 19 ou 20.'},
 serdaigle:{n:'Serdaigle',c:'#6d95c9',p:'Esprit vif',d:'+2 aux épreuves de Savoir et de Ruse hors combat.'},
 poufsouffle:{n:'Poufsouffle',c:'#d3a94a',p:'Tenir bon',d:'+4 PV, et vos soins rendent 2 PV de plus.'}};
const WOODS={chene:{n:'Chêne',s:'courage'},ebene:{n:'Ébène',s:'ruse'},noyer:{n:'Noyer',s:'savoir'},saule:{n:'Saule',s:'volonte'}};
const CORES={phenix:{n:'Plume de phénix',d:'+1 jeton de Chance'},dragon:{n:'Ventricule de dragon',d:'+1 aux dégâts'},licorne:{n:'Crin de licorne',d:'+1 pour toucher'}};
/* kind: atk | self | ally | all | foe */
const SPELLS={
 stupefix:{n:'Stupéfix',base:1,st:'courage',kind:'atk',die:6,plus:2,d:'Attaque fiable : 1d6+2 dégâts.'},
 protego:{n:'Protego',base:1,kind:'self',d:'Ce round, +5 en défense et dégâts reçus divisés par deux.'},
 confringo:{n:'Confringo',st:'courage',kind:'atk',die:10,plus:3,mal:2,d:'Explosion : 1d10+3 dégâts, mais -2 pour toucher.'},
 incendio:{n:'Incendio',st:'courage',kind:'atk',die:8,plus:1,vs:'mort',d:'1d8+1 dégâts, doublés contre les morts.'},
 diffindo:{n:'Diffindo',st:'ruse',kind:'atk',die:8,plus:2,d:'Entaille : 1d8+2 dégâts, avec la Ruse.'},
 expelliarmus:{n:'Expelliarmus',st:'courage',kind:'atk',die:6,plus:0,fx:'weak',d:'1d6 dégâts, et la cible a -4 à sa prochaine attaque.'},
 petrificus:{n:'Petrificus Totalus',st:'ruse',kind:'atk',die:0,plus:0,fx:'skip',d:'La cible perd son tour (une sorcière d\'élite a seulement -4).'},
 episkey:{n:'Episkey',st:'savoir',kind:'ally',d:'Rend 1d6+2+Savoir PV à un allié ou à vous.'},
 maxima:{n:'Protego Maxima',kind:'all',d:'Ce round, tout le groupe subit 2 dégâts de moins par coup.'},
 patronum:{n:'Spero Patronum',st:'volonte',kind:'atk',die:8,plus:1,vs:'detraqueur',d:'1d8+1 dégâts avec la Volonté. +4 aux épreuves face aux Détraqueurs.'},
 finite:{n:'Finite Incantatem',st:'savoir',kind:'foe',fx:'open',d:'La cible perd 3 en défense jusqu\'à la fin du combat. +4 pour rompre un enchantement.'},
 revelio:{n:'Revelio',kind:'all',fx:'hit',d:'Ce round, +2 pour toucher pour tout le groupe. +4 pour fouiller.'},
 legilimens:{n:'Legilimens',st:'volonte',kind:'foe',fx:'weak',d:'La cible a -4 à sa prochaine attaque. +4 pour sonder quelqu\'un.'},
 impardonnable:{n:'Sortilège impardonnable',base:1,dark:1,kind:'atk',die:12,plus:6,d:'Touche toujours : 1d12+6 dégâts. Mais le glas avance d\'un coup.'}};
const ITEMS={
 dictame:{n:'Fiole de dictame',d:'Rend 10 PV à un allié ou à vous.',use:'ally'},
 poudre:{n:'Poudre d\'obscurité',d:'En combat : -5 à toutes les attaques ennemies ce round.',use:'fight'},
 miroir:{n:'Éclat de miroir',d:'Ajoute 10 à un jet que vous venez de faire.',use:'roll'},
 bezoard:{n:'Bézoard',d:'Automatique : la première fois que vous devriez mourir, vous restez à 1 PV.',use:'auto'}};
const FEARS={
 noir:{n:'Le noir complet',t:'Votre baguette s\'éteint. Dans le noir, quelque chose respire en même temps que vous, un peu en retard.'},
 noyade:{n:'L\'eau profonde',t:'Un goût de vase monte dans votre gorge. Quand vous toussez, c\'est l\'eau du lac qui coule.'},
 oubli:{n:'Être oublié',t:'Vos compagnons se comptent à voix basse. Ils ne vous comptent pas. Personne ne remarque l\'erreur.'},
 feu:{n:'Le feu',t:'La neige sent la cendre. Derrière une fenêtre murée, une maison entière brûle sans un bruit.'},
 enferme:{n:'Être enfermé',t:'Le ciel est trop bas. Vous levez la main et vous touchez du bois, puis de la terre.'},
 morts:{n:'Les morts qui parlent',t:'Une voix que vous aviez enterrée vous demande, très gentiment, pourquoi vous ne venez jamais.'}};
const NPCS=['Albus Dumbledore','Minerva McGonagall','Alastor Maugrey','James Potter','Lily Evans','Sirius Black','Remus Lupin','Peter Pettigrow','Severus Rogue','Regulus Black','Bellatrix Lestrange','Elspeth Marrow','L\'aubergiste'];

const FOES={
 noye:{n:'Noyé',hp:9,def:10,atk:4,dmg:[6,2],tags:['mort']},
 mangemort:{n:'Mangemort',hp:14,def:12,atk:4,dmg:[6,2],tags:[]},
 bella:{n:'Bellatrix Lestrange',hp:26,def:13,atk:6,dmg:[8,4],tags:[],boss:1}};

/* fx : doom, dmg (ceux qui échouent), dmgAll, heal, luck, hpmax, flag, unflag */
const SCENES=[
{id:'planque',title:'La maison sans adresse',place:'Londres, 21 décembre 1979',bg:'maison',min:7,
 brief:'Posez l\'ambiance et laissez chaque joueur se présenter en une phrase : tous sont de jeunes recrues de l\'Ordre du Phénix, sortis de Poudlard depuis un an ou deux. Les épreuves sont facultatives. Faites voter l\'équipement avant de partir.',
 read:[
  ['','La pluie gèle en touchant les vitres. Dans la cuisine d\'une maison que personne ne sait retrouver deux fois, douze chaises entourent la table. Cinq sont vides depuis l\'été. On ne les a pas enlevées.'],
  ['Albus Dumbledore','« Il y a trois nuits, une cloche a sonné à Hollowmere, un village qui n\'a jamais eu de cloche. Au premier coup, un homme a disparu. Au deuxième, sa femme avait oublié qu\'elle était mariée. »'],
  ['Alastor Maugrey','« Treize coups et c\'est fini. J\'ignore ce qui arrive au treizième, et je n\'ai aucune envie de l\'apprendre. L\'Ordre n\'a plus personne. Alors c\'est vous. »'],
  ['','Sur la table, un mouchoir plié. Dedans, une larme de plomb, encore tiède.']],
 acts:[
  {k:'test',id:'plomb',label:'Examiner la larme de plomb',stat:'savoir',dc:12,who:'un',spell:'revelio',
   ok:{t:'Ce plomb vient d\'un cercueil. Un nom y est gravé, si fin qu\'il faut le lire du bout du doigt. Voilà de quoi la cloche se nourrit : un nom par coup.',fx:{flag:'plomb',doom:-1}},
   ko:{t:'Le plomb vous brûle la paume. Au loin, bien trop loin pour être entendue, une cloche répond.',fx:{dmg:2}}},
  {k:'test',id:'rat',label:'Observer ceux qui restent dans la pièce',stat:'ruse',dc:13,who:'un',spell:'legilimens',
   ok:{t:'Quelqu\'un, ici, a peur de vous voir partir. Et plus peur encore de vous voir revenir. Remus fixe la porte. Peter fixe ses mains. Vous ne savez pas lequel des deux silences vous dérange.',fx:{flag:'soupcon'}},
   ko:{t:'Vous ne voyez que des gens fatigués, et la fatigue ressemble à tout.',fx:{}}},
  {k:'vote',id:'equip',label:'Quelle aide emporter ?',q:'Le temps presse. Qui écoutez-vous avant de partir ?',opts:[
   {l:'Lily Evans et ses fioles',s:'+3 PV maximum pour chacun',t:'« Buvez tout, ne sentez pas l\'odeur. » Une chaleur têtue s\'installe sous vos côtes. Lily vérifie chaque écharpe comme si cela pouvait suffire.',fx:{hpmax:3}},
   {l:'Sirius Black et sa bravade',s:'+1 jeton de Chance pour chacun',t:'Sirius lance une pièce, la rattrape, ne regarde pas le résultat. « Si vous croisez mon petit frère là-bas... » Il ne termine pas sa phrase.',fx:{luck:1}},
   {l:'Maugrey et sa leçon',s:'+1 aux dégâts pour chacun',t:'« Visez la gorge. Ne parlez pas. Et ne vous arrêtez pas pour celui qui tombe. » C\'est la leçon la plus courte de votre vie.',fx:{flag:'maugrey'}}]}],
 next:['village']},

{id:'village',title:'Hollowmere',place:'Northumberland, la nuit du solstice',bg:'village',min:7,enter:{doom:1},
 brief:'Le premier glas retentit à l\'arrivée : lancez l\'épreuve de Volonté pour tout le groupe. Ceux qui échouent reçoivent sur leur téléphone une vision liée à leur peur, que personne d\'autre ne voit. Demandez-leur ce qu\'ils avouent aux autres.',
 read:[
  ['','Le transplanage vous dépose dans la neige jusqu\'aux genoux. Hollowmere : quarante toits, pas une fumée. Les portes sont ouvertes. Toutes. Sur chaque table, le couvert est mis.'],
  ['','Dans la neige, des pas sortent des maisons. Ils vont tous vers le lac. Aucun n\'en revient.'],
  ['','Alors la cloche sonne. Vous ne l\'entendez pas avec les oreilles. Vous l\'entendez avec les dents.']],
 acts:[
  {k:'test',id:'glas1',label:'Résister au glas',stat:'volonte',dc:12,who:'tous',fear:1,
   ok:{t:'Le son passe à travers vous et ne trouve rien à emporter. Pas cette fois.',fx:{}},
   ko:{t:'Pendant une seconde, plusieurs d\'entre vous ne savent plus comment ils s\'appellent. La seconde est longue.',fx:{dmg:2,doom:1}}},
  {k:'test',id:'portes',label:'Fouiller les maisons',stat:'savoir',dc:12,who:'un',spell:'revelio',
   ok:{t:'Sous chaque heurtoir, un nom gravé dans le plomb, puis rayé. Sur la dernière porte, le nom est encore entier. Quelqu\'un vit ici.',fx:{heal:3}},
   ko:{t:'Dans la troisième maison, un berceau se balance. Vous refermez la porte. Vous n\'en parlez pas aux autres.',fx:{dmg:2}}},
  {k:'vote',id:'chemin',label:'Où aller ?',q:'Deux lumières dans la nuit. Laquelle suivez-vous ?',opts:[
   {l:'L\'auberge du Pendu Gai',s:'Une fenêtre éclairée, des silhouettes assises',t:'La lumière de l\'auberge est jaune, presque chaude. Personne, à l\'intérieur, ne bouge.',goto:'auberge'},
   {l:'Le cimetière',s:'Une lanterne posée sur une tombe',t:'La grille est ouverte. La lanterne brûle au milieu des croix, et la terre autour est fraîche.',goto:'cimetiere'}]}],
 next:['auberge','cimetiere']},

{id:'auberge',title:'Les convives',place:'L\'auberge du Pendu Gai',bg:'auberge',min:7,enter:{doom:1},
 brief:'Des villageois sans visage sont attablés. Jouez l\'aubergiste : doux, perdu, il cherche son propre nom. S\'il le retrouve, il indique le passage sous le lac, et le groupe gagnera du terrain.',
 read:[
  ['','Onze convives à table, le dos droit, les mains à plat. À la place du visage, la peau est lisse comme un œuf. L\'un d\'eux tient encore sa cuillère.'],
  ['L\'aubergiste','« Installez-vous, installez-vous. Je suis... » Il s\'arrête. Il sourit pour s\'excuser. « C\'est idiot. Je l\'avais sur le bout de la langue. Je suis... »']],
 acts:[
  {k:'test',id:'nom',label:'Aider l\'aubergiste à retrouver son nom',stat:'volonte',dc:13,who:'un',spell:'legilimens',
   ok:{t:'« Tobias », dit-il, et il se met à pleurer. « Tobias Fenn. J\'ai une fille. » Il déplace un tonneau. Derrière, un escalier descend sous le lac. « Elle est passée par là, la femme de la cloche. »',fx:{flag:'passage',doom:-1}},
   ko:{t:'Vous poussez un peu trop fort. Quelque chose cède, sans bruit. L\'aubergiste s\'assoit avec les autres. Son visage est déjà presque lisse.',fx:{dmg:3,doom:1}}},
  {k:'test',id:'convives',label:'Traverser la salle sans réveiller les convives',stat:'ruse',dc:12,who:'tous',
   ok:{t:'Vous passez entre les chaises en retenant votre souffle. Une main frôle une manche. Elle ne se referme pas.',fx:{}},
   ko:{t:'Une latte craque. Onze têtes sans yeux se tournent ensemble. Les mains sont froides, et très, très fortes.',fx:{dmg:4}}}],
 next:['lac']},

{id:'cimetiere',title:'La terre fraîche',place:'Le cimetière de Hollowmere',bg:'cimetiere',min:7,enter:{doom:1},
 brief:'La télé affiche les vrais noms des personnages sur les stèles : laissez un silence. Le message de McGonagall est un point de repos, utile pour respirer avant le lac.',
 names:'stele',
 read:[
  ['','Des tombes ouvertes, une rangée bien droite. La terre est encore souple. Quelqu\'un a creusé ce soir, et il connaissait le compte exact.'],
  ['','Vous levez vos baguettes vers les stèles. Les noms sont déjà gravés.'],
  ['Minerva McGonagall','Un chat d\'argent bondit entre les croix. « Le village a été noyé en 1802. Deux cents personnes. On a bâti le nouveau au-dessus du lac. La cloche ne tue pas les vivants, elle réveille les autres. Revenez. S\'il vous plaît, revenez. »']],
 acts:[
  {k:'test',id:'stele',label:'Effacer vos noms des stèles',stat:'savoir',dc:13,who:'un',spell:'finite',
   ok:{t:'La pierre gémit comme une dent qu\'on arrache. Les lettres coulent. Au fond de la dernière fosse, l\'eau se retire et découvre un passage.',fx:{flag:'passage',doom:-1}},
   ko:{t:'Les lettres s\'enfoncent dans la pierre au lieu de s\'effacer. Une date commence à s\'écrire dessous. Celle d\'aujourd\'hui.',fx:{dmg:3,doom:1}}},
  {k:'test',id:'mains',label:'Échapper aux mains de la terre',stat:'courage',dc:12,who:'tous',
   ok:{t:'Des doigts percent la neige. Vous frappez, vous tirez, vous courez. Personne ne reste en arrière.',fx:{}},
   ko:{t:'On vous prend les chevilles. Dans la terre, c\'est plein de gens, et ils ont froid depuis longtemps.',fx:{dmg:4}}}],
 next:['lac']},

{id:'lac',title:'Le lac se lève',place:'La rive nord',bg:'lac',min:9,enter:{doom:1},
 brief:'Premier combat. Chaque joueur choisit son action sur son téléphone, vous résolvez quand tout le monde est prêt. Rappelez que la mort est définitive, et qu\'un mort continue en fantôme.',
 read:[
  ['','La glace est noire et parfaitement lisse. Dessous, des visages, serrés comme une foule derrière une vitre. Ils regardent tous vers le haut.'],
  ['','Un coup de cloche. La glace se fend d\'une rive à l\'autre, d\'un trait, comme une page. Une main se pose sur le bord. Puis cent.']],
 acts:[
  {k:'fight',id:'noyes',label:'Combat : les noyés',foes:[['noye',1.0]],
   win:{t:'Le dernier noyé s\'effondre en eau. Sur la neige, il reste une alliance et un soulier d\'enfant.',fx:{heal:4}}},
  {k:'test',id:'souffle',label:'Reprendre son souffle et panser les blessures',stat:'savoir',dc:11,who:'un',spell:'episkey',
   ok:{t:'Des mains qui tremblent, des bandages, un murmure. Cela tient. Cela tiendra bien une heure.',fx:{heal:5}},
   ko:{t:'Le froid est plus rapide que vos soins, mais vous gagnez quelques minutes.',fx:{heal:2}}}],
 next:['bois']},

{id:'bois',title:'Le frère de quelqu\'un',place:'Le bois mort, au pied du clocher',bg:'bois',min:7,enter:{doom:1},
 brief:'Regulus Black a dix-huit ans et vient de comprendre à qui il a donné sa vie. Il est sincère, mais arrogant et terrifié. Le vote compte vraiment : allié, il affaiblit Bellatrix au combat final.',
 read:[
  ['','Un jeune homme attend entre les arbres, masque à la main, baguette baissée. Il a le visage de Sirius, en plus sage et en beaucoup plus seul.'],
  ['Regulus Black','« Ne criez pas. Elle est en haut, et elle a l\'ouïe fine. On m\'avait dit que ce serait une guerre. Personne ne m\'avait parlé des enfants. »'],
  ['Regulus Black','« Elle savait que vous viendriez. Le jour, l\'heure, combien vous seriez. Demandez-vous qui le lui a dit. »']],
 acts:[
  {k:'test',id:'sonder',label:'Sonder Regulus',stat:'ruse',dc:13,who:'un',spell:'legilimens',
   ok:{t:'Il dit la vérité. Pire : il espère que vous ne le croirez pas, pour ne pas avoir à être courageux.',fx:{}},
   ko:{t:'Vous voyez un masque, une marque, un nom de famille. Rien qui vous aide à choisir.',fx:{}}},
  {k:'test',id:'detraq',label:'Les Détraqueurs traversent le bois',stat:'volonte',dc:13,who:'tous',fear:1,spell:'patronum',
   ok:{t:'Une lumière blanche court d\'arbre en arbre. Le froid recule, vexé. Regulus regarde vos Patronus comme on regarde une maison éclairée depuis la rue.',fx:{}},
   ko:{t:'Le froid entre. Il fouille. Il emporte quelque chose de petit et de précieux, dont vous ne saurez jamais ce que c\'était.',fx:{dmg:4}}},
  {k:'vote',id:'regulus',label:'Que faire de Regulus ?',q:'Regulus Black attend votre réponse. La cloche aussi.',opts:[
   {l:'Lui faire confiance',s:'Il vous aide, et risque sa vie',t:'Il hoche la tête, une seule fois. « Quand elle lèvera la main gauche, baissez-vous. » Il remet son masque et part devant.',fx:{flag:'regulus'}},
   {l:'Le désarmer et le renvoyer',s:'Prudent : pas d\'allié, pas de traître',t:'Vous brisez sa baguette. Il a l\'air presque soulagé. « Dites à mon frère... » Puis il se ravise, et la neige le prend.',fx:{heal:2}},
   {l:'L\'interroger par la force',s:'Des réponses, à un certain prix',t:'Il parle. Il dit où, combien, comment. Quand c\'est fini, personne ne se regarde. En haut, la cloche a l\'air contente.',fx:{flag:'cruaute',doom:1,luck:1}}]}],
 next:['crypte']},

{id:'crypte',title:'Le registre',place:'Sous le clocher',bg:'crypte',min:9,enter:{doom:1},names:'registre',
 brief:'Severus Rogue garde la porte : jeune, glacial, Mangemort. Le nom de Lily est sa seule faille. Derrière lui, Elspeth Marrow, enchaînée, et le registre où les noms des joueurs s\'écrivent tout seuls. Le vote sur le registre change le combat final et la fin.',
 read:[
  ['Severus Rogue','« Faites demi-tour. » Il a vingt ans à peine, et la voix d\'un homme qui a déjà fini de vivre. « Je ne le proposerai pas deux fois. »'],
  ['','Derrière lui, une vieille femme enchaînée à un pupitre. Sous sa main, une plume court sur la page. Sa main ne bouge pas.'],
  ['Elspeth Marrow','« J\'ai fondu cette cloche pour entendre mon fils une dernière fois. Une seule fois. » Elle rit sans bruit. « Il a répondu. Il répond toujours. Je n\'arrive plus à le faire taire. »']],
 acts:[
  {k:'test',id:'rogue',label:'Faire hésiter Severus Rogue',stat:'ruse',dc:14,who:'un',spell:'legilimens',
   ok:{t:'Quelqu\'un prononce le nom de Lily. Rogue ne cille pas. Il s\'écarte, d\'un pas exactement. « Je ne vous ai pas vus. Et vous n\'avez rien dit. »',fx:{}},
   ko:{t:'« Dommage. » L\'air se fend en lames. Quand vous relevez la tête, il a disparu, et vous saignez.',fx:{dmgAll:3}}},
  {k:'test',id:'elspeth',label:'Libérer Elspeth Marrow',stat:'savoir',dc:13,who:'un',spell:'finite',
   ok:{t:'Les chaînes tombent. Elspeth se frotte les poignets. « Je connais la note qui la fera taire. Amenez-moi là-haut. »',fx:{flag:'elspeth'}},
   ko:{t:'Les chaînes se resserrent. Elspeth ne crie pas. Elle récite des noms, très vite, et l\'un d\'eux est presque le vôtre.',fx:{dmg:4,doom:1}}},
  {k:'test',id:'ecriture',label:'Étudier l\'écriture du registre',stat:'savoir',dc:13,who:'un',spell:'revelio',
   ok:{t:'En marge, une autre main, ronde et appliquée, a noté l\'heure de votre arrivée. Une main que vous avez déjà vue sur un mot laissé dans la cuisine de l\'Ordre.',fx:{flag:'soupcon'}},
   ko:{t:'Les lettres remuent dès qu\'on les fixe. La plume, elle, continue.',fx:{dmg:2}}},
  {k:'vote',id:'registre',label:'Que faire du registre ?',q:'Tous les noms de Hollowmere sont ici. Les vôtres aussi.',opts:[
   {l:'Le brûler',s:'Prive Bellatrix de ses morts, efface le village à jamais',t:'Les pages se tordent. Quarante familles s\'en vont en fumée, et avec elles l\'idée même qu\'elles aient existé. Vos noms brûlent aussi. Vous respirez mieux. Vous avez honte de respirer mieux.',fx:{flag:'brule'}},
   {l:'L\'emporter',s:'Une chance de rendre les noms, mais les morts viendront',t:'Le registre est lourd comme un enfant endormi. À chaque marche, il murmure. Vous apprenez à ne pas écouter.',fx:{flag:'registre'}}]}],
 next:['clocher']},

{id:'clocher',title:'Le treizième coup',place:'Le clocher de Hollowmere',bg:'clocher',min:13,enter:{doom:1},
 brief:'Combat final. La cloche avance d\'un coup à la fin de chaque round. Si elle atteint treize, déclenchez la fin « Le treizième coup ». Si Elspeth est libre, elle peut faire reculer le glas une fois. Après la victoire, lancez le dernier vote.',
 read:[
  ['','Le clocher n\'a pas de toit. La cloche pend au ciel, sans corde, énorme et grise, et elle se balance déjà.'],
  ['Bellatrix Lestrange','« Oh, ils sont venus ! Ils sont venus en entier ! » Elle bat des mains, ravie. « Le Maître voulait une armée. Moi, je voulais surtout voir vos têtes. »']],
 acts:[
  {k:'fight',id:'final',label:'Combat final : Bellatrix Lestrange',bell:1,foes:[['bella',0],['mangemort',0.3],['noye',0.3,'brule']],
   win:{t:'Bellatrix rit encore quand sa baguette lui échappe. Une fumée noire, un éclat de voix, et la tempête l\'avale. La cloche, elle, continue de se balancer.',fx:{flag:'victoire'}}},
  {k:'fx',id:'note',label:'Elspeth chante la note brisée',iff:'elspeth',t:'La vieille femme lève la tête et tient une seule note, fausse, terrible. La cloche se fêle. Quelque part dans le métal, un petit garçon se tait enfin.',fx:{doom:-3}},
  {k:'vote',id:'fin',label:'Dernier choix : la cloche',iff:'victoire',q:'La cloche se balance encore. Il faut en finir.',opts:[
   {l:'La briser',s:'Le glas se tait pour toujours, avec tout ce qu\'il a pris',t:'Vous levez vos baguettes ensemble.',end:'brisee'},
   {l:'Rendre les noms',s:'Il faut le registre, et quelqu\'un pour y inscrire le sien',iff:'registre',t:'La plume attend. Elle veut un nom, un seul, donné de bon cœur.',flag:'offrande',fx:{flag:'offrande'}},
   {l:'La livrer à l\'Ordre',s:'Une arme pareille pourrait gagner la guerre',t:'Vous la descendez dans la neige. Elle ne pèse presque rien.',end:'ordre'}]},
  {k:'sacrifice',id:'don',label:'Un volontaire inscrit son nom',iff:'offrande',end:'noms',t:'La plume s\'arrête. Le nom sèche. La cloche sonne une dernière fois, et le son est presque doux.'}],
 next:[]}
];

const ENDINGS={
 brisee:{title:'Le silence',bg:'aube',t:['La cloche tombe en morceaux qui n\'ont pas le temps de toucher le sol. Le lac se referme. Le jour se lève sur quarante maisons où personne ne rentrera.','Vous marchez longtemps sans parler. C\'est un vrai silence, enfin. Il est à vous. Il faudra apprendre à vivre dedans.']},
 noms:{title:'Les noms rendus',bg:'aube',t:['Une fumée monte d\'une cheminée. Puis d\'une autre. Une porte claque, un chien aboie, une femme crie un prénom, et quelqu\'un répond.','Hollowmere se réveille et ne saura jamais. Au bord du lac, sur une pierre, il y a un nom de plus. Vous repasserez chaque hiver.']},
 ordre:{title:'Une arme pour demain',bg:'maison',t:['Dumbledore regarde la cloche un long moment. Il ne vous félicite pas. « Vous avez bien fait de me l\'apporter », dit-il, et vous entendez qu\'il ment par gentillesse.','La nuit suivante, dans la cave de la maison sans adresse, quelque chose tinte. Un coup. Un seul.']},
 treize:{title:'Le treizième coup',bg:'lac',t:['Le treizième coup ne fait aucun bruit. Le lac se vide, debout, en rangs. Deux cents morts prennent la route du sud, et ils marchent au pas.','Il vous reste vos vies, peut-être, et une seule chose à faire : courir plus vite qu\'eux, et prévenir ceux qui dorment.']},
 morts:{title:'La maison aux chaises vides',bg:'maison',t:['À Londres, la bouilloire siffle. Lily a sorti des tasses, le compte exact. Elle attend l\'aube, puis midi, puis elle range les tasses une par une.','On ne retire pas les chaises.']}};
const CODAS=[
 {iff:'soupcon',t:'Vous rapportez ce que vous savez : quelqu\'un, dans l\'Ordre, a parlé. Sirius regarde Remus. Remus regarde Sirius. Peter ressert du thé à tout le monde. Il ne renverse pas une goutte.'},
 {not:'soupcon',t:'Ce soir-là, on fête votre retour. Peter Pettigrow applaudit plus fort que les autres.'},
 {iff:'regulus',t:'Personne n\'a revu Regulus Black. Quelques semaines plus tard, un elfe de maison rentre seul, trempé, et refuse de dire d\'où il vient.'},
 {iff:'cruaute',t:'Il y a une chose que vous avez faite dans le bois, et dont aucun de vous ne parlera. C\'est à cela que vous vous reconnaîtrez, plus tard.'}];
const TWISTS=[
 {l:'Les lumières s\'éteignent',t:'Toutes les baguettes s\'éteignent en même temps. Quand elles se rallument, vous êtes un de plus. Puis le compte redevient bon.',fx:{}},
 {l:'Un nom murmuré',t:'Quelqu\'un vous appelle par votre prénom, derrière vous, avec la voix de votre mère. Ne vous retournez pas.',fx:{}},
 {l:'Un coup de cloche inattendu',t:'La cloche sonne. Elle ne devait pas. Elle a pris de l\'avance.',fx:{doom:1}},
 {l:'Des traces en trop',t:'Vos traces dans la neige. Vous les comptez. Il y a une paire de pieds nus, au milieu des vôtres, depuis le début.',fx:{}},
 {l:'Un Patronus blessé',t:'Un cerf d\'argent trébuche jusqu\'à vous. La voix de James : « Tenez bon. On cherche un passage. Tenez... » Il s\'éteint, mais il a laissé un peu de chaleur.',fx:{heal:3}},
 {l:'Le froid mord',t:'Le vent tourne et traverse les manteaux comme s\'ils n\'existaient pas.',fx:{dmgAll:2}},
 {l:'Une porte se referme',t:'Au loin, une porte claque. Puis la suivante. Puis la suivante. Cela se rapproche.',fx:{}}];
