/* arbre-flocon.html (Turquet, décembre 2026) : une règle répétée. L'arbre, l'atelier, puis le flocon de Koch, périmètre et aire. */
{
const $=i=>document.getElementById(i),mot=(e,t,c='')=>{e.innerHTML=t;e.className='mot '+c};
const calme=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,vers=i=>$(i).scrollIntoView({behavior:calme()?'auto':'smooth'});
const M=t=>t.replace(/\((\{[^{}|]*\|[^{}|]*\})\)(<sup>.*?<\/sup>|²)/g,(_,q,e)=>`<span class="pui"><i>(</i>${q}<i>)</i><sup>${e.replace(/<.?sup>/g,'').replace('²','2')}</sup></span>`).replace(/\{([^{}|]*)\|([^{}|]*)\}/g,(_,a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`);
document.querySelectorAll('.m').forEach(e=>{e.innerHTML=M(e.innerHTML)});
const juger=I=>{for(const i of I){const v=i.value.trim().toLowerCase().replace(/\s/g,'');i.classList.remove('ok','bad');if(v){const j=v===i.dataset.v;i.classList.add(j?'ok':'bad');i.disabled=j}}
  return I.some(i=>i.classList.contains('bad'))?'faux':I.some(i=>!i.value.trim())?'vide':'bien'};
const lever=(I,m)=>I.forEach(i=>{i.oninput=()=>{i.classList.remove('bad');mot(m,'')}});
const RAD=Math.PI/180,n4=v=>+v.toFixed(4);

/* les segments d'une plante, étape par étape. b : 2 ou 3 branches ; 4 : une tige qui continue, avec deux branches sur les côtés */
const enfants=(b,a,r)=>b===2?[[-a,r],[a,r]]:b===3?[[-a,r],[0,r],[a,r]]:[[-a,r],[0,.85],[a,r]];
function plante({b,a,r,w=0,n,six}){const E=enfants(b,a,r/100),N=[];let L=(six?[0,60,120,180,240,300]:[0]).map(t=>[0,0,t,1]);
  for(let k=0;k<=n;k++){const S=[],F=[];for(const[x,y,t,l]of L){const u=x+l*Math.sin(t*RAD),v=y-l*Math.cos(t*RAD);S.push([x,y,u,v,l]);if(k<n)for(const[d,q]of E)F.push([u,v,t+d+w,l*q])}N.push(S);L=F}return N}
const boite=N=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const S of N)for(const s of S){a=Math.min(a,s[0],s[2]);c=Math.max(c,s[0],s[2]);b=Math.min(b,s[1],s[3]);d=Math.max(d,s[1],s[3])}return[a,b,c,d]};

/* ---- question 1 : l'arbre, étape par étape */
{let n=0;const F=$('a-form'),I=[...F.querySelectorAll('input')],m=$('a-mot'),MAX=9;lever(I,m);
const voir=()=>{$('a-jeu').innerHTML=plante({b:2,a:45,r:50,n}).map((S,k)=>`<path d="${S.map(s=>`M${n4(s[0])} ${n4(s[1])}L${n4(s[2])} ${n4(s[3])}`).join('')}" fill="none" stroke="${k===n&&n?'#2c8a4b':'#7a4b2a'}" stroke-width="${Math.max(.006,.05*.68**k)}" stroke-linecap="round"/>`).join('')+`<text x="-.93" y="-1.78" font-size=".17" fill="#1e2a4a">Étape ${n}</text>`;$('a-plus').disabled=n===MAX};
$('a-plus').onclick=()=>{n++;voir()};$('a-zero').onclick=()=>{n=0;voir()};
$('a-aide').onclick=()=>mot(m,'Chaque branche en donne 2 : le nombre de nouvelles branches double. Chaque nouvelle branche est 2 fois plus courte.','presque');
F.onsubmit=e=>{e.preventDefault();const r=juger(I);if(r==='faux')mot(m,'Non. Regarde les branches vertes : ce sont les nouvelles. Leur nombre double à chaque étape.','faux');else if(r==='vide')mot(m,'Complète toutes les cases.');
  else{e.submitter?.remove();$('a-aide').hidden=true;mot(m,M('Bravo ! Chaque étape ajoute 2<sup>n</sup> × {1|2<sup>n</sup>} = 1 m de branches. Sans jamais s’arrêter, on aurait donc une longueur infinie… dans un arbre de moins de 2 m de haut !'),'bien')}};voir()}

/* ---- question 2 : l'atelier */
const C=$('b-plan'),X=C.getContext('2d'),R={a:$('b-a'),r:$('b-r'),w:$('b-w'),n:$('b-n')},MOD=[{b:2,a:30,r:75,w:0,n:10,c:0},{b:4,a:65,r:42,w:0,n:7,c:0},{b:4,a:50,r:38,w:7,n:7,c:0},{b:4,a:60,r:40,w:0,n:5,c:2,six:true}];
const COUL=[['#6b4226','#3f9b4f'],['#5a3522','#e0702a'],['#1746c4','#6bb6e8']];let b=2,six=false,coul=0,film=0,defi=-1;
const mel=(c,t)=>{const h=i=>[1,3,5].map(k=>parseInt(COUL[c][i].substr(k,2),16)),[p,q]=[h(0),h(1)];return`rgb(${p.map((v,i)=>Math.round(v+(q[i]-v)*t))})`};
const lire=()=>({b,six,a:+R.a.value,r:+R.r.value,w:+R.w.value,n:+R.n.value});
/* f : jusqu'où la plante a poussé (étapes, avec des décimales) */
function peindre(f=1e9){const E=lire(),N=plante(E),[x,y,u,v]=boite(N),W=C.width,z=Math.min(W*.92/Math.max(u-x,.01),W*.92/Math.max(v-y,.01),W*.6),ox=W/2-z*(x+u)/2,oy=W/2-z*(y+v)/2;
  X.fillStyle='#fff';X.fillRect(0,0,W,W);X.lineCap='round';
  N.forEach((S,k)=>{const t=Math.min(1,f-k);if(t<=0)return;X.strokeStyle=mel(coul,E.n?Math.min(1,k/E.n*1.15):0);X.lineWidth=Math.max(1.6,z*.055*(E.b===2?.72:.6)**k);X.beginPath();for(const s of S){X.moveTo(ox+z*s[0],oy+z*s[1]);X.lineTo(ox+z*(s[0]+(s[2]-s[0])*t),oy+z*(s[1]+(s[3]-s[1])*t))}X.stroke()});
  $('b-av').textContent=E.a+'°';$('b-rv').textContent=E.r+' %';$('b-wv').textContent=E.w?E.w+'°':'aucun';$('b-nv').textContent=E.n;
  $('b-type').querySelectorAll('button').forEach(k=>k.setAttribute('aria-pressed',+k.dataset.b===b));$('b-six').setAttribute('aria-pressed',six);$('b-coul').querySelectorAll('button').forEach(k=>k.setAttribute('aria-pressed',+k.dataset.c===coul))}
const forme=v=>{b=v;R.n.max=b===2?10:7};
const arret=()=>{if(film){cancelAnimationFrame(film);film=0}$('b-film').textContent='▶ Faire pousser'};
const regler=()=>{arret();mot($('b-mot'),'');peindre();juge()};
Object.values(R).forEach(r=>{r.oninput=regler});
document.querySelectorAll('.regl button').forEach(k=>{k.onclick=()=>{const r=$(k.dataset.r);r.value=+r.value+ +k.dataset.d;regler()}});
const mettre=e=>{forme(e.b);for(const k of['a','r','w','n'])R[k].value=e[k]??0;six=!!e.six;if(e.c!==undefined)coul=e.c;regler()};
const h=(u,v)=>u+Math.floor(Math.random()*(v-u+1));
$('b-modele').onclick=e=>{const k=e.target.closest('button');if(!k)return;defi=-1;defis();mot($('b-dmot'),'');mettre(MOD[k.dataset.i]||{b:h(2,4),a:5*h(3,26),r:h(35,75),w:h(0,2)?0:h(-12,12),n:7,c:h(0,2),six:!h(0,2)})};
$('b-type').onclick=e=>{const k=e.target.closest('button');if(k){forme(+k.dataset.b);regler()}};
$('b-six').onclick=()=>{six=!six;regler()};$('b-coul').onclick=e=>{const k=e.target.closest('button');if(k){coul=+k.dataset.c;arret();peindre()}};
$('b-film').onclick=()=>{if(film){arret();peindre();return}if(calme()){peindre();return}$('b-film').textContent='❚❚ Arrêter';const n=+R.n.value+1;let t0;const pas=t=>{t0??=t;const f=(t-t0)/500;peindre(f);if(f<n)film=requestAnimationFrame(pas);else arret()};film=requestAnimationFrame(pas)};
$('b-image').onclick=()=>{arret();peindre();C.toBlob(async k=>{const F=new File([k],'ma-fractale.png',{type:'image/png'});
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[F]})){try{await navigator.share({files:[F]})}catch{}return}
  const a=document.createElement('a');a.href=URL.createObjectURL(k);a.download='ma-fractale.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);mot($('b-mot'),'Image enregistrée dans tes téléchargements.','bien')})};
const DEFIS=[{b:2,a:90,r:70,n:9,i:'Toutes les branches sont horizontales ou verticales.'},{b:3,a:120,r:50,n:6,i:'Regarde le premier embranchement : les 3 branches partagent le tour complet en 3 parts égales.'},{b:3,a:90,r:50,n:6,i:'Regarde le premier embranchement : une branche continue tout droit, les deux autres forment une croix avec elle.'},{b:2,a:120,r:60,n:9,i:'Au premier embranchement, le tronc et les 2 branches partagent le tour complet en 3 parts égales. Attention : l’angle se mesure à partir de la direction du tronc, vers le haut.'}],gagnes=new Set;
const mini=e=>{const N=plante(e),[x,y,u,v]=boite(N),c=Math.max(u-x,v-y)*1.08;return`<svg viewBox="${[(x+u-c)/2,(y+v-c)/2,c,c].map(n4).join(' ')}" aria-hidden="true">${N.map((S,k)=>`<path d="${S.map(s=>`M${n4(s[0])} ${n4(s[1])}L${n4(s[2])} ${n4(s[3])}`).join('')}" fill="none" stroke="#1746c4" stroke-width="${n4(c*Math.max(.003,.014*.75**k))}" stroke-linecap="round"/>`).join('')}</svg>`};
const MINI=DEFIS.map(mini),NOM={2:'2 branches',3:'3 branches',4:'Tige'};
const defis=()=>{$('b-defis').innerHTML=DEFIS.map((e,i)=>`<button data-i="${i}" aria-pressed="${i===defi}" class="${gagnes.has(i)?'ok':''}">${MINI[i]}${gagnes.has(i)?`${NOM[e.b]}, ${e.a}° ✓`:`Défi ${i+1}`}</button>`).join('')};
function juge(){if(defi<0||gagnes.has(defi))return;const D=DEFIS[defi],E=lire(),m=$('b-dmot');
  if(E.six||E.w){mot(m,'Pour ce défi, pas de vent et pas d’étoile.','presque');return}if(E.r!==D.r){mot(m,`Pour ce défi, garde la taille à ${D.r} %.`,'presque');return}
  if(E.b===D.b&&E.a===D.a){gagnes.add(defi);defis();mot(m,`Bravo ! ${NOM[D.b]} et un angle de ${D.a}°.`+(gagnes.size===DEFIS.length?' Tu as réussi tous les défis !':''),'bien');mot($('b-mot'),`Défi ${defi+1} réussi !`,'bien')}
  else mot(m,`Défi ${defi+1} : ${D.i}`)}
$('b-defis').onclick=e=>{const k=e.target.closest('button');if(!k)return;defi=+k.dataset.i;defis();if(gagnes.has(defi)){mot($('b-dmot'),'Défi déjà réussi.','bien');return}
  mettre({b:4,a:20,r:DEFIS[defi].r,w:0,n:DEFIS[defi].n});mot($('b-mot'),`Défi ${defi+1} : retrouve la figure.`);vers('q2')};
defis();mettre(MOD[0]);

/* ---- question 3 : le flocon de Koch ; les pointes de la dernière étape sont en vert */
function flocon(n){const H=Math.sqrt(3)/2;let P=[90,210,330].map(t=>[Math.cos(t*RAD)/Math.sqrt(3),-Math.sin(t*RAD)/Math.sqrt(3)]).reverse(),T=[];
  for(let k=0;k<n;k++){const Q=[];T=[];P.forEach((p,i)=>{const q=P[(i+1)%P.length],d=[(q[0]-p[0])/3,(q[1]-p[1])/3],a=[p[0]+d[0],p[1]+d[1]],c=[p[0]+2*d[0],p[1]+2*d[1]],s=[p[0]+1.5*d[0]+H*d[1],p[1]+1.5*d[1]-H*d[0]];Q.push(p,a,s,c);T.push([a,s,c])});P=Q}return{P,T}}
const tr=P=>'M'+P.map(p=>n4(p[0])+' '+n4(p[1])).join('L')+'Z';
{let n=0;const voir=()=>{const{P,T}=flocon(n);$('c-dess').innerHTML=`<path d="${tr(P)}" fill="#dbe6fb"/><path d="${T.map(tr).join('')}" fill="#8fd0a6"/><path d="${tr(P)}" fill="none" stroke="#1746c4" stroke-width="${[.012,.011,.009,.006,.004,.003,.003][n]}" stroke-linejoin="round"/>`;$('c-n').textContent=`Étape ${n}`;$('c-moins').disabled=!n;$('c-plus').disabled=n===6};
$('c-moins').onclick=()=>{n--;voir()};$('c-plus').onclick=()=>{n++;voir()};voir();
const F=$('c-form'),I=[...F.querySelectorAll('input')],m=$('c-mot');lever(I,m);
$('c-aide').onclick=()=>mot(m,'Un côté devient 4 côtés : multiplie leur nombre par 4. Chaque côté est 3 fois plus court.','presque');
F.onsubmit=e=>{e.preventDefault();const r=juger(I);if(r==='faux')mot(m,'Non. À chaque étape, le nombre de côtés est multiplié par 4, et le dénominateur de la longueur par 3.','faux');else if(r==='vide')mot(m,'Complète toutes les cases.');
  else{e.submitter?.remove();$('c-aide').hidden=true;mot(m,'Bravo ! Passe à la suite, en dessous.','bien');etapes($('c-etapes'),EP,()=>{$('c-demo').hidden=false})}}}

/* des questions qui s'ouvrent l'une après l'autre : un choix (c) ou un nombre (v) */
function etapes(boite,L,fin,i=0){if(i===L.length){fin();return}const E=L[i],d=document.createElement('div');d.className='etape';boite.append(d);
  d.innerHTML=`<h3>${E.h}</h3><p>${M(E.q)}</p>`+(E.c?`<div class="bar choix">${E.c.map((c,k)=>`<button data-k="${k}">${M(c[0])}</button>`).join('')}</div>`:`<form class="bar"><input type="text" inputmode="numeric" autocomplete="off" data-v="${E.v}" aria-label="ta réponse"><button>Vérifier</button></form>`)+'<p class="mot" role="status"></p>';
  const q=d.querySelector('.mot'),suite=()=>etapes(boite,L,fin,i+1);
  if(E.v){const I=[d.querySelector('input')];lever(I,q);d.querySelector('form').onsubmit=e=>{e.preventDefault();const r=juger(I);if(r==='bien'){d.querySelector('button').remove();mot(q,M(E.oui),'bien');suite()}else mot(q,r==='faux'?M(E.non):'Complète la case.',r==='faux'?'faux':'')};return}
  d.querySelector('.choix').onclick=e=>{const k=e.target.closest('button');if(!k||k.disabled)return;const c=E.c[k.dataset.k];if(!c[1]){k.classList.add('bad');mot(q,M(c[2]),'faux');return}
    d.querySelectorAll('button').forEach(j=>{j.disabled=true;j.classList.remove('bad')});k.classList.add('ok');mot(q,M(c[2]),'bien');suite()}}
const EP=[{h:'a) D’une étape à la suivante',q:'Il y a 4 fois plus de côtés, et chacun est 3 fois plus court. Par combien le périmètre est-il multiplié ?',
  c:[['{3|4}',0,'Non. Le périmètre augmente : 3, puis 12 × {1|3} = 4.'],['{4|3}',1,'Juste ! Périmètres : 3, puis 4, puis {16|3}… C’est une suite géométrique de raison {4|3}.'],['12',0,'Non. Multiplier par 4 et diviser par 3, ce n’est pas multiplier par 12.']]},
 {h:'b) Le périmètre peut-il dépasser 100 ?',q:'À l’étape n, le périmètre est 3 × ({4|3})<sup>n</sup>. Avec ta calculatrice, trouve la première étape où il dépasse 100.',v:'13',oui:'Juste ! À l’étape 12, il vaut environ 94,7, et à l’étape 13, environ 126,3. Le dessin, lui, tient toujours dans ta main.',non:'Non. Essaie plusieurs valeurs de n : pour n = 10, on trouve environ 53,3.'}];
const ES=[{h:'a) Un petit triangle',q:'À l’étape 1, on ajoute 3 petits triangles. Leur côté est 3 fois plus petit que celui du grand. Quelle est l’aire de chacun ?',
  c:[['{1|3}',0,'Non. Quand on divise les longueurs par 3, l’aire est divisée par 3².'],['{1|6}',0,'Non. Quand on divise les longueurs par 3, l’aire est divisée par 3².'],['{1|9}',1,'Juste ! L’aire est divisée par 3² = 9. À l’étape 1, on ajoute donc 3 × {1|9} = {1|3}.']]},
 {h:'b) L’étape suivante',q:'Ensuite, il y a 4 fois plus de triangles à ajouter, et chacun a une aire 9 fois plus petite. Par combien l’aire ajoutée est-elle multipliée ?',
  c:[['{9|4}',0,'Non. Ce nombre est plus grand que 1 : on ajouterait de plus en plus d’aire.'],['{4|9}',1,'Juste ! Les aires ajoutées forment une suite géométrique : {1|3}, puis {1|3} × {4|9}, puis {1|3} × ({4|9})²…'],['{4|3}',0,'Non. C’était pour le périmètre. Ici, chaque triangle a une aire 9 fois plus petite.']]},
 {h:'c) La somme',q:'Rappel de Première : si q ≠ 1, alors 1 + q + q² + … + q<sup>n−1</sup> = {1 − q<sup>n</sup>|1 − q}. Que vaut l’aire à l’étape n ?',
  c:[['1 + {3|5} × (1 − ({4|9})<sup>n</sup>)',1,'Juste ! 1 − {4|9} = {5|9}, et {1|3} ÷ {5|9} = {1|3} × {9|5} = {3|5}.'],['1 + {9|5} × (1 − ({4|9})<sup>n</sup>)',0,'Non. Tu as oublié le facteur {1|3}, l’aire ajoutée à l’étape 1.'],['1 + {5|27} × (1 − ({4|9})<sup>n</sup>)',0,'Non. Diviser par {5|9}, c’est multiplier par {9|5}.']]},
 {h:'d) Sans jamais s’arrêter',q:'Quand n devient de plus en plus grand, vers quoi l’aire tend-elle ?',
  c:[['l’infini',0,'Non. Comme {4|9} est entre 0 et 1, ({4|9})<sup>n</sup> tend vers 0.'],['1',0,'Non. ({4|9})<sup>n</sup> tend vers 0, donc la parenthèse tend vers 1.'],['{8|5}',1,'Juste ! 1 + {3|5} = {8|5} = 1,6.']]}];
etapes($('d-etapes'),ES,()=>{$('d-demo').hidden=false});
/* pour les vérifications */
window.fractales={flocon,plante,lire,DEFIS};
}
