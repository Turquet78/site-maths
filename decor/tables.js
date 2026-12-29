/* tables-en-cercle.html (Turquet, décembre 2026) : relier k à m × k sur un cercle de N points.
   Le nombre de boucles est m − 1 : une par point relié à lui-même. */
{
const $=i=>document.getElementById(i),mot=(e,t,c='')=>{e.innerHTML=t;e.className='mot '+c};
const calme=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,vers=i=>$(i).scrollIntoView({behavior:calme()?'auto':'smooth'});
const fr=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`,M=t=>t.replace(/\{([^{}|]*)\|([^{}|]*)\}/g,(_,a,b)=>fr(a,b));
document.querySelectorAll('.m').forEach(e=>{e.innerHTML=M(e.innerHTML)});
/* le point 0 est en haut, on tourne comme une montre */
const pos=(t,r=100)=>[r*Math.sin(2*Math.PI*t),-r*Math.cos(2*Math.PI*t)],f=v=>v.toFixed(2);
const traits=(n,m)=>{let d='';for(let k=0;k<n;k++){const j=k*m%n;if(j!==k){const a=pos(k/n),b=pos(j/n);d+=`M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`}}return d};
/* la courbe que les traits dessinent */
const courbe=m=>{let d='';for(let i=0;i<=720;i++){const a=pos(i/720),b=pos(m*i/720);d+=(i?'L':'M')+f((m*a[0]+b[0])/(m+1))+' '+f((m*a[1]+b[1])/(m+1))}return d};
const mini=(n,m,e=.5)=>`<circle r="100" fill="none" stroke="#a9bae0" stroke-width="1.2"/><path d="${traits(n,m)}" fill="none" stroke="#1746c4" stroke-width="${e}"/>`;
const juger=I=>{for(const i of I){const v=i.value.trim();i.classList.remove('ok','bad');if(v){const j=v===i.dataset.v;i.classList.add(j?'ok':'bad');i.disabled=j}}
  return I.some(i=>i.classList.contains('bad'))?'faux':I.some(i=>!i.value.trim())?'vide':'bien'};
const lever=(I,m)=>I.forEach(i=>{i.oninput=()=>{i.classList.remove('bad');mot(m,'')}});

/* ---- question 1 : la table de 2 à la main, sur 10 points puis sur 16 */
{const L=$('a-jeu'),K={10:1,16:1};let N=10;const dire=(t,c)=>mot($('a-mot'),t,c);
const voir=()=>{const k=K[N],r=N>10?17.5:21;let d='<circle r="92" fill="none" stroke="#a9bae0" stroke-width="1.5"/>';
  for(let i=1;i<k;i++){const a=pos(i/N,92),b=pos(2*i%N/N,92);d+=`<path d="M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}" stroke="#1746c4" stroke-width="2.2"/>`}
  for(let i=0;i<N;i++){const[x,y]=pos(i/N,92),[u,w]=pos(i/N,N>10?115:119);d+=`<g class="n" data-i="${i}" tabindex="0" role="button" aria-label="Point ${i}, et aussi ${i+N}"><circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="#fff" fill-opacity="0"/><circle cx="${f(x)}" cy="${f(y)}" r="${N>10?10.5:14}" fill="${i===k?'#f8dc7a':'#fff'}" stroke="#1e2a4a" stroke-width="1.6"/><text x="${f(x)}" y="${f(y)}" font-size="${N>10?14:17}" fill="#1e2a4a">${i}</text><text x="${f(u)}" y="${f(w)}" font-size="${N>10?14:16}" fill="#1746c4">${i+N}</text></g>`}
  L.innerHTML=d;L.setAttribute('aria-label',`${N} points sur un cercle, numérotés de 0 à ${N-1}, puis de ${N} à ${2*N-1} au deuxième tour`);
  /* les calculs à venir gardent leur place : le dessin ne bouge pas sous le doigt */
  $('a-faits').innerHTML=Array.from({length:N-1},(_,j)=>j+1).map(i=>`<span style="white-space:nowrap${i<k?'':';visibility:hidden'}">2 × ${i} = ${2*i}${2*i>=N?` → ${2*i-N}`:''}${i<N-1&&i<k-1?',':''}</span>`).join(' ');
  $('a-suite').hidden=k<N;$('a-suite').textContent=N===10?'Avec 16 points →':'Avec plus de points ↓';$('a-aide').disabled=k>=N;
  $('a-regle').textContent=`Après ${N-1}, on revient à 0 et on continue de compter : ${N} est au même endroit que 0, ${N+1} au même endroit que 1, ${N+2} au même endroit que 2…`;
  $('a-tours').querySelectorAll('button').forEach(e=>e.setAttribute('aria-pressed',+e.dataset.n===N))};
const demande=()=>{const k=K[N];if(k>=N)dire(N===10?'Bravo ! Et 0 reste seul, car 2 × 0 = 0. Essaie maintenant avec 16 points.':'Bravo ! Pars de n’importe quel point et double plusieurs fois, en suivant les traits : tu arrives toujours à 0. Est-ce vrai aussi avec 10 points ?','bien');
  else dire(2*k<N?`2 × ${k} = ${2*k}. Touche le point ${2*k}.`:2*k===N?`2 × ${k} = ${N}. Après ${N-1}, on revient à 0 : où est ${N} ? Touche son point.`:`2 × ${k} = ${2*k}. Touche le point où se trouve ${2*k}.`)};
const essai=i=>{const k=K[N];if(k>=N)return;if(i===2*k%N){K[N]++;voir();demande()}else dire(2*k<N?`Non. 2 × ${k} = ${2*k}.`:`Non. Cherche ${2*k} en bleu, à l’extérieur du cercle.`,'faux')};
const choisir=n=>{N=n;voir();demande()};
L.onclick=e=>{const g=e.target.closest('.n');if(g)essai(+g.dataset.i)};
L.onkeydown=e=>{const g=e.target.closest('.n');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const i=g.dataset.i;essai(+i);L.querySelector(`[data-i="${i}"]`).focus({preventScroll:true})}};
$('a-tours').onclick=e=>{const b=e.target.closest('button');if(b)choisir(+b.dataset.n)};
$('a-aide').onclick=()=>{const k=K[N];dire(2*k<N?`Le double de ${k} est ${2*k}.`:2*k===N?`${N} fait exactement un tour complet. Donc ${N} est au même endroit que 0.`:`${2*k} = ${N} + ${2*k-N} : un tour complet, puis ${2*k-N}. Donc ${2*k} est au même endroit que ${2*k-N}.`,'presque')};
$('a-zero').onclick=()=>{K[N]=1;choisir(N)};$('a-suite').onclick=()=>N===10?choisir(16):vers('q2');choisir(10)}

/* ---- question 2 : l'atelier */
const C=$('b-plan'),X=C.getContext('2d'),R=$('b-m'),S=$('b-n');let coul=0,film=0,m=2,defi=-1;
const ENCRE=[t=>`hsl(${t*360} 75% 45%)`,t=>`hsl(${190+45*Math.sin(2*Math.PI*t)} 80% 38%)`,t=>`hsl(${(350+35*Math.sin(2*Math.PI*t)+360)%360} 78% 50%)`];
function peindre(){const n=+S.value,W=C.width,r=W*.46;X.fillStyle='#fff';X.fillRect(0,0,W,W);X.save();X.translate(W/2,W/2);X.lineWidth=W/900*(n>150?1.3:n>60?1.8:2.6);
  X.strokeStyle='#a9bae0';X.beginPath();X.arc(0,0,r,0,7);X.stroke();
  for(let k=0;k<n;k++){const a=pos(k/n,r),b=pos(k*m/n,r);X.strokeStyle=ENCRE[coul](k/n);X.beginPath();X.moveTo(...a);X.lineTo(...b);X.stroke()}
  X.fillStyle='#1e2a4a';if(n<=100)for(let k=0;k<n;k++){X.beginPath();X.arc(...pos(k/n,r),W/900*(n>50?3:5),0,7);X.fill()}
  if(n<=40){X.font=`${W/34}px "Patrick Hand",cursive`;X.textAlign='center';X.textBaseline='middle';for(let k=0;k<n;k++)X.fillText(k,...pos(k/n,r*1.055))}
  X.restore();$('b-mv').textContent=film?m.toFixed(1).replace('.',','):m;$('b-nv').textContent=n;C.setAttribute('aria-label',`Table de ${Math.round(m)} avec ${n} points`)}
/* deux tables différentes peuvent donner la même figure : on compare les traits */
const cle=(n,m)=>{const E=new Set;for(let k=0;k<n;k++){const j=k*m%n;if(j!==k)E.add(Math.min(j,k)*1000+Math.max(j,k))}return[...E].sort((a,b)=>a-b).join()};
const DEFIS=[[5,'Combien de boucles vois-tu ? Pense aux petites tables.'],[51,'Chaque nombre impair est relié au point d’en face : il a avancé de 50 points.'],[99,'99 × 1 = 99, le voisin de gauche de 0. Et 99 × 2 = 198 tombe sur 98.'],[26,'Un nombre et son image sont séparés d’un quart de tour ou d’un demi-tour. Pour 1, un quart de tour, c’est avancer de 25.']];
const gagnes=new Set;
const defis=()=>{$('b-defis').innerHTML=DEFIS.map(([v],i)=>`<button data-i="${i}" aria-pressed="${i===defi}" class="${gagnes.has(i)?'ok':''}"><svg viewBox="-104 -104 208 208" aria-hidden="true">${mini(100,v,.8)}</svg>${gagnes.has(i)?`Table de ${v} ✓`:`Défi ${i+1}`}</button>`).join('')};
function juge(){if(defi<0||film||gagnes.has(defi))return;const v=DEFIS[defi][0];
  if(+S.value!==100){mot($('b-dmot'),'Garde 100 points pour ce défi.','presque');return}
  if(cle(100,m)===cle(100,v)){gagnes.add(defi);defis();mot($('b-dmot'),(m===v?`Bravo ! C’est la table de ${v}.`:`Bravo ! La table de ${m} donne la même figure que la table de ${v}.`)+(gagnes.size===DEFIS.length?' Tu as réussi tous les défis !':''),'bien');mot($('b-mot'),`Défi ${defi+1} réussi !`,'bien')}
  else mot($('b-dmot'),`Défi ${defi+1} : ${DEFIS[defi][1]}`)}
const arret=()=>{if(film){cancelAnimationFrame(film);film=0;m=Math.max(2,Math.min(100,Math.round(m)));R.value=m;$('b-film').textContent='▶ Animer';peindre()}};
const regler=()=>{if(film){cancelAnimationFrame(film);film=0;$('b-film').textContent='▶ Animer'}m=+R.value;mot($('b-mot'),'');peindre();juge()};
R.oninput=S.oninput=regler;
document.querySelectorAll('.regl button').forEach(b=>{b.onclick=()=>{arret();const r=$(b.dataset.r);r.value=+r.value+ +b.dataset.d;regler()}});
$('b-coul').onclick=e=>{const b=e.target.closest('button');if(!b)return;coul=+b.dataset.c;$('b-coul').querySelectorAll('button').forEach(k=>k.setAttribute('aria-pressed',k===b));peindre()};
$('b-film').onclick=()=>{if(film){arret();return}if(m>=100)m=2;$('b-film').textContent='❚❚ Pause';mot($('b-mot'),'La table grandit peu à peu : 2,1 puis 2,2…');let t0=0;
  const pas=t=>{if(t0)m+=Math.min(60,t-t0)*.00035;t0=t;if(m>=100){m=100;film=1;arret();return}R.value=Math.round(m);film=requestAnimationFrame(pas);peindre()};film=requestAnimationFrame(pas)};
$('b-image').onclick=()=>{arret();C.toBlob(async b=>{const nom=`table-de-${m}-${S.value}-points.png`,F=new File([b],nom,{type:'image/png'});
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[F]})){try{await navigator.share({files:[F]})}catch{}return}
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=nom;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);mot($('b-mot'),'Image enregistrée dans tes téléchargements.','bien')})};
$('b-defis').onclick=e=>{const b=e.target.closest('button');if(!b)return;arret();defi=+b.dataset.i;defis();if(gagnes.has(defi)){mot($('b-dmot'),'Défi déjà réussi.','bien');return}
  S.value=100;if(cle(100,m)===cle(100,DEFIS[defi][0])){m=2;R.value=2}peindre();mot($('b-mot'),`Défi ${defi+1} : retrouve la figure.`);mot($('b-dmot'),`Défi ${defi+1} : ${DEFIS[defi][1]}`);$('b-m').focus({preventScroll:true});vers('q2')};
defis();peindre();document.fonts?.ready.then(()=>{if(!film)peindre()});

/* ---- question 3 : compter les boucles, conjecturer */
$('c-fig').innerHTML=[2,3,4,5].map(v=>`<figure><svg viewBox="-104 -104 208 208" role="img" aria-label="Table de ${v} avec 200 points">${mini(200,v,.45)}</svg><figcaption>Table de ${v}<input type="text" inputmode="numeric" autocomplete="off" data-v="${v-1}" aria-label="nombre de boucles de la table de ${v}"></figcaption></figure>`).join('');
{const I=[...$('c-fig').querySelectorAll('input')],m1=$('c-mot');lever(I,m1);
const rouge=()=>$('c-fig').querySelectorAll('svg').forEach((s,i)=>{if(!s.querySelector('.env'))s.insertAdjacentHTML('beforeend',`<path class="env" d="${courbe(i+2)}" fill="none" stroke="#d3202f" stroke-width="3"/>`)});
$('c-aide').onclick=()=>{rouge();mot(m1,'En rouge, la courbe que dessinent les traits. Compte les endroits où elle touche le cercle.','presque')};
$('c-form').onsubmit=e=>{e.preventDefault();const r=juger(I);if(r==='faux'){rouge();mot(m1,'Non. Suis la courbe rouge : une boucle va d’une pointe à la suivante.','faux')}else if(r==='vide')mot(m1,'Complète toutes les cases.');
  else{e.target.querySelector('button').hidden=true;$('c-aide').hidden=true;mot(m1,'Juste ! Vois-tu le lien entre la table et le nombre de boucles ?','bien');$('c-conj').hidden=false}};
const J=[...$('c-form2').querySelectorAll('input')],m2=$('c-verd');lever(J,m2);
$('c-form2').onsubmit=e=>{e.preventDefault();const r=juger(J);if(r==='faux')mot(m2,'Non. Regarde tes réponses : table de 2, 1 boucle ; table de 3, 2 boucles…','faux');else if(r==='vide')mot(m2,'Complète les deux cases.');
  else{e.target.querySelector('button').hidden=true;$('c-voir').hidden=false;mot(m2,'C’est une belle conjecture ! Quatre dessins ne prouvent rien : il faut comprendre pourquoi.','bien')}};
$('c-voir').onclick=()=>{arret();R.value=10;S.value=300;regler();vers('q2')}}

/* ---- question 4 : la démonstration, étape par étape */
$('d-fig').innerHTML=mini(120,4,.7)+`<path d="${courbe(4)}" fill="none" stroke="#f2a987" stroke-width="3"/>`+[0,40,80].map(k=>{const a=pos(k/120),b=pos(k/120,116);return`<circle cx="${f(a[0])}" cy="${f(a[1])}" r="5" fill="#d3202f"/><text x="${f(b[0])}" y="${f(b[1])}" font-size="17" fill="#d3202f">${k}</text>`}).join('');
const ET=[
 {h:'a) Un point relié à lui-même',q:'Sur les dessins, chaque boucle touche le cercle en un point relié à lui-même. Quand k est-il relié à lui-même ?',
  c:[['quand m × k = N',0,'Non. m × k doit tomber au même endroit que k.'],['quand m × k − k est un multiple de N',1,'Juste ! Pour aller de k à m × k, on fait des tours complets.'],['quand k = m',0,'Non. Par exemple, avec la table de 2, le point 2 est relié à 4.']]},
 {h:'b) Factorise',q:'m × k − k = ?',c:[['m',0,'Non. k est un facteur commun : k = 1 × k.'],['(m + 1) × k',0,'Non. Regarde le signe.'],['(m − 1) × k',1,'Juste ! m − 1 apparaît déjà.']]},
 {h:'c) Un exemple',q:'Table de 4 avec 120 points : 3 × k doit être un multiple de 120, avec k entre 0 et 119. Combien y a-t-il de solutions ?',
  c:[['1',0,'Non. 0 convient, mais 3 × 40 = 120 aussi.'],['3',1,'Juste ! k = 0, 40 et 80. Il y a 3 points reliés à eux-mêmes, et 3 boucles.'],['4',0,'Non. k = 120 serait le même point que 0.']]},
 {h:'d) En général',q:'Si m − 1 divise N, les solutions sont 0, {N|m − 1}, 2 × {N|m − 1}, 3 × {N|m − 1}… Combien y en a-t-il avant N ?',
  c:[['m − 1',1,'Juste ! On partage le tour en m − 1 parts égales.'],['m',0,'Non. Dans l’exemple, m = 4 et il y avait 3 solutions.'],['N',0,'Non. Dans l’exemple, N = 120 et il y avait 3 solutions.']]},
 {h:'e) Fais tourner la figure',q:'On pose a = {N|m − 1}, donc (m − 1) × a = N. Si m × k tombe sur le point p, où tombe m × (k + a) ?',
  c:[['sur p',0,'Non. m × (k + a) = m × k + m × a. Et m × a = (m − 1) × a + a = N + a.'],['sur p + a',1,'Juste ! m × a = (m − 1) × a + a = N + a : un tour complet, puis a. Toute la figure se répète donc en tournant de a.'],['sur p + m',0,'Non. m × (k + a) = m × k + m × a. Et m × a = (m − 1) × a + a = N + a.']]}];
(function etape(i){if(i===ET.length){$('demo').hidden=false;return}
  const E=ET[i],d=document.createElement('div');d.className='etape';$('etapes').append(d);
  d.innerHTML=`<h3>${E.h}</h3><p>${M(E.q)}</p><div class="bar choix">${E.c.map((c,k)=>`<button data-k="${k}">${c[0]}</button>`).join('')}</div><p class="mot" role="status"></p>`;
  d.querySelector('.choix').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const c=E.c[b.dataset.k],q=d.querySelector('.mot');
    if(!c[1]){b.classList.add('bad');mot(q,c[2],'faux');return}
    d.querySelectorAll('button').forEach(k=>{k.disabled=true;k.classList.remove('bad')});b.classList.add('ok');mot(q,c[2],'bien');etape(i+1)}})(0);
}
