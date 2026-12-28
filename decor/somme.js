/* somme-infinie.html (Turquet, décembre 2026) : 1 + 1/2 + 1/4 + 1/8 + … = 2, rangée dans un rectangle puis démontrée.
   Unité des dessins : 100 pour un côté de longueur 1. Le morceau k a pour aire 1/2^k. */
{
const $=i=>document.getElementById(i),mot=(e,t,c='')=>{e.innerHTML=t;e.className='mot '+c};
const doux=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
/* écritures : {a|b} une fraction empilée, (1/2)^{n} une puissance */
const par='<svg viewBox="0 0 10 40" preserveAspectRatio="none" aria-hidden="true"><path d="';
const fr=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`;
function M(t){t=t.replace(/\(1\/2\)\^\{([^}]*)\}/g,(_,e)=>`<span class="pu">${par}M9 1Q-3 20 9 39"/></svg>${fr(1,2)}${par}M1 1Q13 20 1 39"/></svg><sup>${e}</sup></span>`);
  t=t.replace(/\[([^\[\]]*)\]/g,(_,x)=>`<span class="pu">${par}M9 1H2V39H9"/></svg><span class="dans">${x}</span>${par}M1 1H8V39H1"/></svg></span>`);
  for(let a;a!==t;)a=t,t=t.replace(/\{([^{}|]*)\|([^{}|]*)\}/g,(_,x,y)=>fr(x,y));return t}
document.querySelectorAll('.m').forEach(e=>{e.innerHTML=M(e.innerHTML)});
const COUL=['#9dbdf2','#f8dc7a','#8fd0a6','#f2a987','#cdb4ec','#f4b6cc'],coul=k=>COUL[k%6];
const taille=k=>[100/2**Math.ceil(k/2),100/2**Math.floor(k/2)];   /* largeur, hauteur */
const etiq=(k,x,y,w,h)=>{const X=x+w/2,Y=y+h/2;if(!k)return`<text x="${X}" y="${Y}" font-size="30" fill="#1e2a4a">1</text>`;
  const s=Math.min(20,h*.36,w*(k>3?.62:.5)),l=s*(k>3?.55:.4);return`<g fill="#1e2a4a" font-size="${s}"><text x="${X}" y="${Y-s*.6}">1</text><path d="M${X-l} ${Y}h${2*l}" stroke="#1e2a4a" stroke-width="${s/13}"/><text x="${X}" y="${Y+s*.62}">${2**k}</text></g>`};
const bloc=(k,x,y,t=1)=>{const[w,h]=taille(k);return`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${coul(k)}" stroke="#1e2a4a" stroke-width="${k>5?.5:1}"/>`+(t?etiq(k,x,y,w,h):'')};
const cadre='<g fill="#1e2a4a" stroke="#1e2a4a"><rect width="200" height="100" fill="#eef2fb" stroke-width="2"/><path d="M0 -5H200M-5 0V100" stroke-width=".8"/><path d="M0 -7.5v5M200 -7.5v5M-7.5 0h5M-7.5 100h5" stroke-width=".8"/><g stroke="none" font-size="10"><text x="100" y="-11">2</text><text x="-11" y="50">1</text></g></g>';

/* ---- question 1 : les six premiers morceaux, trois aires à trouver */
$('a-fig').innerHTML=[0,1,2,3,4,5].map(k=>{const[w,h]=taille(k),[W,H]=k?taille(k-1):[100,100],y=100-h,Y=100-H;
  const coupe=!k?'':k%2?`M${w} ${Y-(k<2?6:4)}V104`:`M-4 ${y}H${W+4}`;
  return`<figure><svg viewBox="-7 -7 114 114" role="img" aria-label="${k?`Le morceau précédent, coupé en deux ${k%2?'verticalement':'horizontalement'}`:'Le carré de côté 1'}"><rect width="100" height="100" fill="#fff" stroke="#a9bae0" stroke-width="1.5"/>${k?`<rect y="${Y}" width="${W}" height="${H}" fill="#e4e8f2" stroke="#1e2a4a" stroke-width="1"/>`:''}<rect y="${y}" width="${w}" height="${h}" fill="${coul(k)}" stroke="#1e2a4a" stroke-width="1.6"/><path d="${coupe}" stroke="#d3202f" stroke-width="2" stroke-dasharray="5 3"/></svg><figcaption>${k?fr(1,k<3?2**k:`<input type="text" inputmode="numeric" autocomplete="off" data-v="${2**k}" aria-label="dénominateur de l’aire du morceau ${k+1}">`):'1'}</figcaption></figure>`}).join('');
/* une case juste bleuit et se ferme, une fausse rougit, une vide ne dit rien */
const juger=(I,ok)=>{for(const i of I){const v=i.value.trim();i.classList.remove('ok','bad');if(v){const j=ok(i,v);i.classList.add(j?'ok':'bad');i.disabled=j}}
  return I.some(i=>i.classList.contains('bad'))?'faux':I.some(i=>!i.value.trim())?'vide':'bien'};
const lever=(I,m)=>I.forEach(i=>{i.oninput=()=>{i.classList.remove('bad');mot(m,'')}});
{const I=[...$('a-fig').querySelectorAll('input')],m=$('a-mot');lever(I,m);
$('a-form').onsubmit=e=>{e.preventDefault();const r=juger(I,(i,v)=>v===i.dataset.v);
  if(r==='faux')mot(m,'Non. On prend la moitié du morceau d’avant : combien de fois rentre-t-il dans le carré ?','faux');
  else if(r==='vide')mot(m,'Complète toutes les cases.');
  else{e.target.querySelector('button').hidden=true;mot(m,'Bravo ! À chaque coupe, l’aire est divisée par 2.','bien')}}}

/* ---- question 2 : ranger les six morceaux */
const N=6,L=$('b-jeu');
const TAS=[[0,120],[108,120],[166,120],[166,178],[199,178],[199,207]];
let P,main=null,sel=-1;   /* P[k] : la place du morceau k, ou null */
const croise=(k,x,y,j,X,Y)=>{const[w,h]=taille(k),[W,H]=taille(j);return x<X+W&&X<x+w&&y<Y+H&&Y<y+h};
const libre=(k,x,y,Q=P)=>{const[w,h]=taille(k);return x>=0&&y>=0&&x+w<=200&&y+h<=100&&!Q.some((p,j)=>p&&j!==k&&croise(k,x,y,j,...p))};
function places(k,Q=P){const[w,h]=taille(k),R=[];for(let y=0;y<100;y+=h)for(let x=0;x<200;x+=w)if(libre(k,x,y,Q))R.push([x,y]);return R}
function finir(Q){const k=Q.indexOf(null);if(k<0)return Q;for(const p of places(k,Q)){const R=finir(Q.map((q,j)=>j===k?p:q));if(R)return R}return null}
function somme(k){return['1',...Array.from({length:k-1},(_,i)=>fr(1,2**(i+1)))].join(' + ')}
function dessiner(){L.innerHTML=cadre+P.map((p,k)=>{const[x,y]=p||TAS[k],[w,h]=taille(k),g=Math.max(0,(24-w)/2);
    return`<g class="p${k===sel?' vu':''}" data-k="${k}" tabindex="0" role="button" aria-label="Morceau d’aire ${k?'1 sur '+2**k:1}, ${p?'rangé':'à ranger'}">${bloc(k,x,y)}${p?'':`<rect x="${x-g}" y="${y-2}" width="${w+2*g}" height="${h+4}" style="fill:#fff;fill-opacity:0;stroke:none"/>`}</g>`}).join('');
  const T=P.map((p,k)=>p?k:-1).filter(k=>k>=0);$('b-somme').innerHTML=T.length?'Aire rangée : '+T.map(k=>k?fr(1,2**k):'1').join(' + '):'';
  $('b-suite').hidden=T.length<N;$('b-aide').disabled=T.length===N}
const dire=(t,c)=>mot($('b-mot'),t,c);
function apres(){sel=-1;dessiner();if(P.every(Boolean)){dire('Bravo ! Les 6 morceaux sont rangés. Il reste une petite place vide.','bien');suite(P);return}
  dire(finir(P)?'':'Attention : les morceaux qui restent ne rentrent plus tous. Déplace un petit morceau.','presque')}
/* poser au plus près du point demandé (coin en haut à gauche), sinon ne rien changer */
function poser(k,x,y){const[w,h]=taille(k),R=places(k).map(p=>[Math.hypot(p[0]-x,p[1]-y),p]).sort((a,b)=>a[0]-b[0]);
  if(!R.length||R[0][0]>Math.max(w,h,30)*.75){sel=-1;dessiner();dire(R.length?'Cette place est déjà prise.':'Il n’y a plus de place pour ce morceau : déplaces-en un autre.','faux');return}
  P[k]=R[0][1];apres()}
const pt=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(L.getScreenCTM().inverse());return[p.x,p.y]};
const dedans=([x,y])=>x>-10&&x<210&&y>-12&&y<110;
L.onpointerdown=e=>{if(main||e.button)return;const g=e.target.closest('.p'),p=pt(e);
  if(sel>=0&&dedans(p)&&(!g||+g.dataset.k!==sel)){const[w,h]=taille(sel);poser(sel,p[0]-w/2,p[1]-h/2);return}
  if(!g){if(sel>=0){sel=-1;dessiner()}return}
  const k=+g.dataset.k,o=P[k]||TAS[k];main={k,g,o,p,id:e.pointerId,bouge:false};L.setPointerCapture(e.pointerId)};
L.onpointermove=e=>{if(!main||e.pointerId!==main.id)return;const p=pt(e),dx=p[0]-main.p[0],dy=p[1]-main.p[1];
  if(!main.bouge&&Math.hypot(dx,dy)<3)return;if(!main.bouge){main.bouge=true;L.append(main.g);main.g.classList.add('pris')}main.g.setAttribute('transform',`translate(${dx} ${dy})`)};
L.onpointerup=e=>{if(!main||e.pointerId!==main.id)return;const{k,o,p,bouge}=main,q=pt(e);main=null;
  if(!bouge){sel=sel===k?-1:k;dessiner();if(sel>=0)dire('Touche maintenant l’endroit où le poser.');else dire('');return}
  const x=o[0]+q[0]-p[0],y=o[1]+q[1]-p[1],[w,h]=taille(k);
  if(dedans([x+w/2,y+h/2]))poser(k,x,y);else{P[k]=null;apres()}};
L.onpointercancel=()=>{main=null;dessiner()};
L.onkeydown=e=>{const g=e.target.closest('.p');if(!g||e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();const k=+g.dataset.k;
  if(P[k])P[k]=null;else{const R=places(k);if(!R.length){dire('Il n’y a plus de place pour ce morceau : déplaces-en un autre.','faux');return}P[k]=R[0]}
  apres();L.querySelector(`[data-k="${k}"]`).focus({preventScroll:true})};
$('b-aide').onclick=()=>{let S=finir(P),n=0;while(!S){let k=N-1;while(!P[k])k--;P[k]=null;n++;S=finir(P)}
  if(n){sel=-1;dessiner();dire('On ne pouvait plus finir ainsi : j’ai enlevé le plus petit morceau gênant.','presque');return}
  const k=P.indexOf(null);P[k]=S[k];apres();if(P.includes(null))dire(`Le morceau d’aire ${k?fr(1,2**k):1} est bien placé.`)};
$('b-zero').onclick=()=>{P=Array(N).fill(null);apres()};
$('b-suite').onclick=()=>$('q3').scrollIntoView({behavior:doux()});

/* ---- question 3 : la place vide, puis la conjecture */
let R3,trou,trouve=false;const MAX=12;
function suite(Q){$('c-avant').hidden=true;$('c-tout').hidden=false;if(trouve)$('c-plus').hidden=false;R3=Q.map(p=>[...p]);let[w,h]=taille(N-1);trou=null;
  for(let y=0;y<100;y+=h)for(let x=0;x<200;x+=w)if(!Q.some((p,j)=>{const[W,H]=taille(j);return x<p[0]+W&&p[0]<x+w&&y<p[1]+H&&p[1]<y+h}))trou=[x,y,w,h];
  plan()}
const dec=k=>String(2-1/2**(k-1)).replace('.',',').replace(/,(\d+)/,(_,d)=>','+d.replace(/(\d{3})(?=\d)/g,'$1 '));
function plan(){const[x,y,w,h]=trou;$('c-plan').innerHTML=cadre+R3.map((p,k)=>bloc(k,...p,k<6)).join('')+`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#d3202f"/>`;
  $('c-tab').innerHTML=R3.map((_,i)=>i+1).filter(k=>k<=N||trouve).slice(-8).map(k=>`<tr><td>${k}</td><td>${dec(k)}</td><td>${k===1?'1':k===N&&!trouve?'?':fr(1,2**(k-1))}</td></tr>`).join('')}
{const I=[$('c-trou').querySelector('input')],m=$('c-mot');lever(I,m);
$('c-trou').onsubmit=e=>{e.preventDefault();const r=juger(I,(i,v)=>v==='32');
  if(r==='faux')mot(m,'Non. Compare la place vide avec le dernier morceau rangé.','faux');else if(r==='vide')mot(m,'Complète la case.');
  else{trouve=true;plan();e.target.querySelector('button').hidden=true;mot(m,'Juste ! La place vide a la même aire que le dernier morceau. Le morceau suivant en remplira la moitié.','bien');$('c-plus').hidden=false}}}
$('c-plus').onclick=()=>{const k=R3.length,[x,y,w,h]=trou,[a,b]=taille(k);R3.push([x,y]);trou=a<w?[x+a,y,a,h]:[x,y+b,w,b];plan();
  mot($('c-mot'),'La place vide est encore divisée par 2, mais elle n’est jamais nulle.','bien');if(k>=8)$('c-conj').hidden=false;if(R3.length>=MAX){$('c-plus').hidden=true;mot($('c-mot'),'Les morceaux deviennent trop petits pour être dessinés, mais on peut continuer sans fin.','bien')}};
{const I=[$('c-form').querySelector('input')],m=$('c-verd');lever(I,m);
$('c-form').onsubmit=e=>{e.preventDefault();const t=I[0].value.trim().replace(',','.').replace(/\s/g,'');if(!t){mot(m,'Écris un nombre dans la case.');return}
  if(!/^\d+(\.\d+)?$/.test(t)){mot(m,'Écris un nombre, sans lettre.','faux');return}
  const v=+t;if(juger(I,()=>v===2)==='bien'){e.target.querySelector('button').hidden=true;mot(m,'C’est une belle conjecture : la somme semble se rapprocher de 2, l’aire du rectangle. Il reste à le démontrer.','bien');return}
  if(v>2)mot(m,'Non. Tous les morceaux tiennent dans le rectangle. Quelle est son aire ?','faux');
  else{let k=1;while(k<50&&2-1/2**(k-1)<=v)k++;mot(m,k<50?`Non. Avec ${k} morceau${k>1?'x':''}, la somme dépasse déjà ce nombre.`:'Non. Regarde bien la place vide : que devient-elle ?','faux')}}}
P=Array(N).fill(null);apres();

/* ---- question 4 : la démonstration, étape par étape */
const ET=[
 {h:'a) Reconnais la somme',q:'S<sub>n</sub> est une somme de puissances de q. Combien vaut q ?',
  c:[['2',0,'Non. Les termes deviennent de plus en plus petits.'],['{1|2}',1,'Juste ! On multiplie par {1|2} à chaque fois : {1|4} = (1/2)^{2}, {1|8} = (1/2)^{3}…'],['n',0,'Non. n est le dernier exposant, pas le nombre qu’on multiplie.']]},
 {h:'b) Applique la formule',q:'On remplace q par {1|2}. Que vaut S<sub>n</sub> ?',
  c:[['{1 − (1/2)^{n}|1 − {1|2}}',0,'Non. Regarde l’exposant en haut de la formule.'],['{1 − (1/2)^{n+1}|1 − {1|2}}',1,'Juste ! C’est la formule avec q = {1|2}.'],['{1 − (1/2)^{n+1}|1 + {1|2}}',0,'Non. Regarde le signe en bas de la formule.']]},
 {h:'c) Simplifie le bas',q:'1 − {1|2} = {1|2}. Diviser par {1|2}, c’est…',
  c:[['diviser par 2',0,'Non. Combien de fois une moitié rentre-t-elle dans 1 ?'],['multiplier par 2',1,'Juste ! Donc S<sub>n</sub> = 2 × [1 − (1/2)^{n+1}].']]},
 {h:'d) Développe',q:'2 × [1 − (1/2)^{n+1}] = ?',
  c:[['2 − (1/2)^{n+1}',0,'Non. Le 2 multiplie aussi la puissance.'],['2 − (1/2)^{n}',1,'Juste ! 2 × (1/2)^{n+1} = 2 × {1|2} × (1/2)^{n} = (1/2)^{n}'],['2 − 1<sup>n+1</sup>',0,'Non. 2 × (1/2)^{n+1} : le 2 se simplifie avec un seul des facteurs {1|2}.']]},
 {h:'e) Fais grandir n',q:'S<sub>n</sub> = 2 − (1/2)^{n}. Quand n devient très grand, de quoi se rapproche (1/2)^{n} ?',
  c:[['0',1,'Juste ! {1|2}, {1|4}, {1|8}… : on divise toujours par 2. Donc S<sub>n</sub> se rapproche de 2. La conjecture est démontrée !'],['{1|2}',0,'Non. Calcule {1|2}, puis {1|4}, puis {1|8}…'],['2',0,'Non. C’est S<sub>n</sub> qui se rapproche de 2. Et la puissance ?']]}];
function etape(i){if(i===ET.length){$('demo').hidden=false;return}
  const E=ET[i],d=document.createElement('div');d.className='etape';$('etapes').append(d);
  d.innerHTML=`<h3>${E.h}</h3><p>${M(E.q)}</p><div class="bar choix">${E.c.map((c,k)=>`<button data-k="${k}">${M(c[0])}</button>`).join('')}</div><p class="mot" role="status"></p>`;
  d.querySelector('.choix').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const c=E.c[b.dataset.k],m=d.querySelector('.mot');
    if(!c[1]){b.classList.add('bad');mot(m,M(c[2]),'faux');return}
    d.querySelectorAll('button').forEach(k=>{k.disabled=true;k.classList.remove('bad')});b.classList.add('ok');mot(m,M(c[2]),'bien');etape(i+1)}}
etape(0);
}
