/* transport.html (Turquet, décembre 2026) : relier des tas à des trous au plus court, démontrer que deux trajets ne se
   croisent jamais, puis comparer la distance et son carré ; le théorème de Gangbo et McCann (1996). */
{
const $=i=>document.getElementById(i),mot=(e,t,c='')=>{e.innerHTML=t;e.className='mot '+c};
const doux=matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',vers=i=>$(i).scrollIntoView({behavior:doux});
/* ---- question 1. Chaque niveau : [tas, trous]. Tirés pour que la meilleure solution soit unique et nette, que « le trou
   le plus proche » échoue, et qu'une solution sans croisement ne soit pas toujours la meilleure. */
const NIV=[[[[75,23],[21,32],[14,19]],[[47,19],[57,28],[70,41]]],
 [[[78,31],[36,14],[49,48],[49,13]],[[57,35],[11,48],[26,37],[13,17]]],
 [[[80,46],[39,13],[48,38],[25,23],[19,7]],[[74,27],[18,34],[62,46],[9,22],[58,19]]],
 [[[54,45],[18,22],[25,52],[65,18],[70,44],[36,19]],[[10,53],[33,39],[79,9],[52,28],[52,7],[13,7]]]];
const d=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),J=$('a-jeu'),dire=(t,c)=>mot($('a-mot'),t,c),L='ABCDEF';
const perms=n=>n?perms(n-1).flatMap(p=>Array.from({length:n},(_,i)=>[...p.slice(0,i),n-1,...p.slice(i)])):[[]];
let k=0,T,H,va,choisi=-1,best,fini=false;const faits=new Set();
const cout=p=>p.reduce((s,j,i)=>s+(j<0?0:d(T[i],H[j])),0);
/* le point où deux trajets se croisent, ou null */
function croise(a,b,c,e){const D=(b[0]-a[0])*(e[1]-c[1])-(b[1]-a[1])*(e[0]-c[0]);if(!D)return null;
  const t=((c[0]-a[0])*(e[1]-c[1])-(c[1]-a[1])*(e[0]-c[0]))/D,u=((c[0]-a[0])*(b[1]-a[1])-(c[1]-a[1])*(b[0]-a[0]))/D;
  return t>0&&t<1&&u>0&&u<1?[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]:null}
const croisements=()=>{const R=[];va.forEach((j,i)=>va.forEach((l,m)=>{if(m>i&&j>=0&&l>=0){const c=croise(T[i],H[j],T[m],H[l]);if(c)R.push(c)}}));return R};
function voir(){const C=croisements();J.classList.toggle('gagne',fini);
  J.innerHTML=va.map((j,i)=>j<0?'':`<path class="traj" d="M${T[i]}L${H[j]}"/>`).join('')+
    H.map((h,j)=>`<g class="p" data-h="${j}" tabindex="0" role="button" aria-label="Trou ${j+1}" transform="translate(${h})"><circle class="halo" r="6"/><ellipse class="trou" rx="4.6" ry="3.4"/><text font-size="4.6">${j+1}</text></g>`).join('')+
    T.map((t,i)=>`<g class="p${i===choisi?' sel':''}" data-t="${i}" tabindex="0" role="button" aria-pressed="${i===choisi}" aria-label="Tas ${L[i]}" transform="translate(${t})"><circle class="halo" r="6"/><path class="tas" d="M-5 3.4Q-2.6 -4.4 0 -4.4T5 3.4Z"/><text y=".6" font-size="4.6">${L[i]}</text></g>`).join('')+
    C.map(c=>`<circle class="croix" cx="${c[0]}" cy="${c[1]}" r="1.8"/>`).join('');
  $('a-total').innerHTML=`Distance totale : <b>${cout(va).toFixed(1).replace('.',',')} m</b>`;
  $('a-niv').innerHTML=NIV.map((N,i)=>`<button data-k="${i}" aria-pressed="${i===k}">${N[0].length} tas${faits.has(i)?' ✓':''}</button>`).join('');
  $('a-aide').disabled=fini;$('a-suite').hidden=!fini;return C.length}
function juger(){choisi=-1;const plein=va.every(j=>j>=0);fini=plein&&cout(va)<cout(best)+1e-6;if(fini)faits.add(k);const c=voir();
  if(fini){dire('Bravo ! On ne peut pas faire moins de chemin.','bien');$('a-suite').textContent=k<NIV.length-1?`Jouer avec ${NIV[k+1][0].length} tas →`:'Pourquoi jamais de croisement ? ↓'}
  else if(!plein)dire('');
  else dire(c?'On peut faire moins : deux trajets se croisent.':'Aucun croisement, mais on peut encore faire moins. Essaie un échange.','presque')}
function relier(i,j){const m=va.indexOf(j);if(m>=0&&m!==i)va[m]=va[i];va[i]=j;juger()}
function toucher(g){if(fini||!g)return;const f=g.dataset.t!==undefined?`[data-t="${g.dataset.t}"]`:`[data-h="${g.dataset.h}"]`;
  if(g.dataset.t!==undefined){choisi=choisi===+g.dataset.t?-1:+g.dataset.t;voir();dire(choisi<0?'':`Tas ${L[choisi]} : touche le trou où l’envoyer.`)}
  else if(choisi<0)dire('Touche d’abord un tas.');else relier(choisi,+g.dataset.h);
  J.querySelector(f)?.focus({preventScroll:true})}
function ouvrir(n){k=n;[T,H]=NIV[k];va=T.map(()=>-1);choisi=-1;fini=false;best=perms(T.length).reduce((a,b)=>cout(b)<cout(a)?b:a);voir();dire('Touche un tas de sable.')}
J.onclick=e=>toucher(e.target.closest('.p'));
J.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toucher(e.target.closest('.p'))}};
$('a-niv').onclick=e=>{const b=e.target.closest('button');if(b){const n=+b.dataset.k;ouvrir(n);$('a-niv').children[n].focus({preventScroll:true})}};
$('a-zero').onclick=()=>ouvrir(k);$('a-suite').onclick=()=>{if(k<NIV.length-1)ouvrir(k+1);else vers('q2')};
$('a-aide').onclick=()=>{const i=va.findIndex((j,i)=>j!==best[i]);relier(i,best[i]);if(!fini)dire(`Un bon trajet : le tas ${L[i]} va dans le trou ${best[i]+1}.`)};
ouvrir(0);
/* ---- les deux démonstrations : une étape après l'autre. Étape : [question, [choix, juste ?, commentaire]…] */
function etapes(p,Q,avant,fin){let i=0;const m=$(p+'-mot');
  const poser=()=>{avant(i);$(p+'-q').innerHTML=`<h3>Étape ${i+1}</h3><p>${Q[i][0]}</p>`;$(p+'-choix').innerHTML=Q[i].slice(1).map((c,n)=>`<button data-n="${n+1}">${c[0]}</button>`).join('')};
  $(p+'-choix').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const c=Q[i][b.dataset.n];
    if(!c[1]){b.classList.add('bad');mot(m,'Non. '+c[2],'faux');return}
    mot(m,'Juste ! '+c[2],'bien');if(++i<Q.length){poser();$(p+'-choix').firstChild.focus({preventScroll:true})}
    else{b.classList.remove('bad');b.classList.add('ok');$(p+'-choix').querySelectorAll('button').forEach(x=>x.disabled=true);avant(i);fin()}};
  poser()}
const PT={A:[14,12],B:[17,54],C:[88,8],D:[84,56]},O=croise(PT.A,PT.D,PT.B,PT.C),S=(p,q,c)=>`<path class="${c}" d="M${p}L${q}"/>`;
const tas=([x,y],n,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="tas" d="M-5 3.4Q-2.6 -4.4 0 -4.4T5 3.4Z"/>${n?`<text x="-8" font-size="6">${n}</text>`:''}</g>`,
 trou=([x,y],n,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse class="trou" rx="4.6" ry="3.4"/>${n?`<text x="8" font-size="6">${n}</text>`:''}</g>`;
etapes('b',[['Va de A à C en passant par O, ou tout droit. Quel chemin est le plus court ?',['AC &lt; AO + OC',1,'La ligne droite est le plus court chemin.'],['AC = AO + OC',0,'Il faudrait que O soit sur le segment [AC].'],['AC &gt; AO + OC',0,'Un détour ne peut pas être plus court que la ligne droite.']],
 ['Même question de B à D.',['BD &gt; BO + OD',0,'Un détour ne peut pas être plus court que la ligne droite.'],['BD &lt; BO + OD',1,'C’est la même raison.'],['BD = BO + OD',0,'Il faudrait que O soit sur le segment [BD].']],
 ['On ajoute les deux inégalités. À droite, on trouve AO + OC + BO + OD. À quoi est-ce égal ?',['AC + BD',0,'O n’est ni sur [AC] ni sur [BD]. Cherche les segments qui passent par O.'],['AB + CD',0,'O n’est ni sur [AB] ni sur [CD]. Cherche les segments qui passent par O.'],['AD + BC',1,'AO + OD = AD et BO + OC = BC.']]],
 i=>{const v=n=>i===n?' vise':'';$('b-fig').innerHTML=S(PT.A,PT.D,'mauvais'+v(2))+S(PT.B,PT.C,'mauvais'+v(2))+S(PT.A,PT.C,'bon'+v(0))+S(PT.B,PT.D,'bon'+v(1))+tas(PT.A,'A')+tas(PT.B,'B')+trou(PT.C,'C')+trou(PT.D,'D')+`<circle cx="${O[0]}" cy="${O[1]}" r="1.3" fill="var(--ink)"/><text x="${O[0]}" y="${O[1]-5.5}" font-size="6">O</text>`},
 ()=>{$('b-fin').hidden=$('b-piege').hidden=false});
$('b-deux').innerHTML=[0,64].map((x,n)=>{const a=[x+8,7],b=[x+44,34],c=[x+44,7],e=[x+8,34];
  return(n?S(a,e,'bon')+S(b,c,'bon'):S(a,c,'mauvais')+S(b,e,'mauvais'))+tas(a,'',.8)+tas(b,'',.8)+trou(c,'',.8)+trou(e,'',.8)+`<text x="${x+26}" y="43" font-size="5.4">${n?'3 + 3 = 6':'4 + 4 = 8'}</text>`}).join('');
/* ---- question 3 : les livres (l'exemple est dans l'introduction de l'article de Gangbo et McCann) */
const X=i=>60+i*105,CL=['#f6c945','#ee8548','#56b56f','#5b93e0'],F=$('c-jeu'),B=$('c-choix');
F.innerHTML='<path d="M12 140H528" stroke="var(--ink)" stroke-width="7" stroke-linecap="round"/>'+[0,1,2,3,4].map(i=>`<rect x="${X(i)-30}" y="32" width="60" height="104" rx="5" fill="none" stroke="var(--bord)" stroke-width="2" stroke-dasharray="6 5"/><text x="${X(i)}" y="156" font-size="18">${i+1}</text>`).join('')+
  CL.map((c,i)=>`<g class="livre"><rect x="-26" y="36" width="52" height="100" rx="5" fill="${c}" stroke="var(--ink)" stroke-width="3"/><path d="M-26 54H26M-26 118H26" stroke="var(--ink)" stroke-width="2"/></g>`).join('');
const livres=[...F.querySelectorAll('.livre')],ranger=P=>livres.forEach((g,i)=>g.style.transform=`translate(${X(P[i])}px,0)`);ranger([0,1,2,3]);
B.onclick=e=>{const b=e.target.closest('button');if(!b)return;for(const x of B.children)x.setAttribute('aria-pressed',x===b);
  livres.forEach(g=>g.style.transition='none');ranger([0,1,2,3]);F.getBoundingClientRect();livres.forEach(g=>g.style.transition='');F.append(livres[0]);requestAnimationFrame(()=>ranger(+b.dataset.m?[4,1,2,3]:[1,2,3,4]))};
const I=[...$('c-form').querySelectorAll('input')];
for(const i of I)i.oninput=()=>{i.classList.remove('bad');mot($('c-mot'),'')};
$('c-form').onsubmit=e=>{e.preventDefault();const m=$('c-mot');let faux=0,vide=0;
  for(const i of I){if(i.disabled)continue;const v=i.value.trim();if(!v){vide++;continue}const ok=/^\d+$/.test(v)&&+v===+i.dataset.v;i.classList.toggle('ok',ok);i.classList.toggle('bad',!ok);i.disabled=ok;if(!ok)faux++}
  if(faux)mot(m,'Regarde les cases rouges. Tu peux utiliser l’indice.','faux');else if(vide)mot(m,'Complète toutes les cases.');
  else{mot(m,'Bravo !','bien');$('c-fin').hidden=false;$('c-aide').disabled=true;e.target.querySelector('.plein').disabled=true}};
$('c-aide').onclick=()=>mot($('c-mot'),'Méthode 1 : quatre livres avancent de 1. Méthode 2 : un seul livre avance de 4. Pour la dernière colonne, mets chaque distance au carré, puis ajoute.');
/* ---- question 4 : sur une droite, avec le carré */
const M=t=>t.replace(/(?<![a-zà-ÿ’<])(?:[abcd]|ac|bd|ad|bc)(?![a-zà-ÿ>’])/g,x=>`<i class="x">${x}</i>`);
$('d-pts').innerHTML=tas([25,40],'')+tas([60,40],'')+trou([115,40],'')+trou([175,40],'')+[[25,'a'],[60,'b'],[115,'c'],[175,'d']].map(([x,n])=>`<text x="${x}" y="52" font-size="9" style="font-family:'Times New Roman',serif;font-style:italic">${n}</text>`).join('');
etapes('d',[['Développe (a − d)².',['a² − d²',0,'Il manque le double produit.'],['a² − 2ad + d²',1,'On fait pareil avec les autres carrés.'],['a² + 2ad + d²',0,'Le double produit a le signe −.']],
 ['On calcule [(a − d)² + (b − c)²] − [(a − c)² + (b − d)²]. Les carrés a², b², c² et d² s’en vont. Que reste-t-il ?',['2ac + 2bd − 2ad − 2bc',1,'Il ne reste que les doubles produits.'],['2ad + 2bc − 2ac − 2bd',0,'Attention aux signes : le premier crochet donne −2ad − 2bc.'],['0',0,'Les doubles produits ne sont pas les mêmes dans les deux crochets.']],
 ['Factorise 2ac + 2bd − 2ad − 2bc.',['2(a + b)(c − d)',0,'Développe pour vérifier : on trouverait +2bc.'],['2(b − a)(c − d)',0,'Développe pour vérifier : tous les signes sont inversés.'],['2(b − a)(d − c)',1,'Développe pour vérifier : 2(bd − bc − ad + ac).']],
 ['On sait que a &lt; b et c &lt; d. Quel est le signe de 2(b − a)(d − c) ?',['Strictement positif',1,'Les deux parenthèses sont positives : échanger coûte plus cher.'],['Strictement négatif',0,'Regarde le signe de chaque parenthèse.'],['On ne peut pas savoir',0,'Si a &lt; b, quel est le signe de b − a ?']]].map(q=>[M(q[0]),...q.slice(1).map(c=>[M(c[0]),c[1],M(c[2])])]),
 ()=>{},()=>{$('d-fin').hidden=false});
}
