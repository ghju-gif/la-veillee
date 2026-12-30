/* ===== Meurtre au niveau neuf : contenu ===== */
const HOUSES={gryffondor:{n:'Gryffondor',c:'#c9574a'},serpentard:{n:'Serpentard',c:'#55a383'},serdaigle:{n:'Serdaigle',c:'#7a9fd1'},poufsouffle:{n:'Poufsouffle',c:'#d9b050'}};
const TALENTS={
 legilimens:{n:'Legilimens',d:'Une fois : après une réponse, vous seul apprenez si le suspect vient de mentir.'},
 briseur:{n:'Briseur de codes',d:'Une fois : pendant une énigme, vous seul recevez un indice, sans perdre de temps.'},
 parleur:{n:'Beau parleur',d:'Une fois : pendant un interrogatoire, le groupe gagne une question de plus.'},
 temps:{n:'Voleur de minutes',d:'Une fois : la nuit recule de vingt minutes.'},
 duelliste:{n:'Fine baguette',d:'Permanent : vous avez droit à deux essais dans les jeux d\'adresse.'}};
const SUS={
 croupton:{n:'Bartemius Croupton',r:'Directeur de la Justice magique',i:'marteau',d:'L\'homme le plus sévère du ministère. Il dirige les Aurors, et n\'aime pas qu\'on lui pose des questions.',ou:'Donnait un discours dans l\'Atrium.'},
 ombrage:{n:'Dolores Ombrage',r:'Employée ambitieuse',i:'dossier',d:'Petite voix, grand sourire. Elle connaît les secrets de tout le monde et veille beaucoup sur les siens.',ou:'Dit n\'avoir pas quitté le buffet.'},
 loxley:{n:'Séraphine Loxley',r:'Secrétaire de Croupton',i:'lettre',d:'Elle tient l\'agenda, le courrier et l\'antichambre de Bartemius Croupton. Vingt-six ans, discrète, toujours la dernière à partir.',ou:'Dit avoir écouté le discours au premier rang.'},
 rookwood:{n:'Augustus Rookwood',r:'Langue-de-plomb',i:'sphere',d:'Il travaille au niveau neuf, à deux portes de la victime, sur des sujets dont il n\'a pas le droit de parler.',ou:'Seul au niveau neuf. Personne ne peut le confirmer.'},
 brume:{n:'Hector Brume',r:'Gardien de nuit',i:'lanterne',d:'Trente ans de rondes, un trousseau de clés et des dettes. C\'est lui qui a trouvé le corps.',ou:'Dit qu\'il était dans sa loge.'}};
const SK=Object.keys(SUS);
/* Indices du dossier. h : heure pour la chronologie */
const CLUES={
 corps:{t:'Le corps',x:'Edgar Vale, archiviste, trouvé à 23 h 15 dans son bureau fermé, au niveau neuf.',h:'23 h 15',e:'Hector Brume découvre le corps.'},
 montre:{t:'La montre truquée',x:'Elle est arrêtée à 23 h 10, mais les aiguilles ont été déplacées à la main.'},
 heure:{t:'La vraie heure de la mort',x:'La bougie prouve que Vale est mort à 22 h 40. À 23 h 10, il était déjà mort depuis une demi-heure.',h:'22 h 40',e:'Mort d\'Edgar Vale.',k:1},
 toast:{t:'Le toast de 23 h 10',x:'À 23 h 10, tout le gala trinquait dans l\'Atrium. L\'heure truquée offre donc un alibi à ceux qui y étaient.',h:'23 h 10',e:'Toast général dans l\'Atrium.'},
 poison:{t:'Le poison',x:'Essence de Tentacula vénéneuse, versée dans le thé. Elle agit en une minute.'},
 serre:{t:'Le bon de la serre',x:'La Tentacula vient de la serre du niveau 4. Le bon de sortie porte le tampon du bureau de Croupton.'},
 tasses:{t:'Deux tasses',x:'Vale a servi le thé à quelqu\'un. Il connaissait son visiteur et ne s\'en méfiait pas.'},
 runes:{t:'La dernière note de Vale',x:'« Je sais qui vend les adresses. Elle ouvre son courrier. »',k:1},
 badge:{t:'Le badge de Croupton',x:'Il est descendu au niveau neuf à 22 h 35 et remonté à 22 h 45, pendant que Croupton parlait devant 200 témoins. Quelqu\'un d\'autre le portait.',h:'22 h 35',e:'Le badge de Croupton descend au niveau neuf.',k:1},
 asc_ombrage:{t:'Ombrage au niveau neuf',x:'Son badge descend à 22 h 10 et remonte à 22 h 25.',h:'22 h 10',e:'Ombrage descend au niveau neuf. Elle remonte à 22 h 25.'},
 discours:{t:'L\'alibi de Croupton',x:'De 22 h 30 à 22 h 45, il parle à la tribune devant 200 personnes.',h:'22 h 30',e:'Discours de Croupton, jusqu\'à 22 h 45.'},
 sanslettre:{t:'La lettre jamais reçue',x:'Croupton affirme n\'avoir reçu aucune lettre de Vale cette année.'},
 antichambre:{t:'Le badge sur le bureau',x:'Croupton laisse son badge sur son bureau. Pour l\'atteindre, il faut passer devant sa secrétaire.'},
 cellules:{t:'Le secret de Croupton',x:'Après son discours, il interrogeait un prisonnier sans mandat.',h:'22 h 47',e:'Croupton est aux cellules, sans mandat.'},
 courrier:{t:'Qui ouvre le courrier ?',x:'C\'est Séraphine Loxley qui ouvre tout le courrier de Croupton, depuis quatre ans.'},
 buffet:{t:'L\'alibi d\'Ombrage',x:'Un photographe l\'a prise au buffet à 22 h 40.'},
 vivant:{t:'Vale attendait quelqu\'un',x:'À 22 h 25, Ombrage l\'a vu vivant. Il préparait deux tasses de thé.',h:'22 h 25',e:'Vale est vivant et prépare deux tasses.'},
 famille:{t:'Le secret d\'Ombrage',x:'Elle a volé aux archives son propre dossier de famille, pour cacher ses origines.'},
 frere:{t:'Le frère de Loxley',x:'Tom, le frère de Séraphine Loxley, ne donne plus de nouvelles depuis l\'été.'},
 talons:{t:'Des talons dans le couloir',x:'Rookwood a entendu des pas légers et pressés, des talons, vers 22 h 45.',h:'22 h 45',e:'Des talons pressés dans le couloir du niveau neuf.'},
 adresses:{t:'Les adresses vendues',x:'Quelqu\'un du ministère vend des adresses aux Mangemorts. Trois familles attaquées depuis septembre.'},
 cartes:{t:'L\'alibi de Brume',x:'À 22 h 40, il jouait aux cartes avec Arthur Weasley, qui le confirme.'},
 porte:{t:'La porte du bureau',x:'Elle se verrouille seule. Pour entrer, il faut un badge de directeur ou le passe du gardien. Pour sortir, rien.'},
 plateau:{t:'Le plateau du toast',x:'Au toast, Séraphine Loxley portait le plateau. Elle tremblait.'},
 bonnenuit:{t:'Le badge à 22 h',x:'À 22 h, Brume a vu le badge de Croupton sur son bureau. Loxley fermait l\'antichambre.',h:'22 h 00',e:'Le badge de Croupton est encore sur son bureau.'},
 the:{t:'Le thé de Loxley',x:'Elle a dit : « Mourir seul devant son thé. » Personne ne lui avait parlé du thé.'},
 finale:{t:'La fin du discours',x:'Loxley ne sait pas comment le discours s\'est terminé.'},
 encre:{t:'Le mot du thermos',x:'Le thé qui a empoisonné Brume venait avec un mot gentil, écrit à l\'encre violette. Seule la Justice magique utilise cette encre.'},
 gant:{t:'Le gant et le badge',x:'L\'ombre a jeté dans la fontaine le badge de Croupton et un gant de soirée, très petit.'},
 alarme:{t:'L\'alarme des sphères',x:'À 22 h 38, une alarme sonne dans la salle des sphères, à l\'autre bout du niveau : Rookwood y était, donc loin du bureau de Vale.',h:'22 h 38',e:'Rookwood déclenche l\'alarme de la salle des sphères.'},
 pleurs:{t:'Le témoignage de Rookwood',x:'À 22 h 45, il a vu une femme sortir du bureau de Vale. Elle pleurait.'},
 photo:{t:'Les places vides',x:'À 22 h 40, deux places du premier rang sont vides : celle de Loxley et celle d\'Ombrage.',k:1}};
/* Questions. c : indice gagné, need : indice requis, after : question requise, lie : mensonge */
const ITW={
 croupton:[
  {q:'Où étiez-vous à 22 h 40 ?',a:'« À la tribune. Deux cents personnes m\'écoutaient. Certaines ont même applaudi. »',c:'discours'},
  {q:'Vale vous avait-il écrit ?',a:'« Il m\'écrivait trois fois par an pour réclamer des étagères. Cette année, rien. Pas une seule lettre. » Il fronce les sourcils, comme s\'il venait seulement d\'y penser.',c:'sanslettre'},
  {q:'Qu\'avez-vous fait après le discours ?',a:'« J\'ai salué des gens. » Il ne dit pas lesquels. Ses manchettes blanches sont tachées de suie.',lie:1},
  {q:'D\'où vient la suie sur vos manchettes ?',after:2,a:'« Des cellules. J\'interrogeais un prisonnier, sans mandat. Écrivez-le si vous y tenez. Vous ne retrouverez jamais de travail. »',c:'cellules'},
  {q:'Où est votre badge en ce moment ?',need:'badge',a:'Il ouvre sa veste. Il la referme. « Sur mon bureau. Toujours. Pour l\'atteindre, il faudrait passer devant ma secrétaire. »',c:'antichambre'},
  {q:'Qui ouvre votre courrier ?',need:'runes',a:'« Miss Loxley. Depuis quatre ans. Elle est irréprochable. » Puis il se tait, et c\'est un très long silence.',c:'courrier'}],
 ombrage:[
  {q:'Où étiez-vous à 22 h 40 ?',a:'« Mais au buffet, voyons ! Demandez au photographe. J\'ai souri. » Elle vous montre comment.',c:'buffet'},
  {q:'Avez-vous vu Edgar Vale ce soir ?',a:'« Vers 22 h 25. Il faisait chauffer de l\'eau. Deux tasses. Il attendait sûrement quelqu\'un de bien élevé. » Elle porte la main à sa bouche. Elle vient d\'avouer qu\'elle était en bas.',c:'vivant'},
  {q:'Pourquoi être descendue au niveau neuf ?',need:'badge',a:'« Je cherchais les toilettes. » Il y en a deux à l\'Atrium, et aucune au niveau neuf.',lie:1},
  {q:'Qu\'avez-vous pris aux archives ?',after:2,a:'Le sourire reste. Les yeux, non. « Un dossier de famille. Le mien. Il contenait... des erreurs. »',c:'famille'},
  {q:'Que pensez-vous de Séraphine Loxley ?',a:'« Charmante. Si fatiguée ! On dit que son frère a disparu cet été. C\'est triste, les familles, n\'est-ce pas ? »',c:'frere'},
  {q:'Qui voulait du mal à Edgar Vale ?',a:'« À ce monsieur poussiéreux ? Personne. C\'est toujours ce qu\'on dit des gens qui savent trop de choses. »'}],
 rookwood:[
  {q:'Où étiez-vous à 22 h 40 ?',a:'« Dans mon bureau, seul. Voyez-vous, les Langues-de-plomb ont un grand avantage : personne ne nous demande jamais ce que nous faisons. »',lie:1},
  {q:'Avez-vous entendu quelque chose ?',a:'« Des talons, vers 22 h 45. Des pas légers, pressés. Monsieur Croupton ne porte pas de talons, que je sache. »',c:'talons'},
  {q:'Pourquoi tuer un archiviste ?',a:'« Quelqu\'un vend des adresses. Tout le niveau le murmure. Vale comptait qui consultait quels dossiers. Un homme qui compte finit toujours par trouver. »',c:'adresses'},
  {q:'Montrez-nous votre avant-bras gauche.',a:'« Avez-vous un mandat ? » Il reboutonne sa manche avec beaucoup de soin. « Non ? Quel dommage. »'},
  {q:'Que cachez-vous dans la salle des sphères ?',a:'« De la poussière et des mauvaises nouvelles. » C\'est peut-être une plaisanterie. Sa main s\'est posée sur sa poche.',lie:1}],
 brume:[
  {q:'Où étiez-vous à 22 h 40 ?',a:'Il fixe ses chaussures. « Dans ma loge. Je jouais aux cartes avec Arthur Weasley. Il y avait une bouteille. Ne le dites pas à Maugrey. » Maugrey est juste derrière lui.',c:'cartes'},
  {q:'La porte était-elle fermée à clé ?',a:'« Elle se ferme toute seule. Pour entrer, il faut un badge de directeur, ou mon passe. Pour sortir, il suffit de sortir. »',c:'porte'},
  {q:'Deviez-vous de l\'argent à Vale ?',a:'« À lui, à la cantine, à tout le monde. Il ne m\'a jamais rien réclamé. Il disait que je lui rendrais ça en conversation. » Il se mouche.'},
  {q:'Comment était le toast de 23 h 10 ?',a:'« Tout le beau monde était là. Miss Loxley portait le plateau. Elle tremblait, la pauvre. Il faisait pourtant une chaleur... »',c:'plateau'},
  {q:'Avez-vous vu le badge de Croupton ?',need:'badge',a:'« À ma ronde de 22 h, il était sur son bureau. Miss Loxley fermait l\'antichambre. Elle m\'a dit bonne nuit. C\'était tôt, pour une bonne nuit. »',c:'bonnenuit'}],
 loxley:[
  {q:'Où étiez-vous à 22 h 40 ?',a:'« Au premier rang, pour le discours de Monsieur Croupton. Je l\'avais tapé moi-même. »',lie:1},
  {q:'Connaissiez-vous Edgar Vale ?',a:'« Un homme si doux. » Elle lisse sa jupe. « Mourir seul devant son thé, un soir de fête... »',c:'the'},
  {q:'Comment s\'est terminé le discours ?',a:'« Par un appel au courage, comme toujours. » Maugrey grogne : Croupton a changé la fin au dernier moment. Elle rougit. « Je... je n\'ai pas bien entendu. »',c:'finale'},
  {q:'Avez-vous de la famille ?',a:'« Un frère, Tom. Il voyage. » Elle a répondu avant la fin de votre question. « Il écrit peu. » Maugrey tourne une page du dossier : Tom Loxley, disparu en juillet.',c:'frere',lie:1},
  {q:'Qui peut prendre le badge de Croupton ?',need:'badge',a:'« N\'importe qui. Il reste sur le bureau. Il suffit de passer devant... » Elle s\'arrête. « Devant moi. »',c:'antichambre'},
  {q:'Avez-vous lu une lettre de Vale à Croupton ?',need:'runes',a:'« J\'ouvre tout son courrier, c\'est mon travail. Mais de Vale ? Non. Jamais. Aucune. » Trois réponses pour une seule question.',c:'courrier',lie:1}]};
const POIS=['Essence de Tentacula','Belladone','Venin d\'Acromantule','Goutte du Mort vivant'];
const WHY=['Pour cacher la vente des adresses','Pour ne pas rembourser une dette','Pour récupérer un dossier de famille','Pour voler une prophétie'];
const F=S=>S.flags;
const has=(S,c)=>S.clues.includes(c);
const CH=['','La scène du crime','Les interrogatoires','Ce que Vale avait compris','Le noir','Le dernier tour','L\'accusation'];
const add=m=>S=>{S.time+=m};
const flag=(k,m)=>S=>{S.flags[k]=1;if(m)S.time+=m};
const SCRIPT=[
 /* Prologue */
 {t:'title',bg:'atrium',x:'Meurtre au niveau neuf',s:'Ministère de la Magie, Londres. Nuit du 21 décembre 1979.'},
 {t:'choice',id:'connu',intro:1,bg:'atrium',q:'Avez-vous déjà joué à cette enquête ?',opts:[
  {l:'Non, présentez-nous tout',s:'L\'histoire, les personnages et les règles, en 6 minutes environ',r:''},
  {l:'Oui, version courte',s:'Seulement votre rôle, puis l\'enquête',r:'',to:'secret'}]},
 {t:'intro',bg:'atrium',h:'Le monde en 1979',x:'La magie existe, cachée aux gens ordinaires. Depuis neuf ans, une guerre secrète déchire les sorciers britanniques.',c3:[['Voldemort','Un mage noir qui veut prendre le pouvoir. La plupart des gens n\'osent pas dire son nom.'],['Les Mangemorts','Ses partisans. Ils agissent masqués, et certains travaillent ici, au ministère.'],['Les Aurors','Les enquêteurs qui les combattent. Ce soir, c\'est Alastor Maugrey qui commande.']]},
 {t:'intro',bg:'ascenseur',h:'Les lieux',x:'Le ministère de la Magie est enterré sous Londres. On s\'y déplace en ascenseur, avec un badge à son nom.',c3:[['Niveau 2','La Justice magique : le bureau de Croupton et l\'antichambre de sa secrétaire.'],['Niveau 8','L\'Atrium, le grand hall. Ce soir, un gala y réunit deux cents invités.'],['Niveau 9','Le Département des mystères. Peu de gens y entrent. C\'est là que le crime a eu lieu.']]},
 {t:'intro',bg:'couloir',h:'La victime : Edgar Vale',x:'Soixante et un ans, archiviste au niveau neuf. Il rangeait les dossiers les plus secrets du pays, et savait qui les consultait. On l\'a trouvé mort dans son bureau.',c3:[['Ce qu\'on a vu','Aucune blessure visible. À son poignet, une montre brisée.'],['Ce qu\'on ignore','Qui l\'a tué, comment, et pour quelle raison.']],c:['corps']},
 {t:'intro',bg:'atrium',h:'La soirée, heure par heure',x:'Voici ce que tout le monde sait déjà. Le reste, c\'est à vous de le découvrir.',c3:[['21 h','Le gala commence dans l\'Atrium.'],['22 h 30','Bartemius Croupton prononce un discours.'],['23 h 10','Toast général.'],['23 h 15','Le gardien découvre le corps. Maugrey fait fermer toutes les sorties.'],['Minuit','Votre enquête commence.']]},
 {t:'say',bg:'atrium',w:'Alastor Maugrey',x:'« Le tueur est encore ici. Mais à six heures, le ministère rouvre, et il sortira avec les autres en vous disant bonjour. Mes Aurors sont au front. Il me reste vous. »'},
 {t:'intro',bg:'atrium',h:'Votre rôle',x:'Vous êtes les recrues de Maugrey : de jeunes sorciers sortis de Poudlard, pas encore Aurors. Cette nuit, l\'enquête est entre vos mains.',c3:[['Vous pouvez','Fouiller, déchiffrer, interroger, et choisir à qui faire confiance.'],['Vous devez','Donner le nom du coupable et son mobile avant six heures.'],['Attention','Vous n\'aurez qu\'une seule accusation. Si elle est fausse, le tueur gagne du terrain.']]},
 {t:'intro',bg:'atrium',h:'Votre équipe',x:'Maugrey fait l\'appel. Levez la main à votre nom : chacun a un talent dont le groupe aura besoin.',eq:1},
 {t:'secret',lab:'secret',bg:'noir',x:'Regardez votre téléphone, à l\'abri des autres. Il vous donne votre talent et votre mission secrète. Touchez le bouton quand vous l\'avez lue.'},
 {t:'sus',bg:'salle',iff:S=>!S.flags.court},
 {t:'intro',bg:'bureau',h:'Comment jouer : vos écrans',iff:S=>!S.flags.court,x:'La télé raconte et montre les documents. Votre téléphone a trois onglets.',c3:[['Action','Ce que vous devez faire maintenant : voter, répondre, tracer un sort.'],['Dossier','Les indices, les suspects et la chronologie. À consulter quand vous voulez.'],['Moi','Votre talent et votre secret. Ne montrez pas cet onglet.']]},
 {t:'intro',lab:'regles',bg:'bureau',h:'Comment jouer : les défis',iff:S=>!S.flags.court,x:'Vous jouez en équipe. Tout se décide à voix haute, puis sur les téléphones.',c3:[['Énigmes','Chaque téléphone reçoit un morceau différent. Lisez le vôtre aux autres, puis l\'un de vous répond.'],['Interrogatoires','Votez pour un suspect, puis pour quatre questions. Tout le monde ment, mais pas sur les mêmes choses.'],['Jeux d\'adresse','Tracer, réagir, mémoriser. La moitié du groupe doit réussir.']]},
 {t:'intro',bg:'bureau',h:'Comment jouer : le temps',iff:S=>!S.flags.court,x:'L\'horloge, en haut à droite, montre l\'heure de l\'histoire. À six heures, vous devrez accuser, prêts ou non.',c3:[['Un interrogatoire','20 minutes'],['Une énigme','15 minutes'],['Une mauvaise réponse','5 minutes'],['Un indice demandé','10 minutes'],['Un jeu d\'adresse raté','10 à 15 minutes, sauf au duel']]},
 {t:'choice',id:'pret',intro:1,bg:'atrium',iff:S=>!S.flags.court,q:'Tout est clair ?',opts:[
  {l:'Oui, commençons l\'enquête',s:'Vous retrouverez tout dans l\'onglet Dossier',r:''},
  {l:'Revoir les règles',s:'Les deux dernières pages',r:'',to:'regles'}]},
 /* 1 */
 {t:'card',ch:1,bg:'bureau',o:'Découvrir quand et comment Edgar Vale est mort.'},
 {t:'say',bg:'bureau',x:'Le bureau sent la cire et la menthe. Vale est tombé près de sa chaise. Sur la table, deux tasses, un carnet, une bougie renversée. À son poignet, une montre brisée : 23 h 10.',c:['tasses']},
 {t:'skill',id:'revelio',k:'trace',sh:'spirale',bg:'bureau',l:'Lancer Revelio',g:'Tracez le geste du sort pour révéler ce que la pièce cache.',
  ok:'Une lueur glisse sur la montre. Des traces de doigts brillent sur les aiguilles : quelqu\'un les a déplacées après la mort.',ko:'La lueur tremble et s\'éteint. Il faut tout examiner à la loupe. Vous finissez par le voir : les aiguilles ont été déplacées à la main.',c:['montre'],m:15},
 {t:'code',id:'bougie',bg:'bureau',l:'La bougie',vis:'bougie',q:'À quelle heure Edgar Vale est-il vraiment mort ?',g:'La montre ment, mais la bougie s\'est éteinte en tombant avec lui. Chacun a un morceau de la réponse sur son téléphone : lisez-les à voix haute.',
  frags:['Carnet de Vale : « 22 h 00, j\'allume une bougie neuve. J\'attends mon visiteur. »','Une bougie neuve de cette marque mesure 12 centimètres.','Cette cire brûle d\'un centimètre toutes les dix minutes.','La bougie s\'est éteinte en tombant, au moment où Vale est mort.','La montre indique 23 h 10, mais elle a été truquée. Ne vous y fiez pas.'],
  kind:'heure',ans:['2240'],h:['Combien de centimètres ont brûlé ? Comparez la bougie neuve et ce qu\'il en reste sur l\'image.','Quatre centimètres ont brûlé, à dix minutes le centimètre. Ajoutez ce temps à 22 h 00.'],sol:'22 h 40',
  r:'Quatre centimètres, donc quarante minutes : Vale est mort à 22 h 40, pas à 23 h 10. Le tueur a avancé la montre pour se fabriquer un alibi. À 23 h 10, tout le gala trinquait dans l\'Atrium.',c:['heure','toast']},
 {t:'code',id:'poison',bg:'bureau',l:'Les lèvres violettes',vis:'poison',q:'Quel poison a tué Edgar Vale ?',g:'La télé montre ce que l\'on observe sur le corps. Vos téléphones contiennent des pages du manuel des poisons.',
  frags:['Essence de Tentacula : lèvres violettes et odeur de menthe.','Belladone : pupilles énormes, aucune odeur.','Venin d\'Acromantule : lèvres noires, odeur de brûlé.','Goutte du Mort vivant : teint paisible, la victime semble dormir.','Agissent en une minute : la Tentacula et le venin d\'Acromantule.','Agissent en une heure ou plus : la Belladone et la Goutte du Mort vivant.'],
  kind:'choix',opts:POIS,ans:['0'],h:['La victime est morte juste après avoir bu : écartez les poisons lents.','Restent deux poisons rapides. Regardez la couleur des lèvres et l\'odeur.'],sol:POIS[0],
  r:'Essence de Tentacula, versée dans le thé. La plante vient de la serre du niveau 4, et le bon de sortie porte un tampon : bureau de Bartemius Croupton.',c:['poison','serre']},
 {t:'recap',bg:'bureau',k:['Vale est mort à 22 h 40, empoisonné par son visiteur.','Le tueur a truqué la montre pour faire croire à 23 h 10.','Le poison a été demandé par le bureau de Croupton.'],q:'Qui n\'a pas d\'alibi à 22 h 40 ?'},
 /* 2 */
 {t:'card',ch:2,bg:'salle',o:'Interroger trois suspects. Cherchez les mensonges et les alibis pour 22 h 40.'},
 {t:'say',bg:'salle',w:'Alastor Maugrey',x:'« Vous choisissez qui, vous choisissez quoi demander. Quatre questions chacun, pas une de plus. Et retenez ceci : tout le monde ment. Mais une seule personne ment à propos du meurtre. »'},
 {t:'pick',bg:'salle'},{t:'itw',bg:'salle'},{t:'pick',bg:'salle'},{t:'itw',bg:'salle'},{t:'pick',bg:'salle'},{t:'itw',bg:'salle'},
 {t:'talk',bg:'salle',s:75,x:'Une minute pour comparer vos impressions. Qui vous a menti ?'},
 /* 3 */
 {t:'card',ch:3,bg:'bureau',o:'Lire la dernière note de Vale et retrouver qui est descendu au niveau neuf.'},
 {t:'say',bg:'bureau',x:'Dans le carnet de Vale, une dernière page. « Je sais qui vend nos adresses aux Mangemorts. Trois familles déjà. » Puis une ligne en runes, tracée d\'une main qui tremble.',c:['adresses']},
 {t:'code',id:'runes',bg:'bureau',l:'La ligne en runes',vis:'runes',q:'Quel est le dernier mot de la note de Vale ?',g:'Chaque téléphone connaît la traduction de quelques runes. Mettez-les en commun pour lire la phrase affichée à la télé.',
  fr:'runes',kind:'mot',ans:['COURRIER'],h:['Commencez par le premier mot : quatre lettres, dont trois seulement sont différentes.','La phrase commence par « ELLE OUVRE SON... ». Le dernier mot arrive chaque matin sur un bureau.'],sol:'COURRIER',
  r:'« Elle ouvre son courrier. » Vale avait écrit pour donner l\'alerte. Sa lettre a été lue par la mauvaise personne.',c:['runes']},
 {t:'say',bg:'ascenseur',w:'Arthur Weasley',x:'« J\'ai bricolé la mémoire des ascenseurs. Avec un tournevis ! C\'est moldu, c\'est formidable. Chaque badge laisse une trace. Tenez, tout est là, mais dans le désordre. »'},
 {t:'code',id:'ascenseurs',bg:'ascenseur',l:'La mémoire des ascenseurs',vis:'asc',q:'Quel badge était au niveau neuf à 22 h 40, alors que son propriétaire était ailleurs, devant témoins ?',g:'Reconstituez les trajets à voix haute, dans l\'ordre des heures. Attention : l\'ascenseur lit le badge, pas la personne.',
  frags:['22 h 35 : le badge de Croupton descend au niveau neuf.','22 h 45 : le badge de Croupton remonte à l\'Atrium.','Programme du gala : discours de Croupton de 22 h 30 à 22 h 45, devant 200 invités.','22 h 10 : le badge d\'Ombrage descend au niveau neuf. 22 h 25 : il remonte.','22 h 15 : le badge de Rookwood descend au niveau neuf. Il remonte à 23 h 20.','Loxley n\'a pas de badge : une secrétaire utilise l\'escalier, ou un badge emprunté.','23 h 15 : le passe de Brume descend au niveau neuf, pour sa ronde.'],
  kind:'sus',ans:['croupton'],h:['Cherchez les badges présents au niveau neuf entre 22 h 35 et 22 h 45. Il y en a deux.','L\'un de ces deux propriétaires était à la tribune à 22 h 40.'],sol:'Bartemius Croupton',
  r:'Le badge de Croupton est descendu pendant qu\'il parlait à la tribune. Le tueur portait donc le badge d\'un autre. Qui pouvait le prendre sur son bureau ?',c:['badge','asc_ombrage','discours']},
 {t:'recap',bg:'ascenseur',k:['Vale avait démasqué une femme : « Elle ouvre son courrier. »','Le tueur est entré avec le badge de Croupton.','Croupton a un alibi : il était à la tribune.'],q:'Qui a pu emprunter le badge de Croupton ?'},
 /* 4 */
 {t:'card',ch:4,bg:'noir',o:'Survivre à la coupure, et ne pas perdre un témoin.'},
 {t:'say',bg:'noir',fx:'noir',x:'Toutes les lampes s\'éteignent d\'un coup. Quelqu\'un court. Puis un bruit mou, un trousseau de clés qui tombe, et plus rien.'},
 {t:'skill',id:'noir',k:'reflexe',bg:'noir',l:'Dans le noir',g:'Ne bougez pas. Touchez l\'écran seulement quand la lumière jaillit.',
  ok:'Vous allumez vos baguettes au bon moment. Vous voyez tout : Hector Brume à terre, et une ombre qui s\'enfuit vers la fontaine.',ko:'Vous allumez trop tôt, trop tard, les uns sur les autres. Quand la lumière tient enfin, Brume est à terre et l\'ombre est déjà loin.',f:'vite',m:10},
 {t:'choice',id:'brume',bg:'noir',q:'Hector Brume ne respire presque plus. L\'ombre s\'enfuit. Que faites-vous ?',opts:[
  {l:'Sauver Hector',s:'Il vivra, mais l\'ombre s\'échappe',r:'Vous forcez un antidote entre ses dents. Il tousse, il pleure, il vit. « On m\'avait laissé un thermos, avec un mot gentil. » Le mot est écrit à l\'encre violette.',fx:flag('brume',10),c:['encre']},
  {l:'Poursuivre l\'ombre',s:'Une preuve, mais Hector restera seul',r:'L\'ombre vous distance. Dans la fontaine, elle a jeté un badge et un gant de soirée, très petit. Quand vous revenez, Maugrey a posé sa veste sur le visage d\'Hector.',fx:flag('mort',10),c:['gant']},
  {l:'Vous séparer',s:'Possible grâce à votre rapidité. Coûte 20 minutes',iff:S=>S.flags.vite,r:'La moitié du groupe sauve Hector, l\'autre court jusqu\'à la fontaine. Un mot à l\'encre violette d\'un côté, un badge et un petit gant de l\'autre. Vous avez été bons.',fx:flag('brume',20),c:['encre','gant']}]},
 {t:'say',bg:'spheres',x:'La trappe des sphères est entrouverte. Des milliers de globes chuchotent sur les étagères. Au fond, quelqu\'un respire. La serrure enchantée joue une mélodie de lumière : il faut la lui rendre.'},
 {t:'skill',id:'serrure',k:'memoire',bg:'spheres',l:'La serrure de lumière',g:'Regardez l\'ordre dans lequel les globes s\'allument, puis touchez-les dans le même ordre.',
  ok:'La porte s\'ouvre sans un bruit. Augustus Rookwood se retourne, une liste à la main. Il ne vous avait pas entendus.',ko:'La serrure hurle. Le temps de la faire taire, Rookwood a eu le loisir de préparer son sourire. Il tient toujours sa liste.',c:['alarme'],m:15},
 {t:'choice',id:'rookwood',bg:'spheres',q:'Rookwood volait la liste des familles protégées par l\'Ordre. L\'alarme prouve qu\'il était ici à 22 h 38, loin du bureau de Vale : voleur, mais pas tueur. Il propose un marché.',opts:[
  {l:'L\'arrêter et reprendre la liste',s:'Les familles sont protégées, mais il ne dira rien',r:'Maugrey l\'emmène. « Vous regretterez de ne pas m\'avoir écouté », dit Rookwood, presque gentiment. La liste brûle dans votre main. Quarante familles dormiront tranquilles.',fx:flag('arrete')},
  {l:'Accepter son marché',s:'Un témoignage précieux, mais il garde la liste',r:'« Une femme est sortie du bureau de Vale à 22 h 45. Elle pleurait. » Il plie la liste, la range, et s\'en va sans courir. Vous le laissez faire.',fx:flag('marche'),c:['pleurs']}]},
 /* 5 */
 {t:'card',ch:5,bg:'salle',o:'Interroger encore deux suspects avec vos nouvelles preuves, puis examiner la photo du gala.'},
 {t:'pick',bg:'salle'},{t:'itw',bg:'salle'},{t:'pick',bg:'salle'},{t:'itw',bg:'salle'},
 {t:'choice',id:'encore',lab:'encore',bg:'salle',q:'Voulez-vous interroger une personne de plus ?',iff:S=>S.time<310,opts:[
  {l:'Oui, encore un suspect',s:'Coûte 20 minutes',r:'',go:'plus'},{l:'Non, nous avançons',s:'',r:''}]},
 {t:'pick',bg:'salle',iff:S=>S.flags.plus},{t:'itw',bg:'salle',iff:S=>S.flags.plus},
 {t:'code',id:'photo',bg:'atrium',l:'La photo du premier rang',vis:'photo',q:'Quels sont les deux numéros des places vides à 22 h 40 ?',g:'Comparez les deux photos à la télé. Vos téléphones disent qui était assis où.',
  frags:['Place 1 : Harold Minchum, ministre de la Magie.','Place 2 : Madame Minchum.','Place 3 : le chef du protocole.','Place 4 : Séraphine Loxley.','Place 5 : l\'ambassadeur de France.','Place 6 : un journaliste, qui dort.','Place 7 : Dolores Ombrage.','Place 8 : la harpiste.'],
  kind:'deux',ans:['47'],h:['La photo de gauche montre huit personnes. Comptez celles de droite.','L\'une des places vides est la quatrième en partant de la gauche.'],sol:'4 et 7',
  r:'La place 4, Séraphine Loxley. La place 7, Dolores Ombrage. Toutes deux ont quitté le discours. Mais l\'ascenseur a vu Ombrage remonter à 22 h 25. Et l\'autre ?',c:['photo']},
 {t:'recap',bg:'salle',k:['À 22 h 40, Loxley et Ombrage n\'étaient plus à leur place.','Le badge utilisé était sur le bureau de Croupton.','Rookwood était dans la salle des sphères : voleur, pas tueur.'],q:'Qui réunit l\'occasion, le badge et le mobile ?'},
 /* 6 */
 {t:'say',lab:'aube',bg:'aube',iff:S=>S.flags.aube,w:'Alastor Maugrey',x:'« C\'est fini. L\'aube est là, on rouvre les portes. Il me faut un nom, maintenant, avec ce que vous avez. »'},
 {t:'card',ch:6,bg:'atrium',o:'Désigner le coupable et son mobile. Vous n\'aurez qu\'une seule chance.'},
 {t:'talk',bg:'atrium',s:150,x:'Relisez le dossier, défendez votre théorie. Quand vous êtes prêts, touchez le bouton sur votre téléphone.'},
 {t:'comp',bg:'atrium',iff:S=>S.complice,q:'L\'un de vous a brouillé l\'enquête. Qui est le complice ?'},
 {t:'accuse',bg:'atrium'},
 {t:'verdict',bg:'atrium'},
 {t:'say',bg:'atrium',iff:S=>!S.juste,xf:S=>({croupton:'Croupton ne se défend pas. Il vous montre la tribune, puis les deux cents témoins. « Terminé ? » Dans le silence, un verre se brise.',ombrage:'Ombrage sort une photo de son sac. Elle, au buffet, à 22 h 40, souriant. « Je tiens à ce que ce soit noté. » Dans le silence, un verre se brise.',rookwood:'Rookwood est un voleur, un menteur, et bien pire. Mais l\'alarme prouve qu\'il était ailleurs à 22 h 38. Dans le silence, un verre se brise.',brume:'Arthur Weasley lève la main, très rouge. « Il jouait aux cartes avec moi. Il a triché, d\'ailleurs. » Dans le silence, un verre se brise.'})[S.accuse]||'Un verre se brise.'},
 {t:'say',bg:'atrium',w:'Séraphine Loxley',xf:S=>S.juste?'Elle ne nie pas. Elle pose le plateau, bien droit. « J\'ai cru que vous diriez un autre nom. J\'ai espéré que vous diriez le mien. »':'« Arrêtez. C\'était moi. » Le plateau est à ses pieds. « Je ne peux pas laisser quelqu\'un d\'autre... Mais je ne peux pas vous suivre non plus. »'},
 {t:'proofs',bg:'atrium'},
 {t:'say',bg:'atrium',w:'Séraphine Loxley',x:'« Ils ont mon frère depuis juillet. Une adresse par mois, et Tom restait en vie. Edgar a tout compris. Il a écrit à Croupton. C\'est moi qui ai ouvert la lettre. »'},
 {t:'say',bg:'atrium',w:'Séraphine Loxley',x:'« Il m\'avait fait du thé. Il voulait m\'aider. » Elle lève sa baguette. Elle tremble, mais pas assez. « Pardon. »'},
 {t:'skill',id:'d1',duel:1,k:'reflexe',bg:'atrium',l:'Duel : esquiver',g:'Son premier sort part. Touchez l\'écran quand il jaillit, pas avant.',ok:'Le sort passe au-dessus de vos têtes et fend une colonne.',ko:'Le sort vous jette au sol. Elle recule vers les cheminées.'},
 {t:'skill',id:'d2',duel:1,k:'trace',sh:'eclair',bg:'atrium',l:'Duel : Protego',g:'Tracez le bouclier d\'un seul geste.',ok:'Le bouclier tient. Elle hésite.',ko:'Le bouclier se fissure. Elle est à trois pas de la sortie.'},
 {t:'skill',id:'d3',duel:1,k:'memoire',bg:'atrium',l:'Duel : Expelliarmus',g:'Mémorisez l\'enchaînement, puis reproduisez-le.',ok:'Sa baguette s\'envole et retombe sur le marbre, avec un tout petit bruit.',ko:'Votre sort se perd dans les guirlandes.'},
 {t:'say',bg:'aube',iff:S=>S.duel<2,x:'Des flammes vertes, un souffle, et la cheminée est vide. Séraphine Loxley est partie. Sur le sol, il reste un plateau, et onze verres intacts.',fx:'fuite'},
 {t:'choice',id:'sort',bg:'aube',iff:S=>S.duel>=2,q:'Séraphine Loxley est désarmée. Croupton exige qu\'on la lui remette. Que décidez-vous ?',opts:[
  {l:'La livrer à la justice',s:'La loi, rien que la loi',r:'Croupton signe sans s\'asseoir. Il n\'y aura pas de procès. En temps de guerre, dit-il, on n\'a pas le temps.',fx:flag('justice')},
  {l:'Lui proposer de tendre un piège',s:'Elle vous aide à retrouver Tom et ses geôliers',r:'Elle vous regarde longtemps. « Vous feriez cela ? » Maugrey ne dit rien, ce qui, chez lui, est presque un oui.',fx:flag('piege')},
  {l:'La laisser partir',s:'Elle a tué, mais on l\'a brisée d\'abord',r:'Vous baissez vos baguettes, l\'un après l\'autre. Elle ne dit pas merci. Elle court.',fx:flag('libre')}]},
 /* Épilogue */
 {t:'title',bg:'aube',x:'Épilogue',s:'Six heures. Les portes s\'ouvrent.'},
 {t:'say',bg:'aube',xf:S=>S.flags.piege?(S.flags.marche?'Le piège se referme sur une maison vide. Rookwood les avait prévenus. Sur la table, une écharpe d\'enfant devenue trop petite pour Tom. Séraphine la garde contre elle jusqu\'à Azkaban.':'Trois jours plus tard, dans une cave de Cardiff, vous retrouvez Tom Loxley, maigre et vivant. Sa sœur le voit dix minutes, entre deux gardes. Elle dit que cela suffit.'):S.flags.justice?'Séraphine Loxley part pour Azkaban avant le petit-déjeuner. Personne n\'a cherché Tom. Son nom était pourtant dans le dossier, page quatre.':S.flags.libre?'On ne l\'a jamais revue. Au printemps, Maugrey reçoit une lettre sans adresse : douze noms de Mangemorts, à l\'encre violette. Pas de signature.':'On la cherche encore. En janvier, une quatrième famille déménage dans la nuit, juste à temps. Quelqu\'un l\'avait prévenue, à l\'encre violette.'},
 {t:'say',bg:'aube',xf:S=>S.flags.marche?'La liste que vous avez laissée à Rookwood a circulé. Deux maisons brûlent avant Noël. Il est toujours en poste, et il vous salue dans les couloirs.':S.flags.arrete?'Rookwood est relâché à midi, faute de preuves. Mais la liste a brûlé, et quarante familles passent Noël chez elles.':'Augustus Rookwood reprend son travail à neuf heures précises. Personne ne sait ce qu\'il cherchait, cette nuit-là.'},
 {t:'say',bg:'aube',xf:S=>S.flags.mort?'Hector Brume est enterré avec ses clés. Arthur Weasley a payé la couronne. Il a glissé un jeu de cartes dessous.':S.flags.brume?'Hector Brume a repris ses rondes. Il ne boit plus que de l\'eau, et il vous raconte la nuit chaque fois que vous passez. Vous l\'écoutez à chaque fois.':'Hector Brume a repris ses rondes. Il laisse désormais la lumière allumée au niveau neuf.'},
 {t:'say',bg:'aube',w:'Alastor Maugrey',xf:S=>S.juste&&S.duel>=2?'« Pas mal. » Il vous tend des badges, des vrais. « Ne dormez pas trop. On recommence ce soir. »':S.duel>=2?'« Vous vous êtes trompés, et vous l\'avez eue quand même. La chance, ça compte. Ne comptez pas dessus. »':'« Un Auror perd plus souvent qu\'il ne gagne. L\'important, c\'est de revenir le lendemain. » Il regarde sa montre. « On est le lendemain. »'},
 {t:'bilan',bg:'aube'}];
/* rubriques du dossier, et suspects concernés */
const CATS=[['crime','Le crime'],['badge','Le badge et les trajets'],['alibi','Les alibis'],['mobile','Les mobiles et secrets']];
const CX={corps:['crime'],montre:['crime'],heure:['crime'],toast:['alibi'],poison:['crime'],serre:['crime','croupton'],tasses:['crime'],runes:['mobile'],badge:['badge','croupton'],asc_ombrage:['badge','ombrage'],discours:['alibi','croupton'],sanslettre:['mobile','croupton'],antichambre:['badge','croupton','loxley'],cellules:['mobile','croupton'],courrier:['mobile','loxley'],buffet:['alibi','ombrage'],vivant:['crime'],famille:['mobile','ombrage'],frere:['mobile','loxley'],talons:['badge'],adresses:['mobile'],cartes:['alibi','brume'],porte:['badge'],plateau:['alibi','loxley'],bonnenuit:['badge','croupton','loxley'],the:['mobile','loxley'],finale:['alibi','loxley'],encre:['crime'],gant:['badge'],alarme:['alibi','rookwood'],pleurs:['badge'],photo:['alibi','loxley','ombrage']};
const PROOFS=[['heure','La bougie : Vale est mort à 22 h 40. L\'alibi du toast ne valait rien.'],['badge','Le badge de Croupton : elle seule pouvait le prendre sans être vue.'],['photo','La photo : à 22 h 40, sa place au premier rang est vide.'],['runes','La note de Vale : « Elle ouvre son courrier. »']];
const MISSIONS={
 ombrage:{x:'Faites interroger Dolores Ombrage au moins une fois.',f:S=>(S.asked.ombrage||[]).length>0},
 croupton:{x:'Faites interroger Bartemius Croupton au moins une fois.',f:S=>(S.asked.croupton||[]).length>0},
 enigme:{x:'Donnez vous-même la bonne réponse à une énigme.',f:(S,p)=>p.solved>0},
 adresse:{x:'Réussissez au moins trois jeux d\'adresse.',f:(S,p)=>p.skill>=3},
 brume:{x:'Hector Brume doit être vivant à la fin.',f:S=>!S.flags.mort},
 arrete:{x:'Rookwood doit être arrêté. Convainquez le groupe.',f:S=>!!S.flags.arrete},
 marche:{x:'Rookwood doit repartir libre. Convainquez le groupe.',f:S=>!!S.flags.marche},
 seul:{x:'Votez au moins trois fois contre l\'avis du groupe.',f:(S,p)=>p.minor>=3},
 bulletin:{x:'Trouvez à la fois le coupable et le mobile dans votre bulletin secret.',f:(S,p)=>p.good===2},
 temps:{x:'Le groupe doit accuser avant cinq heures du matin.',f:S=>S.tAcc<=300}};
const RUNES={E:'M4 2v20M4 2l12 6M4 12l12 6',L:'M6 2v20M6 2l12 8',O:'M10 2 2 12l8 10 8-10z',U:'M4 22V4l12 6v12',V:'M4 2l8 20 6-20',R:'M4 22V2l12 6-12 5 12 9',S:'M14 2 4 10l12 4-8 8',N:'M10 2v20M3 8l14 8',C:'M16 2 5 12l11 10',I:'M10 2v20M5 2h10M5 22h10'};
const PHRASE='ELLE OUVRE SON COURRIER';
const NAMES=['Ambrose Thackeray','Ottilie Vane','Cassius Wren','Isolde Farrow','Barnaby Croft','Marguerite Lisle','Silas Penhallow','Winifred Ash','Edmund Quill','Rosalind Thorne','Lucian Harrow','Agathe Merrow'];
