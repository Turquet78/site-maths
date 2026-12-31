/* outils communs aux sept pages de dénombrement (Turquet, décembre 2026) ; à charger après outils.js */
const COUL=['#9dbcf2','#f8dc7a','#8fd0a8','#f4b3cc','#f2a985','#ccb4ec','#a9e0e0','#d9c7a3'],CLE='tabindex="0" role="button"',f2=v=>+v.toFixed(2);
const bin=(a,b)=>`<span class="bin"><span>${a}</span><span>${b}</span></span>`,choisir=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
/* un dessin dont les éléments data-k se touchent, à la souris, au doigt ou au clavier */
const toucher=(S,f)=>{S.addEventListener('click',e=>{const g=e.target.closest('[data-k]');if(g)f(g.dataset.k)});
  S.addEventListener('keydown',e=>{const g=e.target.closest('[data-k]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const k=g.dataset.k;f(k);S.querySelector(`[data-k="${k}"]`)?.focus()}})};
/* un tableau à compléter ; '=5' est une case dont la réponse est 5 */
function tableau(boite,{tete,L,oui,non,fin=()=>{},classe=''}){const c=(x,t)=>`<${t}>${x[0]==='='?`<input type="text" inputmode="decimal" autocomplete="off" data-v="${x.slice(1)}" aria-label="case à compléter">`:M(x)}</${t}>`;
  boite.innerHTML=`<form><div class="defile"><table class="etapes ${classe}">${tete?`<thead><tr>${tete.map(x=>c(x,'th')).join('')}</tr></thead>`:''}<tbody>${L.map(l=>`<tr>${l.map(x=>c(x,'td')).join('')}</tr>`).join('')}</tbody></table></div><div class="bar"><button class="plein">Vérifier</button></div><p class="mot" role="status"></p></form>`;
  const I=[...boite.querySelectorAll('input')],m=boite.querySelector('.mot');lever(I,m);
  boite.firstChild.onsubmit=e=>{e.preventDefault();const r=juger(I);if(r==='bien'){boite.querySelector('.bar').remove();mot(m,M(oui),'bien');fin()}else mot(m,r==='faux'?M(non):'Complète toutes les cases.',r==='faux'?'faux':'')}}
/* la chasse : l'élève construit des objets, la page garde ceux qui sont différents. N : les niveaux
   {nom, cons, tout (les clés), fin}. La page fournit montrer(), appelé à chaque changement de niveau, et mini(clé). */
function chasse(N,{montrer,mini,un='celui-ci',apres='q2'}){let i=0;const E=N.map(()=>({vus:new Set,aide:new Set,ok:false})),m=$('a-mot');
  const voir=ici=>{const e=E[i];$('a-vus').innerHTML=[...e.vus].map(k=>`<div class="${k===ici?'ici':''} ${e.aide.has(k)?'aide':''}">${mini(k,N[i])}</div>`).join('');$('a-compte').innerHTML=`Trouvés : <b>${e.vus.size}</b>`;
    $('a-niv').querySelectorAll('button').forEach((b,j)=>{b.setAttribute('aria-pressed',j===i);b.textContent=N[j].nom+(E[j].ok?' ✓':'')});$('a-tous').hidden=$('a-indice').hidden=e.ok;$('a-suite').hidden=!e.ok;$('a-suite').textContent=N[i+1]?N[i+1].nom+' →':'La suite ↓'};
  const aller=j=>{i=j;$('a-cons').innerHTML=N[i].cons;voir();mot(m,E[i].ok?N[i].fin:'',E[i].ok?'bien':'');montrer(N[i])};
  $('a-niv').innerHTML=N.map((n,j)=>`<button data-j="${j}">${n.nom}</button>`).join('');$('a-niv').hidden=N.length<2;$('a-niv').onclick=v=>{const b=v.target.closest('button');if(b)aller(+b.dataset.j)};
  $('a-tous').onclick=()=>{const e=E[i];if(e.vus.size===N[i].tout.length){e.ok=true;voir();mot(m,N[i].fin,'bien')}else mot(m,e.vus.size?'Pas encore : il en manque. Cherche avec méthode, ou demande un indice.':'Commence par en trouver un.','faux')};
  $('a-indice').onclick=()=>{const k=N[i].tout.find(k=>!E[i].vus.has(k));if(!k){mot(m,'Tu les as peut-être tous…');return}E[i].vus.add(k);E[i].aide.add(k);voir(k);mot(m,`En voici un que tu n’avais pas. Y en a-t-il d’autres ?`)};
  $('a-suite').onclick=()=>N[i+1]?aller(i+1):vers(apres);
  setTimeout(()=>aller(0));
  return{get i(){return i},get ok(){return E[i].ok},dire:(t,c)=>mot(m,t,c),propose(k,deja='Tu l’as déjà trouvé.'){const e=E[i],n=!e.vus.has(k);if(n)e.vus.add(k);voir(k);if(!e.ok)mot(m,n?`Nouveau ! Cherches-en un autre.`:deja,n?'bien':'presque');return n}}}
/* couper un polygone convexe par la droite (a, b) */
const couper=(P,a,b)=>{const s=p=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]),G=[],D=[];P.forEach((p,i)=>{const q=P[(i+1)%P.length],u=s(p),v=s(q);if(u>=-1e-9)G.push(p);if(u<=1e-9)D.push(p);if(u*v<0&&Math.abs(u)>1e-9&&Math.abs(v)>1e-9){const t=u/(u-v),x=[p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])];G.push(x);D.push(x)}});return[G,D].filter(Q=>Math.abs(aire(Q))>1e-5)};
const aire=P=>P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+(p[0]*q[1]-p[1]*q[0])/2},0),centre=P=>{const a=aire(P);let x=0,y=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length],c=(p[0]*q[1]-p[1]*q[0])/6/a;x+=(p[0]+q[0])*c;y+=(p[1]+q[1])*c});return[x,y]};
const disque=(plus=[])=>[...Array.from({length:180},(_,i)=>i*2),...plus].sort((a,b)=>a-b).filter((t,i,A)=>!i||t-A[i-1]>1e-6).map(t=>[Math.cos(t*Math.PI/180),Math.sin(t*Math.PI/180)]);
const trait=P=>'M'+P.map(p=>f3(p[0])+' '+f3(p[1])).join('L'),f3=v=>+v.toFixed(3);
