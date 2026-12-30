/* pompons.html (Turquet, décembre 2026) : les pompons de soie d'Ibn Mun'im, le triangle, puis la règle d'Ibn al-Banna */
{
const $=i=>document.getElementById(i),mot=(e,t,c='')=>{e.innerHTML=t;e.className='mot '+c};
const vers=i=>$(i).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
const NOM=['rouge','jaune','vert','bleu','violet','orange','rose'],pl=(n,m)=>n+' '+m+(n>1?'s':'');
/* {n|p} : « p parmi n » ; {n} : une lettre en italique. La même écriture que dans la page. */
const it=s=>s.replace(/ /g,'\u00a0').replace(/[np]/g,m=>`<i class="x">${m}</i>`),V=t=>t.replace(/\{([^{}|]+)\|([^{}|]+)\}/g,(_,a,b)=>`<span class="bin" role="img" aria-label="${b} parmi ${a}"><span>${it(a)}</span><span>${it(b)}</span></span>`).replace(/\{([^{}|]+)\}/g,(_,a)=>it(a));
/* un pompon : 12 fils, de la même couleur côte à côte */
const pompon=(c,cl='',num)=>{let f='';for(let i=0;i<12;i++){const x=(i-5.5)*3.1;f+=`<path d="M${40+x*.35} 33Q${40+x} 44 ${40+x*1.15} 72" stroke="var(--c${c[Math.floor(i*c.length/12)]})"/>`}
  return`<svg class="${cl}" viewBox="0 0 80 80" role="img" aria-label="Pompon ${num?c.map(k=>k+1).join(', '):c.map(k=>NOM[k]).join(', ')}"><path d="M40 6V24" stroke="var(--ink)" stroke-width="2"/><g fill="none" stroke-width="3.6" stroke-linecap="round">${f}</g><ellipse cx="40" cy="27" rx="9" ry="7" fill="#fff" stroke="var(--ink)" stroke-width="2"/><path d="M32 33H48" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/></svg>`};
const choix=(n,p,d=0)=>p?Array.from({length:n-d},(_,i)=>d+i).flatMap(i=>choix(n,p-1,i+1).map(r=>[i,...r])):[[]];
/* ---- question 1 */
const NIV=[[4,2],[5,2],[5,3]],BIEN=['Bravo ! Avec 4 couleurs, il y a 6 pompons de 2 couleurs.','Bravo ! Avec 5 couleurs, il y a 10 pompons de 2 couleurs.','Bravo ! Il y en a 10, comme pour 2 couleurs. Normal : choisir 3 couleurs sur 5, c’est en laisser 2 de côté.'];
let k=0,n,p,pris,vus,ici=-1,deja=false;const faits=new Set(),dire=(t,c)=>mot($('a-mot'),t,c);
function voir(){const fini=vus.length===choix(n,p).length;
  $('a-niv').innerHTML=NIV.map(([a,b],i)=>`<button data-k="${i}" aria-pressed="${i===k}">${b} couleurs parmi ${a}${faits.has(i)?' ✓':''}</button>`).join('');
  $('a-pal').innerHTML=Array.from({length:n},(_,i)=>`<button data-c="${i}" style="--t:var(--c${i})" aria-pressed="${pris.includes(i)}" aria-label="${NOM[i]}" title="${NOM[i]}"${fini?' disabled':''}>${pris.includes(i)?'✓':''}</button>`).join('');
  $('a-gal').innerHTML=vus.map((c,i)=>pompon(c,i===ici?'ici'+(deja?' deja':''):'')).join('');
  $('a-nb').innerHTML=vus.length?`<b>${pl(vus.length,'pompon')}</b>`:'Aucun pompon pour l’instant.';$('a-aide').disabled=fini;$('a-suite').hidden=!fini;return fini}
function ajouter(c,aide){c=[...c].sort();const j=vus.findIndex(v=>v.join()===c.join());pris=[];deja=j>=0;if(deja)ici=j;else ici=vus.push(c)-1;
  if(vus.length===choix(n,p).length)faits.add(k);
  if(voir()){dire(BIEN[k],'bien');$('a-suite').textContent=k<2?`${NIV[k+1][1]} couleurs parmi ${NIV[k+1][0]} →`:'Et avec 7 couleurs ? ↓'}
  else if(deja)dire('Tu as déjà ce pompon : il est entouré en rouge.','presque');else dire(aide?'En voici un qui te manquait.':'Un pompon de plus ! Y en a-t-il d’autres ?')}
function ouvrir(i){k=i;[n,p]=NIV[k];pris=[];vus=[];ici=-1;deja=false;voir();dire(`Choisis ${p} couleurs différentes.`)}
$('a-pal').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const c=+b.dataset.c;
  pris=pris.includes(c)?pris.filter(x=>x!==c):[...pris,c];if(pris.length===p)ajouter(pris);else{ici=-1;voir();dire(pris.length?`Encore ${pl(p-pris.length,'couleur')}.`:`Choisis ${p} couleurs différentes.`)}
  const s=$('a-pal').children[c];s.focus({preventScroll:true})};
$('a-niv').onclick=e=>{const b=e.target.closest('button');if(b){const i=+b.dataset.k;ouvrir(i);$('a-niv').children[i].focus({preventScroll:true})}};
$('a-zero').onclick=()=>ouvrir(k);$('a-suite').onclick=()=>k<2?ouvrir(k+1):vers('q2');
$('a-aide').onclick=()=>ajouter(choix(n,p).find(c=>!vus.some(v=>v.join()===c.join())),true);
ouvrir(0);
/* ---- questions 2 et 4 : des cases, un bouton « Vérifier » ; une case vide ne rougit jamais */
function cases(q,fini,aide){const F=$(q+'-form'),m=$(q+'-mot'),I=[...F.querySelectorAll('input')];
  for(const i of I)i.oninput=()=>{i.classList.remove('bad');mot(m,'')};
  F.onsubmit=e=>{e.preventDefault();let faux=0,vide=0;
    for(const i of I){if(i.disabled)continue;const v=i.value.trim();if(!v){vide++;continue}const ok=/^\d+$/.test(v)&&+v===+i.dataset.v;i.classList.toggle('ok',ok);i.classList.toggle('bad',!ok);i.disabled=ok;if(!ok)faux++}
    if(faux)mot(m,'Regarde les cases rouges. Tu peux utiliser l’indice.','faux');else if(vide)mot(m,'Il reste des cases à compléter.');
    else{mot(m,fini,'bien');$(q+'-fin').hidden=false;$(q+'-aide').disabled=true;F.querySelector('.plein').disabled=true}};
  $(q+'-aide').onclick=()=>mot(m,aide)}
$('b-ex').innerHTML=choix(3,2).map(c=>pompon([...c,3],'',1)).join('');
cases('b','Bravo ! Le tableau est complet.','Pour 2 couleurs, si la dernière est la 5, l’autre est 1, 2, 3 ou 4. Pour 3 couleurs, si la dernière est la 5, on choisit 2 couleurs parmi 1, 2, 3 et 4 : ajoute les nombres de la colonne « 2 couleurs » jusqu’à la ligne 4.');
cases('d','Bravo ! Avec 10 couleurs, il y a 120 pompons de 3 couleurs : le problème d’Ibn Mun‘im est résolu.','Après 1 couleur, il en reste 9 sur 10. Un pompon de 2 couleurs est obtenu 2 fois ; un pompon de 3 couleurs est obtenu 3 fois.');
/* ---- question 3 */
const Q=[['On compte d’abord les pompons <b>sans rouge</b>. Combien y en a-t-il ?',['{n|p}',1,'On choisit les {p} couleurs parmi les {n} autres.'],['{n|p − 1}',0,'Sans rouge, il faut encore choisir toutes les couleurs du pompon.'],['{n + 1|p}',0,'On ne peut plus choisir le rouge : il reste {n} couleurs.']],
 ['On compte maintenant les pompons <b>avec du rouge</b>. Combien y en a-t-il ?',['{n|p}',0,'Le rouge est déjà choisi : combien de couleurs faut-il encore ?'],['{n + 1|p − 1}',0,'On ne peut pas choisir le rouge une deuxième fois.'],['{n|p − 1}',1,'Il reste {p − 1} couleurs à choisir parmi les {n} autres.']],
 ['Combien de pompons en tout ?',['{n|p − 1} × {n|p}',0,'On ne fait pas un pompon de chaque sorte : on réunit deux groupes séparés.'],['{n|p − 1} + {n|p}',1,'Chaque pompon est dans un seul des deux groupes.'],['2 × {n|p}',0,'Les deux groupes n’ont pas toujours le même nombre de pompons.']]];
let i=0;const m=$('c-mot'),C=$('c-choix'),poser=()=>{$('c-q').innerHTML=`<h3>Étape ${i+1}</h3><p>${V(Q[i][0])}</p>`;C.innerHTML=Q[i].slice(1).map((c,j)=>`<button data-j="${j+1}">${V(c[0])}</button>`).join('')};
C.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const c=Q[i][b.dataset.j];
  if(!c[1]){b.classList.add('bad');mot(m,'Non. '+V(c[2]),'faux');return}
  mot(m,'Juste ! '+V(c[2]),'bien');if(++i<Q.length){poser();C.firstChild.focus({preventScroll:true})}
  else{b.classList.add('ok');C.querySelectorAll('button').forEach(x=>x.disabled=true);$('c-fin').hidden=false}};
poser();
}
