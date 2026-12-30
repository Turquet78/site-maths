/* carre-magique.html (Turquet, décembre 2026) : le carré de 3 sur 3, ses huit formes, le 5 au centre, la méthode des côtés
   impairs, puis le centre et la somme comme les donnait Muhammad al-Fullani. */
{
const $=i=>document.getElementById(i),mot=(e,t,c='')=>{e.innerHTML=t;e.className='mot '+c};
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---- question 1. Un carré est une liste de 9 nombres, 0 pour une case vide. */
const L3=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const tourne=A=>A.map((_,i)=>A[(2-i%3)*3+Math.floor(i/3)]),miroir=A=>A.map((_,i)=>A[Math.floor(i/3)*3+2-i%3]);
const HUIT=[];{let A=[4,9,2,3,5,7,8,1,6];for(let m=0;m<2;m++){for(let r=0;r<4;r++){HUIT.push(A);A=tourne(A)}A=miroir(A)}}
let g=3,A,fixe,main=0,vise=-1,gagne=false,vus;const J=$('m-trois'),dire=(t,c)=>mot($('a-mot'),t,c);
const som=l=>l.every(i=>A[i])?l.reduce((s,i)=>s+A[i],0):0;
function voir(){const S=L3.map(som),plein=S.every(Boolean),juste=s=>plein?S.every(x=>x===S[0]):s&&S.filter(x=>x===s).length>1;
  const c=i=>`<span class="som${juste(S[i])?' ok':''}" aria-label="Somme : ${S[i]||'incomplète'}">${S[i]||'·'}</span>`,b=i=>`<button data-i="${i}" class="${fixe.includes(i)?'donne':i===vise?'sel':''}"${gagne||fixe.includes(i)?' disabled':''} aria-label="Case ${i+1} : ${A[i]||'vide'}">${A[i]||''}</button>`;
  /* rangée du haut : la diagonale qui monte ; colonne de droite : les lignes ; rangée du bas : les colonnes et l'autre diagonale */
  J.innerHTML='<i></i><i></i><i></i>'+c(7)+[0,1,2].map(r=>[0,1,2].map(k=>b(r*3+k)).join('')+c(r)).join('')+c(3)+c(4)+c(5)+c(6);J.classList.toggle('gagne',gagne);
  $('a-jet').innerHTML=[1,2,3,4,5,6,7,8,9].filter(n=>!A.includes(n)).map(n=>`<button data-v="${n}" aria-pressed="${n===main}">${n}</button>`).join('');
  $('a-aide').disabled=gagne;$('a-niv').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.g===g));return plein}
function juger(){const S=L3.map(som);if(S.every(Boolean)&&S.every(s=>s===S[0])){gagne=true;vise=-1;voir();dire('Bravo ! Le carré est magique : toutes les sommes valent 15.','bien');vus=[];$('a-huit').hidden=false;note()}
  else if(voir())dire('Toutes les sommes ne sont pas égales. Touche deux cases pour échanger leurs nombres.','presque')}
function ouvrir(k){g=k;A=Array(9).fill(0);fixe=k===3?[1,3,4]:k===1?[4]:[];for(const i of fixe)A[i]=HUIT[0][i];main=0;vise=-1;gagne=false;$('a-huit').hidden=true;voir();dire('Choisis un nombre.')}
$('a-jet').onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=+b.dataset.v;
  if(vise>=0){A[vise]=v;vise=-1;main=0;dire('');juger();return}
  main=main===v?0:v;voir();dire(main?`Où placer le ${main} ?`:'');$('a-jet').querySelector(`[data-v="${v}"]`)?.focus({preventScroll:true})};
J.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const i=+b.dataset.i;dire('');
  if(main){A[i]=main;main=0;juger()}else if(vise<0){vise=i;voir();dire(A[i]?`Touche une autre case pour échanger avec le ${A[i]}, ou la même pour l’enlever.`:'Choisis un nombre pour cette case.')}
  else if(vise===i){A[i]=0;vise=-1;voir()}else{[A[i],A[vise]]=[A[vise],A[i]];vise=-1;juger()}
  J.querySelector(`[data-i="${i}"]`)?.focus({preventScroll:true})};
$('a-niv').onclick=e=>{const b=e.target.closest('button');if(b)ouvrir(+b.dataset.g)};$('a-zero').onclick=()=>ouvrir(g);
/* l'indice vise la solution la plus proche de ce que l'élève a déjà posé */
$('a-aide').onclick=()=>{const p=B=>B.reduce((s,v,i)=>s+(v===A[i]),0),B=HUIT.filter(B=>fixe.every(i=>B[i]===A[i])).reduce((x,y)=>p(y)>p(x)?y:x),i=[4,0,2,6,8,1,3,5,7].find(i=>A[i]!==B[i]),j=A.indexOf(B[i]);
  if(j>=0)A[j]=A[i];A[i]=B[i];main=0;vise=-1;juger();if(!gagne)dire(`Voici un nombre bien placé : le ${B[i]}.`)};
const mini=(A,cl)=>`<svg class="${cl}" viewBox="0 0 50 50" role="img" aria-label="${A.join(' ')}">${A.map((v,i)=>`<rect class="${v===5?'c':''}" x="${1+i%3*16}" y="${1+Math.floor(i/3)*16}" width="16" height="16"/><text x="${9+i%3*16}" y="${9+Math.floor(i/3)*16}">${v}</text>`).join('')}</svg>`;
function note(){const c=A.join();if(!vus.some(v=>v.join()===c))vus.push([...A]);$('a-vus').innerHTML=vus.map(v=>mini(v,v.join()===c?'ici':'')).join('');
  const n=vus.length;$('a-nb').textContent=n>1?`${n} carrés différents`:'1 carré';mot($('a-hmot'),n===8?'Tu as les 8 ! Il n’en existe aucun autre avec les nombres de 1 à 9.':n>=4?'Continue : utilise les deux boutons.':'',n===8?'bien':'')}
$('a-tour').onclick=()=>{A=tourne(A);voir();note()};$('a-miroir').onclick=()=>{A=miroir(A);voir();note()};
ouvrir(3);
/* ---- question 2 */
const Q=[['Quelle est la somme de tous les nombres, 1 + 2 + 3 + … + 9 ?',['36',0,'C’est 1 + 2 + … + 8 : il manque le 9.'],['45',1,'On peut grouper : 1 + 9, 2 + 8, 3 + 7, 4 + 6, et il reste 5.'],['90',0,'C’est le double : chaque groupe de 10 sert une seule fois.']],
 ['Les 3 lignes contiennent tous les nombres et ont la même somme. Combien vaut cette somme ?',['9',0,'Partage 45 entre les 3 lignes.'],['45',0,'45 est le total des 3 lignes ensemble.'],['15',1,'45 ÷ 3 = 15.']],
 ['Regarde les 4 alignements qui passent par le centre. Chacun a pour somme 15. Quel est leur total ?',['60',1,'4 × 15 = 60.'],['45',0,'Il y a 4 alignements : la ligne et la colonne du milieu, et les 2 diagonales.'],['120',0,'Seulement 4 alignements passent par le centre, pas 8.']],
 ['Dans ce total, combien de fois le nombre du centre est-il compté ?',['1 fois',0,'Il est dans chacun des 4 alignements.'],['4 fois',1,'Et chacune des 8 autres cases est comptée 1 fois.'],['3 fois',0,'Compte les alignements qui passent par le centre.']],
 ['Le total est donc 45 + 3 × centre = 60. Quel est le nombre du centre ?',['15',0,'15 est égal à 3 × centre.'],['3',0,'Si le centre valait 3, le total serait 45 + 9 = 54.'],['5',1,'3 × centre = 15, donc le centre vaut 5.']]];
let i=0;const m=$('b-mot'),C=$('b-choix');
const dessin=()=>{const c=k=>[2+k%3*32,2+Math.floor(k/3)*32],T=['#f8dc7a','#9dbdf2','#f2a987'];let s='';
  for(let k=0;k<9;k++){const[x,y]=c(k);s+=`<rect x="${x}" y="${y}" width="32" height="32" fill="${i===0?'#fff':i===1?T[Math.floor(k/3)]:k===4?'#ffe9a8':'#fff'}" stroke="#1e2a4a" stroke-width="1.2"/>`}
  if(i>1)s+='<path d="M8 50H92M50 8V92M9 9L91 91M91 9L9 91" stroke="var(--b)" stroke-width="2.2" stroke-linecap="round" opacity=".75"/>';
  if(i>4)s+='<circle cx="50" cy="50" r="12" fill="#ffe9a8" stroke="#1e2a4a" stroke-width="1.2"/><text x="50" y="50" style="font-size:18px">5</text>';
  $('b-fig').innerHTML=s};
const poser=()=>{dessin();$('b-q').innerHTML=`<h3>Étape ${i+1}</h3><p>${Q[i][0]}</p>`;C.innerHTML=Q[i].slice(1).map((c,j)=>`<button data-j="${j+1}">${c[0]}</button>`).join('')};
C.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const c=Q[i][b.dataset.j];
  if(!c[1]){b.classList.add('bad');mot(m,'Non. '+c[2],'faux');return}
  mot(m,'Juste ! '+c[2],'bien');if(++i<Q.length){poser();C.firstChild.focus({preventScroll:true})}
  else{b.classList.add('ok');C.querySelectorAll('button').forEach(x=>x.disabled=true);dessin();$('b-fin').hidden=false}};
poser();
/* ---- question 3 : G[case] ; le nombre suivant monte en diagonale, ou descend si la case est prise */
let n=5,G,k,der,film=0;const F=$('m-grand'),dit=(t,c)=>mot($('c-mot'),t,c);
function suivante(){if(!der)return[0,(n-1)/2,'d'];const[r,c]=der,a=(r+n-1)%n,b=(c+1)%n;return G[a*n+b]?[(r+1)%n,c,'pris']:[a,b,r===0||c===n-1?'sort':'']}
function ligne(){const fini=k>n*n,mil=(n*n-1)/2;F.style.setProperty('--n',n);F.classList.toggle('fini',fini);
  F.innerHTML=G.map((v,i)=>`<button data-i="${i}" class="${der&&i===der[0]*n+der[1]?'der':''}${i===mil?' centre':''}"${v||fini?' disabled':''} aria-label="Ligne ${Math.floor(i/n)+1}, colonne ${i%n+1} : ${v||'vide'}">${v||''}</button>`).join('');
  $('c-suiv').innerHTML=fini?`Centre : <b>${G[mil]}</b>. Somme : <b>${n*(n*n+1)/2}</b>.`:`Place le <b>${k}</b>.`;
  $('c-aide').disabled=$('c-film').disabled=fini;$('c-n').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===n));
  if(fini)dit('Bravo ! Le carré est magique : toutes les lignes, les colonnes et les deux diagonales ont la même somme.','bien')}
function mettre(){const[r,c]=suivante();G[r*n+c]=k++;der=[r,c];ligne()}
const stop=()=>{clearInterval(film);film=0;$('c-film').textContent='▶ Finir'};
function neuf(t){stop();n=t;G=Array(n*n).fill(0);k=1;der=null;ligne();dit('Touche la case où va le 1.')}
F.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled||film)return;const[r,c,p]=suivante();
  if(+b.dataset.i===r*n+c){dit('');mettre()}
  else dit(p==='d'?'Le 1 va au milieu de la ligne du haut.':p==='pris'?`La case en diagonale est déjà prise : descends d’une case sous le ${k-1}.`:p==='sort'?'En diagonale, tu sors du carré : rentre par le bord opposé.':`Depuis le ${k-1}, monte d’une case en diagonale vers la droite.`,'faux')};
$('c-aide').onclick=()=>{if(film)return;const[r,c]=suivante();F.children[r*n+c].classList.add('but');dit(`Le ${k} va dans la case bleue.`)};
$('c-film').onclick=()=>{if(film){stop();return}dit('');if(calme){while(k<=n*n)mettre();return}$('c-film').textContent='❚❚ Pause';film=setInterval(()=>{mettre();if(k>n*n)stop()},Math.max(40,3600/(n*n)))};
$('c-zero').onclick=()=>neuf(n);$('c-n').onclick=e=>{const b=e.target.closest('button');if(b)neuf(+b.dataset.n)};
neuf(5);
/* ---- question 4 */
const D=$('d-form'),I=[...D.querySelectorAll('input')],dm=$('d-mot');for(const x of I)x.oninput=()=>{x.classList.remove('bad');mot(dm,'')};
D.onsubmit=e=>{e.preventDefault();let faux=0,vide=0;for(const x of I){if(x.disabled)continue;const v=x.value.trim();if(!v){vide++;continue}const ok=/^\d+$/.test(v)&&+v===+x.dataset.v;x.classList.toggle('ok',ok);x.classList.toggle('bad',!ok);x.disabled=ok;if(!ok)faux++}
  if(faux)mot(dm,'Regarde les cases rouges. Tu peux utiliser l’indice.','faux');else if(vide)mot(dm,'Il reste des cases à compléter.');else{mot(dm,'Bravo ! Tu sais prévoir le centre et la somme.','bien');$('d-fin').hidden=false;$('d-aide').disabled=true;D.querySelector('.plein').disabled=true}};
$('d-aide').onclick=()=>mot(dm,'Pour 3 sur 3 : le milieu de la liste de 1 à 9 est (9 + 1) ÷ 2 = 5, et la somme est 3 × 5 = 15. Fais pareil avec 25 cases.');
}
