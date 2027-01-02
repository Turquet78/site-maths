/* pavage-escher.html (Turquet, décembre 2026) : déformer un carré de côté 100 ; le bord d'en face est l'image par une translation.
   Une pièce : les points intérieurs du bord gauche (g) et du bord haut (h) ; le droit et le bas en découlent.
   Mode « demi-tour » (E.tour, janvier 2027) : quatre bords indépendants, g, h, r (droit) et b (bas). On n'en garde que la première moitié ;
   l'autre est son image par le demi-tour autour du milieu du bord. Une pièce sur deux a la tête en bas.
   Mode « quart de tour » (E.quart) : g et r entiers ; le haut est l'image du gauche autour du coin (0 ; 0), le bas celle du droit autour du coin (100 ; 100).
   Mode « deux animaux » (E.duo) : quatre bords entiers et libres ; les cases d'une couleur portent la pièce, les autres le trou qu'elle laisse (autre). */
{
const $=i=>document.getElementById(i),mot=(e,t,c='')=>{e.innerHTML=t;e.className='mot '+c};
const INK='#1e2a4a',f=v=>+v.toFixed(2),K=12,vec=x=>`<span class="vec">${x}</span>`;
/* un bord échantillonné, droit ou arrondi (Catmull-Rom) */
function bord(pts,a,b,rond){const P=[a,...pts,b],R=[];if(!pts.length)return[a,b];
  for(let i=0;i<P.length-1;i++){const p=P[i-1]||P[i],q=P[i],r=P[i+1],s=P[i+2]||r;for(let k=0;k<K;k++){const t=k/K;
    R.push(rond?[0,1].map(c=>.5*(2*q[c]+(r[c]-p[c])*t+(2*p[c]-5*q[c]+4*r[c]-s[c])*t*t+(3*q[c]-p[c]-3*r[c]+s[c])*t*t*t)):[0,1].map(c=>q[c]+(r[c]-q[c])*t))}}
  R.push(b);return R}
const de=(P,x,y)=>P.map(p=>[p[0]+x,p[1]+y]),ligne=P=>'M'+P.map(p=>f(p[0])+' '+f(p[1])).join('L');
const MODE=E=>E.tour?'tour':E.quart?'quart':E.duo?'duo':'',COT=E=>E.tour||E.duo?['g','h','r','b']:E.quart?['g','r']:['g','h'],FIN={g:[0,100],r:[0,100],h:[100,0],b:[100,0]},ORI={g:[0,0],h:[0,0],r:[100,0],b:[0,100]};
const envers=(c,p)=>[FIN[c][0]-p[0],FIN[c][1]-p[1]],demi=(E,c)=>de(bord([...E[c],...[...E[c]].reverse().map(p=>envers(c,p))],[0,0],FIN[c],E.rond),...ORI[c]);
/* le point l d'un bord c, vu sur la pièce : s=0, le point bleu ; s=1, son image (loc : le chemin inverse) */
const plus=(p,q,k=1)=>[p[0]+k*q[0],p[1]+k*q[1]],GLI={g:[100,0],h:[0,100]};
const abs=(E,c,l,s)=>!s?plus(l,ORI[c]):E.tour?plus(envers(c,l),ORI[c]):E.quart?[l[1],(c==='g'?0:100)-l[0]]:plus(l,GLI[c]);
const loc=(E,c,p,s)=>!s?plus(p,ORI[c],-1):E.tour?envers(c,plus(p,ORI[c],-1)):E.quart?[(c==='g'?0:100)-p[1],p[0]]:plus(p,GLI[c],-1);
const autre=E=>({...E,g:E.r,r:E.g,h:E.b,b:E.h,d:E.d2||[]});
const bords=E=>{if(E.quart||E.duo){const e=(c,s)=>bord(E[c],[0,0],FIN[c],E.rond).map(p=>abs(E,c,p,s));return E.quart?{G:e('g',0),H:e('g',1),D:e('r',0),B:e('r',1)}:{G:e('g',0),H:e('h',0),D:e('r',0),B:e('b',0)}}if(E.tour)return{G:demi(E,'g'),H:demi(E,'h'),D:demi(E,'r'),B:demi(E,'b')};const G=bord(E.g,[0,0],[0,100],E.rond),H=bord(E.h,[0,0],[100,0],E.rond);return{G,H,D:de(G,100,0),B:de(H,0,100)}};
const contour=E=>{const{G,H,D,B}=bords(E);return[...H.slice(0,-1),...D.slice(0,-1),...[...B].reverse().slice(0,-1),...[...G].reverse().slice(0,-1)]};
const trace=E=>ligne(contour(E))+'Z';
/* les bords se croisent-ils ? */
function croise(P){const n=P.length,o=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];for(let j=i+2;j<n;j++){if(!i&&j===n-1)continue;const c=P[j],d=P[(j+1)%n];
    if(Math.max(a[0],b[0])<Math.min(c[0],d[0])||Math.max(c[0],d[0])<Math.min(a[0],b[0])||Math.max(a[1],b[1])<Math.min(c[1],d[1])||Math.max(c[1],d[1])<Math.min(a[1],b[1]))continue;
    if(o(a,b,c)*o(a,b,d)<=0&&o(c,d,a)*o(c,d,b)<=0)return true}}return false}
const rate=E=>croise(contour(E))||!!E.duo&&croise(contour(autre(E)));
const oeil=([x,y])=>`<circle cx="${f(x)}" cy="${f(y)}" r="6.5" fill="#fff" stroke="${INK}" stroke-width="1.5"/><circle cx="${f(x+1)}" cy="${f(y)}" r="3" fill="${INK}"/>`;
const details=E=>E.d.map(d=>d.o?oeil(d.o):`<path d="${d.t.length>1?ligne(d.t):ligne(d.t)+'h.01'}" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`).join('');

/* ---- question 1 : le bord droit est la copie du bord gauche */
{const g=[[20,25],[-13,68]],G=bord(g,[0,0],[0,100],true),CH=[['mir',G.map(p=>[100-p[0],p[1]]),'Non. Il y a un trou et une superposition : le creux de l’une doit recevoir la bosse de l’autre.'],['ok',de(G,100,0),`Juste ! Le bord droit est la copie exacte du bord gauche : on l’a fait glisser de la longueur du carré.`],['ren',[...G].reverse().map(p=>[100+p[0],100-p[1]]),'Non. Regarde le haut : la bosse n’est pas en face du creux.']];
const d=D=>ligne([...D,...[...G].reverse()])+'Z';
$('a-choix').innerHTML=CH.map((c,i)=>`<button data-i="${i}" aria-label="Pièce ${i+1}"><svg viewBox="-18 -6 142 112" aria-hidden="true"><path d="${d(c[1])}" fill="#9dbdf2" stroke="${INK}" stroke-width="1.6"/><path d="${ligne(c[1])}" fill="none" stroke="#d3202f" stroke-width="3"/></svg></button>`).join('');
$('a-choix').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const c=CH[b.dataset.i],s=$('a-fig');s.removeAttribute('hidden');
  s.innerHTML=`<path d="${d(c[1])}" fill="#9dbdf2" stroke="${INK}" stroke-width="1.5"/><path transform="translate(100)" d="${d(c[1])}" fill="#f8dc7a" fill-opacity=".75" stroke="${INK}" stroke-width="1.5"/>`;
  if(c[0]!=='ok'){b.classList.add('bad');mot($('a-mot'),c[2],'faux');return}
  $('a-choix').querySelectorAll('button').forEach(k=>{k.disabled=true;k.classList.remove('bad')});b.classList.add('ok');mot($('a-mot'),c[2],'bien')}}

/* ---- question 2 : l'atelier */
const MOD={carre:{g:[],h:[],d:[],rond:true},
 poisson:{g:[[12,20],[36,50],[12,80]],h:[[26,-3],[50,-24],[64,-3]],d:[{o:[106,42]},{t:[[84,26],[77,38],[75,50],[77,62],[84,74]]},{t:[[118,60],[124,58],[129,54]]},{t:[[50,40],[56,45],[56,53],[50,58]]},{t:[[60,30],[66,35],[66,43],[60,48]]}],rond:true},
 chat:{g:[],h:[[10,-24],[32,-4],[68,-4],[90,-24]],d:[{o:[33,30]},{o:[67,30]},{t:[[46,44],[54,44],[50,49],[46,44]]},{t:[[50,49],[50,54],[44,58],[39,55]]},{t:[[50,54],[56,58],[61,55]]},{t:[[30,48],[12,44]]},{t:[[30,53],[12,55]]},{t:[[70,48],[88,44]]},{t:[[70,53],[88,55]]}],rond:false},
 vague:{g:[[20,30],[-20,70]],h:[[30,-20],[70,20]],d:[],rond:true}};
const PAL=[['#9dbdf2','#f8dc7a'],['#8fd0a6','#f4b6cc'],['#f2a987','#cdb4ec'],['#ffffff','#c9d5ef']];
/* les défis, du plus facile au plus difficile : refaire à peu près le pavage montré ; la forme d'abord, puis les yeux et le trait numéro « trait » quand le modèle en a (q : ce qu'on demande) */
const DEF=[{n:'Les flèches',g:[[26,50]],h:[],rond:false},{n:'Les ailes',g:[[26,50]],h:[[50,-26]],rond:true},{n:'Les vagues',g:[],h:[[25,-26],[75,26]],rond:true},{n:'Les fantômes',g:[[20,28],[-20,72]],h:[[50,-28]],rond:true,q:'les deux yeux',d:[{o:[50,12]},{o:[76,12]},{t:[[56,30],[63,36],[70,30]]}]},
 {n:'Les éclairs',g:[[26,38],[-18,62]],h:[[38,18],[62,-22]],rond:false},{n:'Les monstres',g:[[0,30],[28,46],[0,62]],h:[[22,-26],[50,2],[78,-26]],rond:false,q:'les deux yeux et les dents',trait:2,nt:'les dents',d:[{o:[46,28]},{o:[76,28]},{t:[[38,50],[46,60],[54,50],[62,60],[70,50],[78,60],[86,50],[38,50]]}]},
 {n:'Les canards',g:[[14,44]],h:[[15,-17],[36,8],[58,0],[60,-36],[90,-36],[88,-2]],rond:true,q:'l’œil et l’aile',trait:3,nt:'l’aile',d:[{o:[72,-22]},{t:[[92,-26],[80,-20],[93,-13]]},{t:[[80,-20],[95,-19]]},{t:[[28,34],[40,54],[62,54],[74,36],[52,40],[28,34]]},{t:[[42,46],[54,48],[62,45]]}]},
 {n:'Le puzzle des chats',g:[[3,10],[24,3],[23,20],[1,24]],h:[[25,-7],[15,-25],[20,-50],[50,-39],[80,-50],[85,-25],[75,-7]],rond:true,q:'les deux yeux et la bouche',trait:2,nt:'le nez et la bouche',d:[{o:[36,-23]},{o:[64,-23]},{t:[[41,-6],[45,-4],[50,-9],[45,-14],[55,-14],[50,-9],[55,-4],[59,-6]]},{t:[[31,-10],[20,-13]]},{t:[[69,-10],[80,-13]]},{t:[[38,6],[50,10],[62,6]]}]},
 {n:'Les dodos',tour:true,g:[[-11,30]],h:[[15,-10],[-2,-23],[22,-41],[45,-34]],r:[[13,20]],b:[[27,3],[21,18],[42,19]],rond:true,q:'l’œil et l’aile',trait:1,nt:'l’aile',d:[{o:[31,-26]},{t:[[49,51],[64,48],[80,55],[88,67],[76,66],[76,74],[65,70],[54,66],[49,51]]},{t:[[3,-24],[11,-24],[18,-28]]},{t:[[59,55],[73,60]]}]},
 {n:'Les dinosaures',quart:true,g:[[25,3],[31,9],[39,28],[33,46],[12,52],[-7,91]],h:[],r:[[5,30],[40,43],[7,70]],b:[],rond:true,q:'l’œil et la bouche',trait:1,nt:'la bouche',d:[{o:[27,-24]},{t:[[3,-11],[16,-8],[29,-12]]},{t:[[6,-10],[9,-4],[12,-9],[15,-3],[18,-9],[21,-4],[24,-10]]},{t:[[68,28],[64,39],[54,42],[47,38]]},{t:[[54,42],[47,46]]},{t:[[66,74],[69,61],[80,57],[90,64],[91,78]]}]},
 {n:'Chats et éléphants',duo:true,g:[[-2,9],[-25,11],[-26,26],[-1,30]],h:[[25,-7],[15,-25],[20,-50],[50,-39],[80,-50],[85,-25],[75,-7]],r:[[-19,13],[-29,48],[-39,68],[-21,70],[-9,54]],b:[[50,-20]],rond:true,q:'les deux yeux et la bouche',trait:2,nt:'le nez et la bouche',d:[{o:[36,-23]},{o:[64,-23]},{t:[[41,-6],[45,-4],[50,-9],[45,-14],[55,-14],[50,-9],[55,-4],[59,-6]]},{t:[[31,-10],[20,-13]]},{t:[[69,-10],[80,-13]]}],d2:[{o:[-4,20]},{t:[[10,10],[22,0],[36,4],[42,18],[38,34],[26,42],[16,36],[13,24],[10,10]]},{t:[[-27,55],[-18,57]]},{t:[[-24,45],[-15,47]]},{t:[[-9,45],[-3,48],[3,44]]}]}],FACILES=4,BON=70,reussis=new Set;let df=-1,aide=false;
const cop=x=>JSON.parse(JSON.stringify(x));const carre=D=>({...cop(MOD.carre),rond:D.rond,...MODE(D)&&{[MODE(D)]:true,r:[],b:[]}});let E=cop(MOD.carre),H=[],mode='',outil='tirer',sel=null,pal=0,main=null;
const S=$('b-piece'),dire=(t,c)=>mot($('b-mot'),t,c),garder=()=>{H.push(cop(E));if(H.length>60)H.shift()};
const AIDE={tirer:'Touche un bord et tire.',crayon:'Dessine sur la pièce : le dessin se répète partout.',gomme:'Passe sur un trait ou un œil pour l’effacer.',oeil:'Touche la pièce pour poser un œil.'};
/* la gomme : tout détail (trait entier ou œil) que touche le passage du point a au point b disparaît ; un geste = un seul « Annuler » */
const pres=(p,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*u+(p[1]-a[1])*v)/(u*u+v*v||1)));return Math.hypot(a[0]+t*u-p[0],a[1]+t*v-p[1])};
function gommer(a,b){const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/3)||1,P=[...Array(n+1)].map((_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n]);
  const R=E.d.filter(d=>!P.some(p=>d.o?pres(p,d.o,d.o)<9:d.t.some((q,i)=>pres(p,q,d.t[i+1]||q)<6)));
  if(R.length<E.d.length){if(!main.neuf){garder();main.neuf=1}E.d=R;voir()}}
/* le mur : une seule pièce définie, recopiée par translation ; deux voisines n'ont jamais la même couleur */
$('b-mur').innerHTML=`<defs><g id="tuile"><path stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/></g><g id="deco"></g><g id="tuile2"><path stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/></g><g id="deco2"></g></defs><g id="b-cop"></g>`;
const place=(D,i,j)=>`transform="translate(${i*100} ${j*100+20})${D.tour&&(i+j)&1?' rotate(180 50 50)':D.quart&&(i&1||j&1)?` rotate(${i&1&&j&1?180:i&1?90:-90} 50 50)`:''}"`;
const copies=(I,J)=>{let a='',b='';for(let j=-2;j<J;j++)for(let i=-2;i<I;i++){const k=E.duo&&(i+j)&1?2:'';a+=`<use href="#tuile${k}" ${place(E,i,j)} fill="${PAL[pal][(i+j)&1]}"/>`;b+=`<use href="#deco${k}" ${place(E,i,j)}/>`}return a+b};
const teindre=()=>{$('b-cop').innerHTML=copies(8,7);$('b-pal').innerHTML=PAL.map((p,i)=>`<button data-i="${i}" aria-pressed="${i===pal}" aria-label="Couleurs ${i+1}" style="background:linear-gradient(115deg,${p[0]} 50%,${p[1]} 50%)"></button>`).join('')};
function voir(){if(mode!==MODE(E)){mode=MODE(E);teindre()}$('b-modele').querySelectorAll('button').forEach(b=>{b.disabled=df>=0&&!!MODE(DEF[df])&&b.dataset.m!=='carre'});const t=trace(E),{G,H:h,D,B}=bords(E);$('tuile').firstChild.setAttribute('d',t);$('deco').innerHTML=details(E);if(E.duo)$('tuile2').firstChild.setAttribute('d',trace(autre(E)));
  const gros=(P,c)=>`<path class="bord" data-c="${c}" d="${ligne(P)}" fill="none" stroke="#fff" stroke-opacity="0" stroke-width="26" stroke-linecap="butt"/>`;
  const pts=COT(E).map(c=>E[c].map((l,i)=>{const v=sel&&sel.c===c&&sel.i===i,p=abs(E,c,l,0);
    return(E.duo?[[p,0]]:[[p,0],[abs(E,c,l,1),1]]).map(([r,s])=>`<g class="pt" data-c="${c}" data-i="${i}" data-s="${s}"><circle cx="${f(r[0])}" cy="${f(r[1])}" r="13" fill="#fff" fill-opacity="0"/><circle cx="${f(r[0])}" cy="${f(r[1])}" r="${s?4:5.5}" fill="${v?'#d3202f':s?'#fff':'#1746c4'}" stroke="${v?'#d3202f':'#1746c4'}" stroke-width="1.8"/></g>`).join('')}).join('')).join('');
  S.innerHTML=`<path d="${t}" fill="${PAL[pal][0]}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><rect width="100" height="100" fill="none" stroke="#5b5870" stroke-dasharray="4 4" pointer-events="none"/><g pointer-events="none">${details(E)}</g>`+(df>=0&&aide?`<path d="${trace(DEF[df])}" fill="none" stroke="#d3202f" stroke-width="2.4" stroke-dasharray="7 5" pointer-events="none"/>`+(DEF[df].d||[]).map(d=>`<path d="${d.o?`M${d.o[0]-7} ${d.o[1]}a7 7 0 1 0 14 0a7 7 0 1 0 -14 0`:ligne(d.t)}" fill="none" stroke="#d3202f" stroke-width="2" stroke-dasharray="4 3" pointer-events="none"/>`).join(''):'')+(outil==='tirer'?gros(h,E.quart?'g1':'h0')+gros(B,E.quart?'r1':E.tour||E.duo?'b0':'h1')+gros(G,'g0')+gros(D,mode?'r0':'g1')+pts:'');
  $('b-annuler').disabled=!H.length;$('b-moins').disabled=!sel;$('b-forme').setAttribute('aria-pressed',E.rond);S.setAttribute('class',outil==='tirer'?'':outil)}
const tout=()=>{voir();aire();carte();comparer()};
/* deux pièces sur un quadrillage de pas 2 : l'aire qui n'est que dans l'une des deux */
const RX=Object.assign(document.createElement('canvas'),{width:120,height:120}).getContext('2d',{willReadFrequently:true});
const plein=E=>{RX.setTransform(1,0,0,1,0,0);RX.clearRect(0,0,120,120);RX.setTransform(.5,0,0,.5,35,35);RX.fill(new Path2D(trace(E)));const a=RX.getImageData(0,0,120,120).data,R=[];for(let i=3;i<a.length;i+=4)R.push(a[i]>127);return R};
const ecart=(A,B)=>{const b=plein(B);return 4*plein(A).reduce((n,v,i)=>n+(v!==b[i]),0)};
/* 0 % : le carré non déformé ; 100 % : exactement le modèle ; g, h… : ce qui reste faux sur chaque paire de bords */
const ressemble=(E,D)=>{const e=x=>ecart({...D,...x},D),C=COT(D),base=e(Object.fromEntries(C.map(c=>[c,[]])));return{pc:Math.max(0,Math.round(100*(1-ecart(E,D)/base))),...Object.fromEntries(C.map(c=>[c,e({[c]:E[c]||[],rond:E.rond})/base]))}};
/* l'écart entre deux points, à une pièce près : un œil posé chez la voisine compte aussi (sauf si les pièces ne se déduisent pas toutes par translation) */
const loin=(a,b,T)=>Math.hypot(...[0,1].map(i=>{const d=a[i]-b[i];return T?d:d-100*Math.round(d/100)}));
const serrer=T=>T.flatMap((p,i)=>{const q=T[i+1];if(!q)return[p];const n=Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/3)||1;return Array.from({length:n},(_,k)=>[p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n])});
/* ce qui manque encore dans le dessin, ou '' */
const manque=(E,D)=>{if(!D.q)return'';const Y=D.d.filter(d=>d.o),V=E.d.filter(d=>d.o),n=Y.length;
  if(V.length<n)return`La forme est bonne ! Prends l’outil « Œil » et pose ${n>1?'les deux yeux':'l’œil'}.`;if(V.length>n)return'Il y a trop d’yeux. Efface avec la gomme.';
  if(Y.some(y=>!V.some(v=>loin(v.o,y.o,MODE(D))<13)))return n>1?'Les yeux ne sont pas à la bonne place. Efface avec la gomme, puis recommence.':'L’œil n’est pas à la bonne place. Efface-le avec la gomme, puis recommence.';
  if(!D.trait)return'';const S=E.d.filter(d=>d.t).flatMap(d=>serrer(d.t)),part=(A,B,e)=>A.filter(a=>B.some(b=>loin(a,b,MODE(D))<e)).length/A.length;
  if(!S.length)return`Prends le crayon et dessine ${D.nt}.`;if(part(serrer(D.d[D.trait].t),S,12)<.75)return`Continue au crayon : dessine ${D.nt} comme sur le modèle, au même endroit.`;
  return part(S,D.d.filter(d=>d.t).flatMap(d=>serrer(d.t)),16)<.7?'Il y a des traits en trop. Efface-les avec la gomme.':''};
const pave=(D,p,I,J)=>{const U=D.duo?[D,autre(D)]:[D,D],t=U.map(trace);let s='';for(let j=-1;j<J;j++)for(let i=-1;i<I;i++)s+=`<path ${place(D,i,j)} d="${t[(i+j)&1]}" fill="${PAL[p][(i+j)&1]}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
  if(D.d)for(let j=-1;j<J;j++)for(let i=-1;i<I;i++)s+=`<g ${place(D,i,j)}>${details(U[(i+j)&1])}</g>`;return s};
const cartes=()=>{const c=(D,i)=>`<button data-i="${i}" aria-pressed="${i===df}" class="${reussis.has(i)?'ok':''}"><svg viewBox="0 0 400 300" aria-hidden="true">${pave(D,i%PAL.length,5,4)}</svg>Défi ${i+1} : ${D.n}${reussis.has(i)?' ✓':''}</button>`,L=DEF.map(c);$('b-defis').innerHTML=L.slice(0,FACILES).join('');$('b-durs').innerHTML=L.slice(FACILES).join('')};
function comparer(){if(df<0)return;const D=DEF[df],r=ressemble(E,D),forme=r.pc>=BON,reste=forme?manque(E,D):'',ok=forme&&!reste;$('deco2').innerHTML=D.duo&&E.duo&&forme?details({d:D.d2}):'';$('b-jauge').value=r.pc;$('b-pc').textContent=r.pc+' %';
  if(ok){reussis.add(df);cartes();$('b-suite').style.visibility=reussis.size===DEF.length?'hidden':'';dire(reussis.size===DEF.length?'Bravo ! Tu as réussi tous les défis !':`Bravo ! Ton pavage ressemble à ${r.pc} % au modèle.`,'bien');return}
  $('b-suite').style.visibility='hidden';if(forme){dire(reste,'presque');return}const c=COT(D).reduce((m,k)=>r[k]>r[m]?k:m),a={g:'gauche',h:'du haut',r:'droit',b:'du bas'}[c],B=`Le bord ${a}`,b=D[c].length;
  if(MODE(E)!==MODE(D))dire('Cette pièce vient d’un autre défi. Touche « Carré » pour repartir.','presque');
  else if(COT(E).every(k=>!E[k].length))dire('Touche un bord et tire.');
  else if(!b)dire(`${B} doit rester droit. Enlève ses points.`,'presque');
  else if(!E[c].length)dire(`Continue ! Déforme aussi le bord ${a}.`,'presque');
  else if(E[c].length<b)dire(`Continue ! Il faut ${b} points${MODE(D)?' bleus':''} ou plus sur le bord ${a}.`,'presque');
  else dire(`Pas encore : regarde bien le bord ${a}. ${r[c]>.9?'Tire-le dans l’autre sens.':'Déplace ses points.'}`,'presque')}
const lancer=i=>{df=i;aide=false;garder();const D=DEF[i];E=carre(D);sel=null;outil='tirer';$('b-outil').querySelectorAll('button').forEach(k=>k.setAttribute('aria-pressed',k.dataset.o===outil));
  $('b-defi').hidden=false;$('b-titre').textContent=`Défi ${i+1} : ${D.n}`;$('b-cons').innerHTML=({tour:'Ici, une pièce sur deux a la <b>tête en bas</b>. Tire une moitié d’un bord : l’autre moitié suit, par un <b>demi-tour</b> autour du milieu du bord. ',quart:'Ici, les pièces <b>tournent autour d’un coin</b>. Tire le bord gauche : le bord du haut suit, par un <b>quart de tour</b>. Tire le bord droit : le bord du bas suit aussi. ',duo:'Ici, il y a <b>deux animaux</b>. Construis le chat : ses quatre bords sont libres. L’autre animal apparaît tout seul, <b>dans les trous</b>. '}[MODE(D)]||'')+(D.q?`Refais à peu près ce pavage. D’abord la forme, puis <b>${D.q}</b>.`:'Refais à peu près ce pavage. Seule la forme de la pièce compte.');$('b-cible').innerHTML=pave(D,i%PAL.length,7,4);$('b-aide').setAttribute('aria-pressed',false);pal=i%PAL.length;teindre();cartes();tout();$('b-defi').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})};
$('b-defis').onclick=$('b-durs').onclick=e=>{const b=e.target.closest('button');if(b)lancer(+b.dataset.i)};
$('b-aide').onclick=()=>{aide=!aide;$('b-aide').setAttribute('aria-pressed',aide);voir()};
$('b-suite').onclick=()=>{let i=df;do i=(i+1)%DEF.length;while(reussis.has(i)&&i!==df);lancer(i)};
$('b-quitter').onclick=()=>{df=-1;aide=false;$('b-defi').hidden=true;cartes();voir();$('deco2').innerHTML='';dire(AIDE[outil])};
const pt=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(S.getScreenCTM().inverse());return[Math.max(-50,Math.min(150,p.x)),Math.max(-50,Math.min(150,p.y))]};
S.onpointerdown=e=>{if(main||e.button)return;const p=pt(e);
  if(outil==='oeil'){garder();E.d.push({o:p});tout();return}
  if(outil==='crayon'){garder();E.d.push({t:[p]});main={id:e.pointerId,t:E.d[E.d.length-1].t};S.setPointerCapture(e.pointerId);voir();return}
  if(outil==='gomme'){main={id:e.pointerId,z:p};S.setPointerCapture(e.pointerId);gommer(p,p);return}
  const q=e.target.closest('.pt'),b=e.target.closest('.bord');let c,i,s;
  if(q){c=q.dataset.c;i=+q.dataset.i;s=+q.dataset.s}
  else if(b){c=b.dataset.c[0];s=+b.dataset.c[1];const X=E.tour?5:7;if(E[c].length>=X){dire(E.tour?'5 points bleus par bord, c’est le maximum.':'7 points par bord, c’est le maximum.','presque');return}
    const m=loc(E,c,p,s),P=E.tour?de(demi(E,c),-ORI[c][0],-ORI[c][1]):bord(E[c],[0,0],FIN[c],E.rond);let k=0,D=1e9,T=0;
    for(let j=0;j<P.length-1;j++){const[a,z]=[P[j],P[j+1]],w=[z[0]-a[0],z[1]-a[1]],u=Math.max(0,Math.min(1,((m[0]-a[0])*w[0]+(m[1]-a[1])*w[1])/(w[0]**2+w[1]**2||1))),r=[a[0]+u*w[0],a[1]+u*w[1]],l=Math.hypot(r[0]-m[0],r[1]-m[1]);if(l<D){D=l;k=j;i=r;T=j+u}}
    let n=E[c].length?Math.floor(k/K):0;if(E.tour){const N=E[c].length;if(N?T/K>N+.5:T>.5){s=1;n=2*N-n;i=envers(c,i)}}const A=cop(E);A[c].splice(n,0,i);if(rate(A))return;garder();E=A;i=n;main={neuf:1}}
  else{sel=null;voir();return}
  sel={c,i};main={id:e.pointerId,c,i,s,o:plus(E[c][i],loc(E,c,p,s),-1),neuf:main?.neuf};S.setPointerCapture(e.pointerId);voir();dire('')};
const borne=(v,creux)=>Math.max(-50,Math.min(creux?50:130,v));
S.onpointermove=e=>{if(!main||e.pointerId!==main.id)return;const p=pt(e);
  if(main.t){const z=main.t[main.t.length-1];if(Math.hypot(z[0]-p[0],z[1]-p[1])>1.5&&main.t.length<400){main.t.push(p.map(f));voir()}return}
  if(main.z){gommer(main.z,p);main.z=p;return}
  if(!main.neuf){garder();main.neuf=1}const A=cop(E),l=plus(loc(E,main.c,p,main.s),main.o);A[main.c][main.i]=[borne(l[0],'gr'.includes(main.c)),borne(l[1],'hb'.includes(main.c))];
  if(rate(A)){dire('Stop : les bords se croiseraient.','presque');return}dire('');E=A;voir()};
S.onpointerup=S.onpointercancel=e=>{if(main&&e.pointerId===main.id){main=null;tout()}};
$('b-outil').onclick=e=>{const b=e.target.closest('button');if(!b)return;outil=b.dataset.o;sel=null;$('b-outil').querySelectorAll('button').forEach(k=>k.setAttribute('aria-pressed',k===b));dire(AIDE[outil]);voir()};
$('b-annuler').onclick=()=>{if(H.length){E=H.pop();sel=null;dire('');tout()}};
$('b-moins').onclick=()=>{if(!sel)return;const A=cop(E);A[sel.c].splice(sel.i,1);if(rate(A)){dire('Impossible : les bords se croiseraient.','presque');return}garder();E=A;sel=null;tout()};
$('b-forme').onclick=()=>{const A=cop(E);A.rond=!A.rond;if(rate(A)){dire('Impossible : les bords se croiseraient.','presque');return}garder();E=A;tout()};
$('b-modele').onclick=e=>{const b=e.target.closest('button');if(!b)return;garder();E=df>=0&&MODE(DEF[df])?carre(DEF[df]):cop(MOD[b.dataset.m]);sel=null;dire(MODE(E)?'Touche un bord et tire.':'Change ce modèle : tire un point bleu, ou touche un bord pour ajouter un point.');tout()};
$('b-pal').onclick=e=>{const b=e.target.closest('button');if(b){pal=+b.dataset.i;teindre();tout()}};
$('b-image').onclick=()=>{const x=`<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1320" viewBox="0 0 600 440">${$('b-mur').innerHTML}</svg>`,I=new Image;
  I.onload=()=>{const c=document.createElement('canvas');c.width=1800;c.height=1320;c.getContext('2d').drawImage(I,0,0);c.toBlob(async b=>{const F=new File([b],'mon-pavage.png',{type:'image/png'});
    if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[F]})){try{await navigator.share({files:[F]})}catch{}return}
    const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='mon-pavage.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);dire('Image enregistrée dans tes téléchargements.','bien')})};
  I.onerror=()=>dire('L’image n’a pas pu être enregistrée.','faux');I.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(x)};

/* ---- questions 3 et 4 : sur la pièce de l'élève, ou sur le poisson s'il n'a encore rien déformé, ou si ses pièces ne se déduisent pas toutes par translation */
const maPiece=()=>!MODE(E)&&(E.g.length||E.h.length)?E:MOD.poisson;
function aire(){const t=trace(maPiece());let q='';for(let i=-60;i<=160;i+=10)q+=`M${i} -60V160M-60 ${i}H160`;
  $('c-fig').innerHTML=`<defs><clipPath id="carre"><rect width="100" height="100"/></clipPath></defs><rect width="100" height="100" fill="#f3a79d"/><path d="${t}" fill="#8fd0a6"/><path d="${t}" fill="#dbe6fb" clip-path="url(#carre)"/><path d="${q}" stroke="#a9bae0" stroke-width=".5"/><rect width="100" height="100" fill="none" stroke="#5b5870" stroke-width="1.2" stroke-dasharray="4 3"/><path d="${t}" fill="none" stroke="${INK}" stroke-width="1.8"/>`}
const juger=I=>{for(const i of I){const v=i.value.trim().replace(/[−–]/g,'-').replace(/\s/g,'').replace(/^\+/,'').replace(',','.');i.classList.remove('ok','bad');if(v){const j=/^-?\d+(\.\d+)?$/.test(v)&&+v===+i.dataset.v;i.classList.add(j?'ok':'bad');i.disabled=j}}
  return I.some(i=>i.classList.contains('bad'))?'faux':I.some(i=>!i.value.trim())?'vide':'bien'};
const lever=(I,m)=>I.forEach(i=>{i.oninput=()=>{i.classList.remove('bad');mot(m,'')}});
{const I=[$('c-form').querySelector('input')],m=$('c-mot');lever(I,m);$('c-form').onsubmit=e=>{e.preventDefault();const r=juger(I);
  if(r==='faux')mot(m,'Non. Ne compte pas tous les carreaux : compare ce qu’on a enlevé et ce qu’on a ajouté.','faux');else if(r==='vide')mot(m,'Complète la case.');
  else{e.target.querySelector('button').hidden=true;mot(m,'Juste ! Chaque morceau enlevé d’un côté est ajouté de l’autre. Retourne déformer ta pièce : son aire ne change jamais.','bien')}}}
const CIB=[['A',2,1],['B',-1,2],['C',1,-1]],O=[1.6,2.2];
function carte(){const t=trace(maPiece()),B={'0,0':'#ef8a80'};CIB.forEach(c=>{B[c[1]+','+c[2]]='#f8dc7a'});let s='';
  const x=a=>(a+O[0])*100,y=b=>(O[1]-b)*100;for(let b=-3;b<5;b++)for(let a=-3;a<6;a++)s+=`<path transform="translate(${x(a)} ${y(b)})" d="${t}" fill="${B[a+','+b]||'#fff'}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>`;
  s+=CIB.map(([n,a,b])=>`<circle cx="${x(a)+50}" cy="${y(b)+50}" r="19" fill="#fff" stroke="${INK}" stroke-width="1.4"/><text x="${x(a)+50}" y="${y(b)+50}" font-size="27" fill="${INK}">${n}</text>`).join('');
  const X=x(0)+50,Y=y(0)+50,fl=(p,q,n,u,w)=>{const L=Math.hypot(q[0]-p[0],q[1]-p[1]),c=(q[0]-p[0])/L,d=(q[1]-p[1])/L;return`<path d="M${p}L${q[0]-c*8} ${q[1]-d*8}" stroke="#1746c4" stroke-width="4.5"/><path d="M${q}L${q[0]-c*15-d*7} ${q[1]-d*15+c*7}L${q[0]-c*15+d*7} ${q[1]-d*15-c*7}Z" fill="#1746c4"/><circle cx="${u}" cy="${w}" r="13" fill="#fff"/><text x="${u}" y="${w+2}" font-size="24" font-weight="700" fill="#1746c4">${n}</text><path d="M${u-7} ${w-10}h13m-4 -3l4 3l-4 3" fill="none" stroke="#1746c4" stroke-width="1.5"/>`};
  $('d-fig').innerHTML=s+fl([X,Y],[X+100,Y],'u',X+52,Y+22)+fl([X,Y],[X,Y-100],'v',X-22,Y-52)+`<circle cx="${X}" cy="${Y}" r="5" fill="#1746c4"/>`}
$('d-form').innerHTML=CIB.map(([n,a,b])=>`<p>${n} : <input type="text" autocomplete="off" data-v="${a}" aria-label="nombre devant u pour la pièce ${n}"> ${vec('u')} + <input type="text" autocomplete="off" data-v="${b}" aria-label="nombre devant v pour la pièce ${n}"> ${vec('v')}</p>`).join('')+'<div class="bar"><button class="plein">Vérifier</button><button type="button" id="d-aide">Indice</button></div><p class="mot" id="d-mot" role="status"></p>';
{const I=[...$('d-form').querySelectorAll('input')],m=$('d-mot');lever(I,m);
$('d-aide').onclick=()=>mot(m,`Compte les pièces : vers la droite, c’est +${vec('u')} ; vers la gauche, −${vec('u')} ; vers le haut, +${vec('v')} ; vers le bas, −${vec('v')}.`,'presque');
$('d-form').onsubmit=e=>{e.preventDefault();const r=juger(I);if(r==='faux')mot(m,'Non. Pars de la pièce rouge, et attention au sens : à gauche et en bas, le nombre est négatif.','faux');else if(r==='vide')mot(m,'Complète toutes les cases.');
  else{e.submitter?.remove();$('d-aide').hidden=true;mot(m,'Bravo ! Toutes les pièces du pavage s’obtiennent ainsi, avec deux nombres entiers.','bien');$('demo').hidden=false}}}
cartes();teindre();dire(AIDE.tirer);tout();
/* pour les vérifications */
window.pavage={autre,rate,manque,DEF,ressemble,trace,piece:()=>E,contour,croise,MOD,maj:x=>{E=x;tout()}};
}
