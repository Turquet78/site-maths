/* dominos.html (Turquet, décembre 2026) : recouvrir un rectangle 2 × n, découvrir U(n+2) = U(n+1) + U(n), la démontrer */
{
const $=i=>document.getElementById(i),u=k=>`<span class="u"><i>U</i><sub>${k}</sub></span>`,MAX=5,CLE='dominos-trouves',V=[0,1,2,3,5,8,13];
const pl=(k,m)=>k+' '+m+(k>1?'s':''),mot=(e,t,c='')=>{e.innerHTML=t;e.className='mot '+c};
/* un recouvrement complet s'écrit par ses colonnes : « v » un domino debout, « h » deux couchés */
const tous=n=>n<0?[]:n===0?['']:[...tous(n-1).map(s=>s+'v'),...tous(n-2).map(s=>s+'h')];
const C=60,dom=(x,y,w,h)=>`<rect class="dom ${w>h?'h':'v'}" x="${x+3}" y="${y+3}" width="${w-6}" height="${h-6}" rx="11"/>`;
const mini=(s,k='')=>{let x=0,r='';for(const c of s){if(c==='v'){r+=dom(x,0,C,2*C);x+=C}else{r+=dom(x,0,2*C,C)+dom(x,C,2*C,C);x+=2*C}}return`<svg viewBox="0 0 ${x} 120" class="${k}" role="img" aria-label="${[...s].map(c=>c==='v'?'un domino debout':'deux dominos couchés').join(', ')}">${r}</svg>`};
/* ---- question 1 */
let sus={};try{sus=JSON.parse(localStorage.getItem(CLE))||{}}catch(e){}
let n=1,D=[],pris=-1,vus=[],bloque=false;const J=$('o-jeu'),dire=(t,c)=>mot($('o-mot'),t,c);
const occupe=c=>D.findIndex(d=>d.includes(c));   /* case c = colonne × 2 + ligne ; D : paires de cases */
const voisines=(a,b)=>(a>>1)===(b>>1)?a!==b:(a&1)===(b&1)&&Math.abs((a>>1)-(b>>1))===1;
function possible(L){const c=L.indexOf(0);if(c<0)return true;for(const d of[c%2?-1:c+1,c+2])if(d>0&&d<2*n&&!L[d]){const M=[...L];M[c]=M[d]=1;if(possible(M))return true}return false}
function dessiner(){const x0=165-n*C/2,y0=12;J.innerHTML=`<g transform="translate(${x0} ${y0})">`+Array.from({length:2*n},(_,c)=>`<rect class="case${c===pris?' pris':''}" data-c="${c}" tabindex="0" role="button" aria-label="Colonne ${(c>>1)+1}, ligne ${(c&1)+1}${occupe(c)>=0?', recouverte':''}" x="${(c>>1)*C}" y="${(c&1)*C}" width="${C}" height="${C}"/>`).join('')+
  D.map(([a,b])=>{const m=Math.min(a,b),v=(a>>1)===(b>>1);return dom((m>>1)*C,(m&1)*C,v?C:2*C,v?2*C:C)}).join('')+'</g>'}
function bilan(ici){$('o-vus').innerHTML=vus.map(s=>mini(s,s===ici?'ici':'')).join('');$('o-nb').textContent=pl(vus.length,'trouvée');
  $('o-vals').innerHTML=Array.from({length:MAX},(_,i)=>`<li>${u(i+1)} = <b>${sus[i+1]?V[i+1]:'?'}</b></li>`).join('');
  $('o-n').innerHTML=Array.from({length:MAX},(_,i)=>`<button data-n="${i+1}" aria-pressed="${i+1===n}" aria-label="${pl(i+1,'colonne')}">${i+1}</button>`).join('')}
function ouvrir(k){clearTimeout(ouvrir.t);n=k;D=[];pris=-1;vus=[];bloque=false;$('o-suite').hidden=true;dessiner();bilan();dire('Touche deux cases voisines pour poser un domino. Touche un domino pour l’enlever.')}
function plein(){const s=[];for(let c=0;c<n;){const v=D[occupe(2*c)].includes(2*c+1);s.push(v?'v':'h');c+=v?1:2}const t=s.join('');bloque=true;const T=V[n];
  if(vus.includes(t)){bilan(t);dire('Tu as déjà trouvé celle-ci : elle est entourée en bleu. Cherches-en une autre.','presque')}
  else{vus.push(t);const fini=vus.length===T;if(fini){sus[n]=1;try{localStorage.setItem(CLE,JSON.stringify(sus))}catch(e){}}bilan(t);
    if(fini){dire(T>1?`Bravo ! Tu as trouvé les ${T} façons, il n’y en a pas d’autre.`:'Bravo ! Il n’y a qu’une seule façon.','bien');const b=$('o-suite');b.hidden=false;b.textContent=n<MAX?`Jouer avec ${n+1} colonnes →`:'Le prolongement ↓';return}
    dire('Bravo, une nouvelle façon ! Il en manque encore.','bien')}
  ouvrir.t=setTimeout(()=>{D=[];pris=-1;bloque=false;dessiner()},1100)}
function toucher(c,glisse){if(bloque)return;const o=occupe(c);
  if(o>=0){if(glisse)return;D.splice(o,1);pris=-1;dessiner();dire('');return}
  if(pris<0){pris=c;dessiner();return}
  if(pris===c){if(!glisse){pris=-1;dessiner()}return}
  if(!voisines(pris,c)){if(!glisse){pris=c;dessiner()}return}
  D.push([pris,c]);pris=-1;dessiner();
  if(D.length===n){plein();return}
  const L=Array(2*n).fill(0);D.flat().forEach(k=>L[k]=1);if(possible(L))dire('');else dire('On ne peut plus finir : il restera un trou. Enlève un domino.','presque')}
const sous=e=>{const t=document.elementFromPoint(e.clientX,e.clientY)?.closest('#o-jeu .case');return t?+t.dataset.c:-1};
let tire=null;
J.onpointerdown=e=>{const c=sous(e);if(c<0||tire)return;tire={id:e.pointerId,c,fait:false,pose:occupe(c)>=0};if(!tire.pose&&pris<0){toucher(c);tire.fait=true}};
J.onpointermove=e=>{if(!tire||e.pointerId!==tire.id||tire.pose)return;const c=sous(e);if(c>=0&&c!==tire.c&&pris===tire.c&&voisines(c,tire.c)&&occupe(c)<0){tire.fait=true;tire.pose=true;toucher(c,true)}};
J.onpointerup=e=>{if(!tire||e.pointerId!==tire.id)return;const t=tire;tire=null;if(!t.fait&&sous(e)===t.c)toucher(t.c)};
J.onpointercancel=()=>{tire=null};
J.onkeydown=e=>{const c=e.target.dataset.c;if(c===undefined)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();toucher(+c)}else{const d={ArrowRight:2,ArrowLeft:-2,ArrowDown:c%2?0:1,ArrowUp:c%2?-1:0}[e.key];if(d===undefined)return;e.preventDefault();J.querySelector(`[data-c="${+c+d}"]`)?.focus();return}
  J.querySelector(`[data-c="${c}"]`).focus()};
$('o-n').onclick=e=>{const k=+e.target.dataset.n;if(k){ouvrir(k);$('o-n').children[k-1].focus({preventScroll:true})}};
$('o-zero').onclick=()=>ouvrir(n);$('o-vide').onclick=()=>{if(bloque&&vus.length<V[n])return;D=[];pris=-1;bloque=false;dessiner();if(vus.length<V[n])dire('')};
$('o-suite').onclick=()=>{if(n<MAX)ouvrir(n+1);else $('q2').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
ouvrir(1);
/* ---- question 2 : trois formules, toutes justes au début ; la première ne tombe qu'à la sixième valeur */
const F=[[`${u('n+1')} + n`,k=>[`${V[k+1]} + ${k}`,V[k+1]+k]],[`2 × ${u('n+1')} − 1`,k=>[`2 × ${V[k+1]} − 1`,2*V[k+1]-1]],[`${u('n+1')} + ${u('n')}`,k=>[`${V[k+1]} + ${V[k]}`,V[k+1]+V[k]]]];
$('f-choix').innerHTML=F.map((f,i)=>`<button data-k="${i}">${u('n+2')} = ${f[0]}</button>`).join('');
$('f-choix').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const i=+b.dataset.k;let ok=true,t='',k=1;
  for(;k<5&&ok;k++){const[c,r]=F[i][1](k);ok=r===V[k+2];t+=`<li class="${ok?'bien':'faux'}">Pour n = ${k} : ${c} = ${r}${ok?` et ${u(k+2)} = ${r}. Juste.`:`, mais ${u(k+2)} = ${V[k+2]}.`}</li>`}
  $('r-tests').innerHTML=t;if(k===5&&$('six').hidden){$('six').hidden=false;$('six-g').innerHTML=tous(6).map(s=>mini(s)).join('')}
  if(!ok){b.classList.add('bad');mot($('r-mot'),i?'Cette formule est fausse : elle ne marche pas à chaque fois.':'Quel piège ! Cette formule marche pour les 5 premiers nombres, mais elle est fausse au 6<sup>e</sup>.','faux');return}
  $('f-choix').querySelectorAll('button').forEach(x=>{x.disabled=true;x.classList.remove('bad')});b.classList.add('ok');mot($('r-mot'),'Cette formule marche pour les 6 premiers nombres. Mais quelques essais ne prouvent rien : il faut la démontrer.','bien')};
/* ---- question 3 : le schéma. À gauche un rectangle gris de w colonnes, à droite les derniers dominos */
const schema=(m,nom)=>{const w=m===''?460:m==='v'?390:320;let r=`<rect x="0" y="0" width="${w}" height="140" rx="8" fill="#e3e8f3" stroke="var(--ink)" stroke-width="3" stroke-dasharray="9 7"/>`;
  if(m==='v')r+='<rect class="dom v" x="396" y="3" width="64" height="134" rx="13"/>';
  if(m==='h'||m==='h1')r+='<rect class="dom h" x="326" y="3" width="134" height="64" rx="13"/>'+(m==='h'?'<rect class="dom h" x="326" y="73" width="134" height="64" rx="13"/>':'<text x="358" y="106" text-anchor="middle" dominant-baseline="central" font-size="38" font-family="Patrick Hand,cursive" fill="var(--ink)">?</text><text x="428" y="106" text-anchor="middle" dominant-baseline="central" font-size="38" font-family="Patrick Hand,cursive" fill="var(--ink)">?</text>');
  return r+`<text x="${w/2}" y="70" text-anchor="middle" dominant-baseline="central" font-size="32" font-family="Patrick Hand,cursive" fill="var(--ink)">${nom}</text>`};
const ET=[
 {h:'a) La case en haut à droite',q:'Comment peut-elle être recouverte ?',a:['','n+2 colonnes'],z:['','n+2 colonnes'],
  c:[['Par un domino debout seulement',0,'Non. Le domino peut aussi être couché.'],['Par un domino couché seulement',0,'Non. Le domino peut aussi être debout.'],['Debout ou couché',1,'Juste ! Il y a deux cas, et rien d’autre.']]},
 {h:'b) Premier cas : le domino est debout',q:'De combien de façons peut-on recouvrir le reste ?',a:['v','?'],z:['v','n+1 colonnes'],
  c:[[u('n+2'),0,'Non. La dernière colonne est déjà recouverte.'],[u('n+1'),1,`Juste ! Il reste n+1 colonnes : ${u('n+1')} façons.`],[u('n'),0,'Non. Un domino debout ne prend qu’une colonne.']]},
 {h:'c) Deuxième cas : le domino est couché',q:'Que faut-il poser juste en dessous ?',a:['h1',''],z:['h','?'],
  c:[['Un domino debout',0,'Non. La case du dessus est déjà recouverte : il n’a pas la place.'],['Un domino couché',1,'Juste ! C’est la seule possibilité.'],['On a le choix',0,'Non. Essaie avec un domino debout : a-t-il la place ?']]},
 {h:'d) La fin du deuxième cas',q:'De combien de façons peut-on recouvrir le reste ?',a:['h','?'],z:['h','n colonnes'],
  c:[[u('n'),1,`Juste ! Les dominos couchés prennent 2 colonnes, il en reste n : ${u('n')} façons.`],[u('n+1'),0,'Non. Les dominos couchés prennent 2 colonnes.'],['2',0,'Non. On cherche toutes les façons de recouvrir le rectangle gris.']]},
 {h:'e) Compte toutes les façons',q:`Le premier cas donne ${u('n+1')} façons, le deuxième ${u('n')}. Combien en tout ?`,
  c:[[`${u('n+1')} × ${u('n')}`,0,'Non. Un recouvrement est dans un seul des deux cas : on ne multiplie pas.'],[`${u('n+1')} + ${u('n')}`,1,`Bravo ! ${u('n+2')} = ${u('n+1')} + ${u('n')} : la formule est démontrée.`],[`2 × ${u('n+1')}`,0,'Non. Les deux cas n’ont pas le même nombre de façons.']]}];
function etape(i){if(i===ET.length){$('demo').hidden=false;return}
  const E=ET[i],d=document.createElement('div');d.className='etape';$('etapes').append(d);
  d.innerHTML=`<h3>${E.h}</h3><p>${E.q}</p>${E.a?`<svg viewBox="-3 -3 469 146" role="img" aria-label="${E.h.slice(3)}">${schema(...E.a)}</svg>`:''}<div class="bar choix">${E.c.map((c,k)=>`<button data-k="${k}">${c[0]}</button>`).join('')}</div><p class="mot" role="status"></p>`;
  d.querySelector('.choix').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const c=E.c[b.dataset.k],m=d.querySelector('.mot');
    if(!c[1]){b.classList.add('bad');mot(m,c[2],'faux');return}
    d.querySelectorAll('button').forEach(k=>{k.disabled=true;k.classList.remove('bad')});b.classList.add('ok');if(E.z)d.querySelector('svg').innerHTML=schema(...E.z);mot(m,c[2],'bien');etape(i+1)}}
etape(0);
}
