/* L'énigme du jour (Turquet, décembre 2026), sur l'accueil du portail.
   La même pour tous : elle ne dépend que de la date, à l'heure de La Réunion.
   Un genre par jour de la semaine : les quatre premiers se fabriquent (tirage
   semé par la date), les trois autres se lisent dans des listes, à raison d'une
   par semaine ; la liste finie, elle recommence. Pour ajouter une énigme :
   une ligne à la FIN de sa liste.
     {q:'question', r:nombre, i:'indice', s:'solution'}
     {q:'question', choix:[…], r:rang de la bonne réponse, i:…, s:…}
   Aucune note, rien n'est envoyé : la réussite reste sur l'appareil. */
(function(){
'use strict';
const PIEGES=[
 {q:'Un nénuphar double de surface chaque jour. Il couvre tout l’étang au bout de 30 jours. Au bout de combien de jours en couvrait-il la moitié ?',r:29,i:'Pars de la fin : la veille du dernier jour, quelle surface couvrait-il ?',s:'Il double chaque jour : la veille du 30ᵉ jour, il couvrait la moitié de l’étang.'},
 {q:'Une trousse et un stylo coûtent 11 € ensemble. La trousse coûte 10 € de plus que le stylo. Combien coûte le stylo, en euros ?',r:.5,i:'Ce n’est pas 1 € : la trousse coûterait 11 €, et le tout 12 €.',s:'Stylo 0,50 €, trousse 10,50 € : la différence est bien 10 €, et le total 11 €.'},
 {q:'Un escargot est au fond d’un puits de 10 m. Il monte de 3 m le jour et glisse de 2 m la nuit. Quel jour sort-il du puits ?',r:8,i:'Où est-il au matin du 8ᵉ jour ?',s:'Il gagne 1 m par jour complet : après 7 jours il est à 7 m. Le 8ᵉ jour, il monte de 3 m et sort.'},
 {q:'5 machines fabriquent 5 objets en 5 minutes. Combien de minutes faut-il à 100 machines pour fabriquer 100 objets ?',r:5,i:'Combien de temps met une machine pour fabriquer un objet ?',s:'Une machine fabrique un objet en 5 minutes. 100 machines en fabriquent donc 100 en 5 minutes.'},
 {q:'Il faut 10 minutes pour scier une planche en 2 morceaux. Combien de minutes faut-il pour la scier en 3 morceaux ?',r:20,i:'Compte les coups de scie, pas les morceaux.',s:'2 morceaux : une coupe. 3 morceaux : deux coupes, donc 20 minutes.'},
 {q:'Pendant une course, tu doubles le coureur qui est 2ᵉ. À quelle place es-tu maintenant ?',r:2,i:'Tu prends sa place. Le premier est toujours devant.',s:'Tu prends la place du 2ᵉ : tu es 2ᵉ.'},
 {q:'Combien de fois écrit-on le chiffre 9 quand on écrit tous les nombres de 1 à 100 ?',r:20,i:'Compte les 9 des unités, puis ceux des dizaines. 99 en contient deux.',s:'10 fois aux unités (9, 19, …, 99) et 10 fois aux dizaines (90 à 99) : 20 fois.'},
 {q:'Un article coûte 100 €. Son prix augmente de 20 %, puis baisse de 20 %. Quel est son prix final, en euros ?',r:96,i:'Les 20 % de baisse se calculent sur le nouveau prix.',s:'100 × 1,20 = 120, puis 120 × 0,80 = 96 €.'},
 {q:'Une horloge met 5 secondes pour sonner 6 coups. Combien de secondes met-elle pour en sonner 12 ?',r:11,i:'Compte les intervalles entre les coups.',s:'6 coups : 5 intervalles d’une seconde. 12 coups : 11 intervalles, donc 11 secondes.'},
 {q:'Une famille a 4 filles. Chaque fille a exactement un frère. Combien y&nbsp;a&#8209;t&#8209;il d’enfants ?',r:5,i:'Le frère d’une fille est aussi celui de ses sœurs.',s:'Les 4 filles ont le même frère : 4 + 1 = 5 enfants.'},
 {q:'Dans un tiroir, 10 chaussettes noires et 10 blanches sont mélangées. Tu prends dans le noir. Combien de chaussettes faut-il prendre, au minimum, pour être sûr d’avoir une paire de la même couleur ?',r:3,i:'Il n’y a que deux couleurs. Imagine le tirage le moins chanceux.',s:'Les deux premières peuvent être de couleurs différentes ; la 3ᵉ est forcément de la couleur de l’une des deux.'},
 {q:'Divise 30 par un demi, puis ajoute 10. Combien trouves-tu ?',r:70,i:'Diviser par un demi, ce n’est pas prendre la moitié.',s:'30 ÷ 0,5 = 60, puis 60 + 10 = 70.'},
 {q:'On plante un arbre tous les 10 m le long d’une route de 100 m, d’un bout à l’autre, extrémités comprises. Combien d’arbres plante-t-on ?',r:11,i:'Fais le dessin pour une route de 20 m.',s:'Il y a 10 intervalles de 10 m, donc 11 arbres.'},
 {q:'3 pêcheurs attrapent 3 poissons en 3 minutes. À ce rythme, combien de pêcheurs faut-il pour attraper 100 poissons en 100 minutes ?',r:3,i:'Combien de poissons les 3 pêcheurs attrapent-ils en une minute ?',s:'À eux trois, ils attrapent 1 poisson par minute, donc 100 poissons en 100 minutes : les 3 mêmes suffisent.'},
 {q:'Tu montes au volcan à 30 km/h et tu redescends par la même route à 60 km/h. Quelle est ta vitesse moyenne sur l’aller-retour, en km/h ?',r:40,i:'Ce n’est pas 45. Choisis une route de 60 km et calcule les durées.',s:'Pour 60 km : 2 h à l’aller, 1 h au retour. 120 km en 3 h, donc 40 km/h.'},
 {q:'Les pages d’un livre sont numérotées de 1 à 50. Combien de chiffres a-t-on imprimés pour les numéroter ?',r:91,i:'Sépare les nombres à un chiffre et ceux à deux chiffres.',s:'9 nombres à 1 chiffre et 41 nombres à 2 chiffres : 9 + 82 = 91.'},
 {q:'Un médecin te donne 3 comprimés, à prendre un toutes les demi-heures. Combien de minutes passent entre le premier et le dernier ?',r:60,i:'Le premier se prend tout de suite.',s:'Le premier à 0 min, le deuxième à 30 min, le troisième à 60 min.'},
 {q:'Un père et son fils ont 36 ans à eux deux. Le père a 30 ans de plus que son fils. Quel âge a le fils ?',r:3,i:'Ce n’est pas 6 : le père aurait 30 ans, soit 24 de plus.',s:'Fils 3 ans, père 33 ans : total 36, différence 30.'},
 {q:'16 joueurs participent à un tournoi à élimination directe : le perdant d’un match est éliminé. Combien de matchs faut-il pour connaître le vainqueur ?',r:15,i:'Combien de joueurs doivent être éliminés ?',s:'Chaque match élimine un joueur, et il faut en éliminer 15.'},
 {q:'Un carré a une aire de 5 cm². On double la longueur de ses côtés. Quelle est sa nouvelle aire, en cm² ?',r:20,i:'Combien de petits carrés tiennent dans le grand ?',s:'Le grand carré contient 2 × 2 = 4 petits carrés : 4 × 5 = 20 cm².'},
 {q:'Une brique pèse 1 kg de plus que la moitié d’une brique. Combien pèse la brique, en kg ?',r:2,i:'La brique, c’est une moitié et une autre moitié.',s:'L’autre moitié pèse donc 1 kg : la brique entière pèse 2 kg.'}
];
const LOGIQUE=[
 {q:'Qui a mangé le gâteau ? Ana dit : « Ce n’est pas moi. » Bilal dit : « C’est Ana. » Chloé dit : « Ce n’est pas moi. » Une seule de ces phrases est vraie.',choix:['Ana','Bilal','Chloé'],r:2,i:'Suppose que c’est Ana et compte les phrases vraies. Puis essaie les autres.',s:'Si c’est Chloé, seule Ana dit vrai. Si c’est Ana ou Bilal, deux phrases sont vraies.'},
 {q:'Un trésor est caché dans une boîte. Rouge : « Le trésor est ici. » Bleue : « Le trésor n’est pas ici. » Verte : « Le trésor n’est pas dans la rouge. » Une seule étiquette dit vrai. Où est le trésor ?',choix:['Rouge','Bleue','Verte'],r:1,i:'Les étiquettes rouge et verte disent le contraire l’une de l’autre.',s:'Rouge et verte se contredisent : l’une des deux est vraie, donc la bleue ment. Le trésor est dans la bleue.'},
 {q:'Léa est plus grande que Tom. Tom est plus grand qu’Inès. Sami est plus petit qu’Inès. Qui est l’avant-dernier, du plus grand au plus petit ?',choix:['Léa','Tom','Inès','Sami'],r:2,i:'Range-les sur une ligne.',s:'Du plus grand au plus petit : Léa, Tom, Inès, Sami.'},
 {q:'Avant-hier, c’était mardi. Quel jour serons-nous après-demain ?',choix:['Vendredi','Samedi','Dimanche'],r:1,i:'Trouve d’abord quel jour nous sommes.',s:'Avant-hier mardi : aujourd’hui jeudi, donc samedi après-demain.'},
 {q:'6 amis se retrouvent. Chacun serre une fois la main de chacun des autres. Combien de poignées de main y&nbsp;a&#8209;t&#8209;il ?',r:15,i:'Le premier en serre 5. Combien de nouvelles pour le deuxième ?',s:'5 + 4 + 3 + 2 + 1 = 15.'},
 {q:'Sur une île, chaque habitant dit toujours vrai ou ment toujours. Zoé dit, en montrant Max : « Nous sommes tous les deux des menteurs. » Que peut-on en conclure ?',choix:['Les deux mentent','Zoé ment, Max dit vrai','Zoé dit vrai, Max ment','Les deux disent vrai'],r:1,i:'Quelqu’un qui dit toujours vrai peut-il prononcer cette phrase ?',s:'Zoé ne peut pas dire vrai, sinon elle serait menteuse. Elle ment, donc la phrase est fausse : Max dit vrai.'},
 {q:'Une fille a autant de frères que de sœurs. Son frère a deux fois plus de sœurs que de frères. Combien y&nbsp;a&#8209;t&#8209;il d’enfants dans la famille ?',r:7,i:'Essaie avec 3 garçons.',s:'4 filles et 3 garçons : une fille a 3 sœurs et 3 frères ; un garçon a 4 sœurs et 2 frères.'},
 {q:'Parmi 8 pièces identiques, une seule est plus lourde. Avec une balance à deux plateaux, combien de pesées suffisent pour être sûr de la trouver ?',r:2,i:'Compare 3 pièces à 3 autres, et laisse les 2 dernières de côté.',s:'On pèse 3 contre 3. Si un côté est plus lourd, on compare deux de ses pièces ; sinon, on compare les deux pièces mises de côté. 2 pesées.'},
 {q:'Quatre cartes montrent A, K, 4 et 7. Chacune a une lettre sur une face et un nombre sur l’autre. Règle : « Si une face porte une voyelle, l’autre porte un nombre pair. » Quelles cartes faut-il retourner pour vérifier la règle ?',choix:['A seule','A et 4','A et 7','Les quatre'],r:2,i:'Quelle carte pourrait montrer que la règle est fausse ?',s:'Seule une voyelle avec un nombre impair casse la règle : on retourne A et 7. Le 4 peut cacher n’importe quelle lettre.'},
 {q:'Dans un enclos, il y a des poules et des lapins : 8 têtes et 22 pattes. Combien y&nbsp;a&#8209;t&#8209;il de lapins ?',r:3,i:'S’il n’y avait que des poules, combien de pattes verrais-tu ?',s:'8 poules auraient 16 pattes. Il en reste 6, soit 2 de plus par lapin : 3 lapins.'},
 {q:'Le code d’un cadenas a trois chiffres différents, rangés du plus grand au plus petit. Leur produit est 6. Quel est ce code ?',r:321,i:'Écris 6 comme un produit de trois nombres différents.',s:'6 = 3 × 2 × 1, et les trois chiffres sont différents : 321.'},
 {q:'Quatre amis traversent un pont la nuit avec une seule lampe, à deux au plus, toujours avec la lampe. Seuls, ils mettent 1, 2, 5 et 10 minutes ; à deux, ils vont au rythme du plus lent. Quel est le temps minimum pour que tous passent, en minutes ?',r:17,i:'Fais traverser les deux plus lents ensemble.',s:'1 et 2 passent (2), 1 revient (1), 5 et 10 passent (10), 2 revient (2), 1 et 2 passent (2) : 17 minutes.'},
 {q:'Le 1er du mois est un lundi. Quel jour tombe le 20 ?',choix:['Vendredi','Samedi','Dimanche'],r:1,i:'Le 8, le 15 et le 22 sont aussi des lundis.',s:'Le 22 est un lundi, donc le 20 est un samedi.'},
 {q:'Ana, Bilal et Chloé ont fait une course, sans ex æquo. Ana n’a pas gagné. Chloé est arrivée juste après Bilal. Qui est arrivé dernier ?',choix:['Ana','Bilal','Chloé'],r:0,i:'Bilal et Chloé se suivent. Où peut être Ana ?',s:'Bilal et Chloé se suivent, donc Ana est première ou dernière. Elle n’a pas gagné : elle est dernière.'},
 {q:'Lina ment le lundi, le mardi et le mercredi. Malo ment le jeudi, le vendredi et le samedi. Les autres jours, ils disent vrai. Aujourd’hui, tous les deux disent : « Hier, j’ai menti. » Quel jour sommes-nous ?',choix:['Lundi','Jeudi','Dimanche'],r:1,i:'Lina ne peut dire cette phrase que deux jours de la semaine.',s:'Lina peut le dire le lundi (elle ment) ou le jeudi (elle dit vrai). Malo peut le dire le jeudi ou le dimanche. C’est jeudi.'}
];
const grille=(n,chemin)=>{const c=30;let t='';for(let k=0;k<=n;k++)t+=`M2 ${2+k*c}h${n*c}M${2+k*c} 2v${n*c}`;
 return `<svg class="en-fig" viewBox="${chemin?'-14 -4':'0 0'} ${n*c+(chemin?38:4)} ${n*c+(chemin?26:4)}" style="width:${n*c*(chemin?3:2)}px" role="img" aria-label="Une grille de ${n} cases sur ${n}"><path d="${t}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>${chemin?`<g fill="#b23c20"><circle cx="2" cy="${n*c+2}" r="4"/><circle cx="${n*c+2}" cy="2" r="4"/></g><g font-size="14" fill="currentColor"><text x="-12" y="${n*c+16}">A</text><text x="${n*c+9}" y="9">B</text></g>`:''}</svg>`};
const DEFIS=[
 {q:'Combien y&nbsp;a&#8209;t&#8209;il de carrés, de toutes les tailles, dans cette grille ?',fig:grille(3),r:14,i:'Compte les petits carrés, puis ceux de côté 2, puis le grand.',s:'9 petits, 4 de côté 2 et 1 grand : 14.'},
 {q:'On part de a = b, avec a différent de 0. Où est la faute ? <br>① a² = ab <br>② a² − b² = ab − b² <br>③ (a − b)(a + b) = b(a − b) <br>④ a + b = b, donc 2b = b, donc 2 = 1',choix:['À la ligne ①','À la ligne ②','À la ligne ③','À la ligne ④'],r:3,i:'Combien vaut a − b ?',s:'Pour passer à la ligne ④, on divise par a − b. Or a = b, donc a − b = 0 : on ne divise jamais par 0.'},
 {q:'Calcule 1 + 2 + 3 + … + 100, sans calculatrice.',r:5050,i:'Regroupe le premier et le dernier, le deuxième et l’avant-dernier…',s:'50 paires qui font chacune 101 : 50 × 101 = 5 050.'},
 {q:'On peint les faces d’un grand cube, puis on le découpe en 27 petits cubes égaux. Combien de petits cubes ont exactement 2 faces peintes ?',r:12,i:'Ce sont les cubes au milieu des arêtes.',s:'Un cube a 12 arêtes, et chacune a un seul petit cube en son milieu : 12.'},
 {q:'Il est 3 h 30. Quel est l’angle aigu entre les deux aiguilles de l’horloge, en degrés ?',r:75,i:'À 3 h 30, la petite aiguille n’est plus sur le 3.',s:'Grande aiguille à 180°, petite à 3,5 × 30 = 105° : 180 − 105 = 75°.'},
 {q:'Quel est le chiffre des unités de 2<sup>100</sup> ?',r:6,i:'Regarde les unités de 2, 4, 8, 16, 32, 64…',s:'Les unités se répètent : 2, 4, 8, 6. Comme 100 est un multiple de 4, c’est 6.'},
 {q:'Par combien de zéros se termine le produit 1 × 2 × 3 × … × 20 ?',r:4,i:'Un zéro vient d’un 2 multiplié par un 5.',s:'Il y a un facteur 5 dans 5, 10, 15 et 20, et bien assez de facteurs 2 : 4 zéros.'},
 {q:'Combien de diagonales un hexagone a-t-il ?',r:9,i:'De chaque sommet partent 3 diagonales. Ne compte pas deux fois la même.',s:'6 sommets × 3 diagonales = 18, et chacune est comptée deux fois : 9.'},
 {q:'On va de A à B en suivant les traits, seulement vers la droite ou vers le haut. Combien de chemins y&nbsp;a&#8209;t&#8209;il ?',fig:grille(2,true),r:6,i:'Un chemin, c’est 2 pas à droite et 2 pas vers le haut, dans un certain ordre.',s:'DDHH, DHDH, DHHD, HDDH, HDHD, HHDD : 6 chemins.'},
 {q:'Un million de secondes, c’est à peu près…',choix:['1 jour','12 jours','4 mois','1 an'],r:1,i:'Une journée compte 86 400 secondes.',s:'1 000 000 ÷ 86 400 ≈ 11,6 jours.'},
 {q:'On plie une feuille en deux, 10 fois de suite. Combien de couches de papier obtient-on ?',r:1024,i:'À chaque pli, le nombre de couches double.',s:'2<sup>10</sup> = 1 024 couches.'},
 {q:'Combien vaut la somme des 10 premiers nombres impairs : 1 + 3 + 5 + … + 19 ?',r:100,i:'Calcule 1, puis 1 + 3, puis 1 + 3 + 5. Que reconnais-tu ?',s:'On trouve 1, 4, 9, 16… : la somme des n premiers nombres impairs est n². Ici, 10² = 100.'},
 {q:'Une corde fait exactement le tour de la Terre. On l’allonge de 1 m et on l’écarte du sol partout de la même hauteur. À quelle hauteur est-elle ?',choix:['0,1 mm','1 cm','16 cm','1 m'],r:2,i:'Le périmètre d’un cercle est 2πR. De combien change R ?',s:'R augmente de 1 ÷ (2π) ≈ 0,16 m, soit 16 cm, quelle que soit la taille du cercle.'},
 {q:'Combien d’élèves faut-il réunir, au minimum, pour être sûr que deux d’entre eux sont nés le même mois ?',r:13,i:'Imagine le cas où chacun a un mois différent, le plus longtemps possible.',s:'12 élèves peuvent avoir 12 mois différents ; le 13ᵉ partage forcément le mois d’un autre.'},
 {q:'Calcule 99², de tête.',r:9801,i:'99 = 100 − 1.',s:'(100 − 1)² = 10 000 − 200 + 1 = 9 801.'},
 {q:'Combien y&nbsp;a&#8209;t&#8209;il de rectangles dans cette grille ? Les carrés sont aussi des rectangles.',fig:grille(3),r:36,i:'Un rectangle, c’est 2 traits verticaux et 2 traits horizontaux.',s:'6 façons de choisir 2 traits parmi les 4 verticaux, 6 pour les horizontaux : 6 × 6 = 36.'}
];

/* ---------- Les genres fabriqués ---------- */
function semer(g){ g=Math.imul(g+1,2654435761); return ()=>{ g|=0; g=g+0x6D2B79F5|0; let t=Math.imul(g^g>>>15,1|g); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const ent=(h,a,b)=>a+Math.floor(h()*(b-a+1)), un=(h,l)=>l[ent(h,0,l.length-1)];
const nb=x=>String(x).replace('.',',').replace(/\B(?=(\d{3})+$)/g,x>=1000&&Number.isInteger(x)?' ':'');

function suite(h){
  const fam=ent(h,0,7), T=[]; let i,s;
  if(fam===0){ const a=ent(h,1,9),d=ent(h,2,4),p=ent(h,1,3); let v=a; for(let k=0;k<6;k++){T.push(v);v+=d+k*p;} i='Regarde ce qu’on ajoute à chaque fois.'; s=`On ajoute ${d}, puis ${d+p}, puis ${d+2*p}… Le dernier ajout est ${d+4*p}.`; }
  if(fam===1){ const c=ent(h,1,6),n=ent(h,1,3); for(let k=0;k<6;k++)T.push((n+k)**2+c); i='Pense aux carrés : 1, 4, 9, 16, 25…'; s=`Ce sont les carrés, plus ${c} : le suivant est ${n+5}² + ${c}.`; }
  if(fam===2){ const a=ent(h,1,5),q=un(h,[2,3]),c=ent(h,1,3); let v=a+c; for(let k=0;k<6;k++){T.push(v);v=v*q+c;} i='On multiplie, puis on ajoute, toujours les mêmes nombres.'; s=`À chaque fois, on multiplie par ${q}, puis on ajoute ${c}.`; }
  if(fam===3){ const a=ent(h,1,4),b=ent(h,a+1,9); T.push(a,b); while(T.length<7)T.push(T[T.length-1]+T[T.length-2]); i='Chaque nombre dépend des deux d’avant.'; s='Chaque nombre est la somme des deux précédents.'; }
  if(fam===4){ const n=ent(h,1,4); for(let k=0;k<6;k++)T.push((n+k)*(n+k+1)); i='Chaque nombre est le produit de deux entiers qui se suivent.'; s=`${n} × ${n+1}, ${n+1} × ${n+2}, … : le suivant est ${n+5} × ${n+6}.`; }
  if(fam===5){ const a=ent(h,1,9),p=ent(h,2,5),b=ent(h,30,50),r=ent(h,2,5); for(let k=0;k<4;k++)T.push(a+k*p,b-k*r); T.pop(); i='Deux suites sont mélangées : lis un nombre sur deux.'; s=`Un nombre sur deux augmente de ${p}, l’autre baisse de ${r}. Le nombre cherché est dans la première suite.`; }
  if(fam===6){ const c=un(h,[-1,1,2]); for(let k=1;k<7;k++)T.push(k**3+c); i='Pense aux cubes : 1, 8, 27, 64…'; s=`Ce sont les cubes, ${c<0?'moins':'plus'} ${Math.abs(c)} : le suivant est 6³ ${c<0?'−':'+'} ${Math.abs(c)}.`; }
  if(fam===7){ const c=ent(h,1,4),a=c+ent(h,1,4); let v=a; for(let k=0;k<7;k++){T.push(v);v=k%2?v-c:v*2;} i='Deux opérations se répètent, l’une après l’autre.'; s=`On multiplie par 2, puis on enlève ${c}, et on recommence.`; }
  const r=T.pop();
  return {q:`Quel nombre vient ensuite ?<span class="en-grand">${T.map(nb).join(' ; ')} ; …</span>`,r,i,s};
}

const FORMES=[ // le résultat, puis l'écriture
  [(a,b,c,d)=>a*b+c-d,(a,b,c,d)=>`${a} × ${b} + ${c} − ${d}`],
  [(a,b,c,d)=>(a+b)*c-d,(a,b,c,d)=>`(${a} + ${b}) × ${c} − ${d}`],
  [(a,b,c,d)=>a*(b-c)+d,(a,b,c,d)=>`${a} × (${b} − ${c}) + ${d}`],
  [(a,b,c,d)=>a*b-c*d,(a,b,c,d)=>`${a} × ${b} − ${c} × ${d}`],
  [(a,b,c,d)=>(a-b)*(c+d),(a,b,c,d)=>`(${a} − ${b}) × (${c} + ${d})`]];
function compte(h){
  for(;;){
    const N=new Set([un(h,[10,15,20,25])]); while(N.size<4)N.add(ent(h,2,9));
    const o=[...N]; for(let k=3;k>0;k--){const j=ent(h,0,k);[o[k],o[j]]=[o[j],o[k]];}
    const [f,e]=un(h,FORMES), r=f(...o);
    if(r<30||r>300||f===FORMES[2][0]&&o[1]-o[2]<2||f===FORMES[4][0]&&o[0]-o[1]<2) continue;
    const l=[...N].sort((x,y)=>x-y);
    return {q:`Avec ces quatre nombres, chacun utilisé une seule fois, obtiens <b>${r}</b>.`,nombres:l,r,i:`Le dernier calcul peut être une ${f===FORMES[0][0]||f===FORMES[1][0]||f===FORMES[3][0]?'soustraction':f===FORMES[2][0]?'addition':'multiplication'}.`,s:`Par exemple : ${e(...o)} = ${r}.`};
  }
}

const chif=n=>[Math.floor(n/10),n%10], premier=n=>{for(let k=2;k*k<=n;k++)if(n%k===0)return false;return n>1;};
function indices(h,n){
  const [d,u]=chif(n),L=[];
  L.push(n%2?['Je suis impair',m=>m%2===1]:['Je suis pair',m=>m%2===0]);
  [3,4,7,9,11].forEach(k=>{ if(n%k===0)L.push([`Je suis un multiple de ${k}`,m=>m%k===0]); });
  if(Number.isInteger(Math.sqrt(n)))L.push(['Je suis le carré d’un entier',m=>Number.isInteger(Math.sqrt(m))]);
  if(premier(n))L.push(['Je suis un nombre premier',premier]);
  L.push([`La somme de mes chiffres est ${d+u}`,m=>chif(m)[0]+chif(m)[1]===d+u]);
  if(d!==u)L.push(d>u?['Mon chiffre des dizaines est plus grand que celui des unités',m=>chif(m)[0]>chif(m)[1]]:['Mon chiffre des unités est plus grand que celui des dizaines',m=>chif(m)[0]<chif(m)[1]]);
  L.push(n>50?['Je suis plus grand que 50',m=>m>50]:n<50?['Je suis plus petit que 50',m=>m<50]:['Je suis un multiple de 10',m=>m%10===0]);
  return L;
}
const TOUS=Array.from({length:90},(_,k)=>k+10);
function quiSuisJe(h){
  for(;;){
    const n=ent(h,12,98),L=indices(h,n),C=[];
    while(C.length<3&&L.length)C.push(L.splice(ent(h,0,L.length-1),1)[0]);
    const reste=c=>TOUS.filter(m=>c.every(x=>x[1](m)));
    if(reste(C).length!==1||C.some((_,k)=>reste(C.filter((_,j)=>j!==k)).length===1))continue;
    const deux=reste(C.slice(0,2));
    if(deux.length>12)continue;
    return {q:`J’ai deux chiffres.<br>${C.map(c=>c[0]+'.').join('<br>')}`,r:n,i:'Écris tous les nombres qui vérifient une des phrases, puis barre ceux que les autres éliminent.',s:`Les deux premières phrases laissent ${deux.join(', ')}. La troisième ne garde que ${n}.`};
  }
}

const TRIOS=[['🍍','🍌','🥭'],['🐠','🐢','🐙'],['🌺','🌴','🐚'],['🦔','🦎','🐦']];
function symboles(h){
  const [A,B,C]=un(h,TRIOS); let a,b,c;
  do{a=ent(h,2,9);b=ent(h,2,9);c=ent(h,2,9);}while(a===b||b===c||a===c);
  const E=[[`${A} + ${A} + ${A}`,3*a]];
  E.push(un(h,[[`${A} + ${B} + ${B}`,a+2*b],[`${A} × ${B}`,a*b]]));
  E.push(un(h,[[`${B} + ${C} + ${C}`,b+2*c],[`${A} × ${B} + ${C}`,a*b+c]]));
  /* la dernière ligne ne se redemande pas telle quelle */
  const [t,r,s]=un(h,[[`${A} + ${B} × ${C}`,a+b*c,`${a} + ${b} × ${c}`],[`${C} + ${A} × ${B}`,c+a*b,`${c} + ${a} × ${b}`],[`${B} + ${C} × ${C}`,b+c*c,`${b} + ${c} × ${c}`]].filter((_,k)=>k!==1||!E[2][0].includes('×')));
  return {q:`Chaque dessin cache un nombre.<span class="en-grand">${E.map(e=>e.join(' = ')).join('<br>')}</span>Combien vaut <span class="en-nw">${t}</span> ?`,r,i:'La première ligne donne le premier dessin. Et à la fin, la multiplication passe avant l’addition.',s:`${A} = ${a}, ${B} = ${b}, ${C} = ${c}. Donc ${s} = ${r}.`};
}

/* ---------- Le jour ---------- */
const jourReunion=()=>Math.floor((Date.now()+4*3600e3)/864e5);   // UTC + 4, sans heure d'été
const GENRES=[['Le défi du dimanche',DEFIS],['La suite',suite],['Le compte est bon',compte],['Qui suis-je ?',quiSuisJe],['Les symboles',symboles],['La question piège',PIEGES],['Logique',LOGIQUE]];
function enigmeDu(j){
  const [genre,g]=GENRES[(j+4)%7];              // le jour 0 est le jeudi 1er janvier 1970
  return {genre,...(typeof g==='function'?g(semer(j)):g[Math.floor((j+4)/7)%g.length])};
}

/* ---------- Le juge ---------- */
/* Un calcul : + − × ÷ et parenthèses, sans jamais l'exécuter comme du code. */
function calculer(t){
  const S=t.replace(/\s/g,'').replace(/[x*]/gi,'×').replace(/[/:]/g,'÷').replace(/[-–]/g,'−');
  const J=S.match(/\d+|[+−×÷()]/g)||[]; let k=0;
  if(!J.length||J.join('')!==S)throw 0;
  const fac=()=>{const j=J[k++]; if(j==='('){const v=som(); if(J[k++]!==')')throw 0; return v;} if(!/^\d/.test(j||''))throw 0; return +j;};
  const pro=()=>{let v=fac(); while(J[k]==='×'||J[k]==='÷'){const o=J[k++],w=fac(); if(o==='÷'&&!w)throw 0; v=o==='×'?v*w:v/w;} return v;};
  const som=()=>{let v=pro(); while(J[k]==='+'||J[k]==='−')v=J[k++]==='+'?v+pro():v-pro(); return v;};
  const v=som(); if(k<J.length)throw 0;
  return {v,nombres:J.filter(j=>/\d/.test(j)).map(Number).sort((x,y)=>x-y)};
}
/* rend '' si c'est juste, sinon la phrase à montrer */
function juger(e,rep){
  if(e.choix)return +rep===e.r?'':'Ce n’est pas ça. Essaie encore !';
  if(e.nombres){
    let c; try{c=calculer(String(rep).split('=')[0]);}catch(x){return 'Ce calcul n’est pas complet. Vérifie les signes et les parenthèses.';}
    if(c.nombres.join()!==e.nombres.join())return `Utilise ${e.nombres.slice(0,3).join(', ')} et ${e.nombres[3]}, chacun une seule fois.`;
    return Math.abs(c.v-e.r)<1e-9?'':`Ton calcul donne ${nb(Math.round(c.v*100)/100)}. Il faut ${e.r}.`;
  }
  const t=String(rep).replace(/[\s€°]/g,'').replace(',','.');
  if(!/^-?\d*\.?\d+$/.test(t))return 'Écris un nombre.';
  return Math.abs(+t-e.r)<1e-9?'':'Ce n’est pas ça. Essaie encore !';
}
const reponse=e=>e.choix?e.choix[e.r]:e.nombres?'':nb(e.r);

/* ---------- La mémoire de l'appareil ---------- */
const CLE='enigmePortail';
const lire=()=>{try{const m=JSON.parse(localStorage.getItem(CLE));if(m&&m.jour>=0&&m.serie>0)return m;}catch(e){}return {jour:-9,serie:0};};
const garder=j=>{const m=lire();if(m.jour===j)return m.serie;const serie=m.jour===j-1?m.serie+1:1;try{localStorage.setItem(CLE,JSON.stringify({jour:j,serie}));}catch(e){}return serie;};

/* ---------- La carte ---------- */
function ouvrir(hote){
  const j=jourReunion(),e=enigmeDu(j),h=enigmeDu(j-1),rh=reponse(h);
  const date=new Date(j*864e5).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'});
  hote.innerHTML=`<h2 class="en-titre"><button type="button" class="en-tete" aria-expanded="false" aria-controls="en-dedans"><span class="en-nom">L’énigme du jour</span><span class="en-genre">${e.genre}</span><span class="en-date">${date}</span><svg class="en-fleche" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 7l6 6l6-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button></h2>
  <div id="en-dedans" hidden>
  <div class="en-corps"><div class="en-q">${e.q}</div>${e.fig||''}</div>
  <form class="en-rep" autocomplete="off">${e.choix?`<div class="en-choix">${e.choix.map((c,k)=>`<button type="button" data-k="${k}">${c}</button>`).join('')}</div>`
    :`${e.nombres?`<div class="en-touches">${[...e.nombres,'+','−','×','÷','(',')','⌫'].map(t=>`<button type="button" data-t="${t}"${t==='⌫'?' aria-label="Effacer"':''}${typeof t==='number'?' class="en-n"':''}>${t}</button>`).join('')}</div>`:''}
    <div class="en-ligne"><input type="text" aria-label="${e.nombres?'Ton calcul':'Ta réponse'}" placeholder="${e.nombres?'Ton calcul':'Ta réponse'}" inputmode="${e.nombres?'none':'decimal'}" maxlength="40"><button class="en-ok">Vérifier</button></div>`}</form>
  <p class="en-msg" role="status" aria-live="polite"></p>
  <div class="en-bas"><button type="button" class="en-ind" aria-expanded="false">Indice</button><p class="en-indice" hidden>${e.i}</p></div>
  <details class="en-hier"><summary>La solution d’hier</summary><div>${h.q}${h.fig||''}</div><p><b>${rh?'Réponse : '+rh+'.':''}</b> ${h.s}</p></details></div>`;
  const $=s=>hote.querySelector(s),champ=$('input'),msg=$('.en-msg');
  const gagne=(serie)=>{
    msg.className='en-msg juste';
    msg.innerHTML=`<b>Bravo !</b> ${e.s}${serie>1?` <span class="en-nw">🔥 ${serie} jours de suite</span>`:''}`;
    hote.querySelectorAll('.en-rep button,.en-rep input').forEach(b=>b.disabled=true);
    if(e.choix)$(`[data-k="${e.r}"]`).classList.add('juste');
    $('.en-bas').hidden=true;
  };
  const essai=(rep,b)=>{
    const m=juger(e,rep);
    if(!m){ gagne(garder(j)); return; }
    msg.className='en-msg faux'; msg.textContent=m; if(b){b.classList.add('faux');b.disabled=true;}
  };
  /* fermée à l'arrivée ; un clic sur son titre l'ouvre, un autre la referme (la réponse commencée reste) */
  $('.en-tete').onclick=()=>{const d=$('#en-dedans');d.hidden=!d.hidden;$('.en-tete').setAttribute('aria-expanded',!d.hidden);};
  $('form').addEventListener('submit',ev=>{ev.preventDefault(); if(!champ)return; if(!champ.value.trim()){msg.className='en-msg';msg.textContent='Écris d’abord ta réponse.';champ.focus();return;} essai(champ.value);});
  hote.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>essai(b.dataset.k,b));
  hote.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{
    let d=champ.selectionStart,f=champ.selectionEnd,t=b.dataset.t;
    if(t==='⌫'){t='';if(d===f)d=Math.max(0,d-1);}
    champ.setRangeText(t,d,f,'end'); champ.focus(); champ.dispatchEvent(new Event('input'));
  });
  if(champ)champ.addEventListener('input',()=>{msg.className='en-msg';msg.textContent='';});
  $('.en-ind').onclick=()=>{const p=$('.en-indice');p.hidden=!p.hidden;$('.en-ind').setAttribute('aria-expanded',!p.hidden);};
  const m=lire(); if(m.jour===j)gagne(m.serie);
  hote.hidden=false;
}
const API={ouvrir,enigmeDu,juger,jourReunion,LISTES:{PIEGES,LOGIQUE,DEFIS}};
if(typeof module!=='undefined'&&module.exports)module.exports=API; else window.ENIGMES=API;
})();
