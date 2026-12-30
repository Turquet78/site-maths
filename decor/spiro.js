/* spirographe.html (Turquet, décembre 2026) : une roue de d dents dans un anneau de N dents.
   N/d = p/q irréductible : p pétales, q tours. L'anneau a pour rayon 1 ; angle 0 en haut, on tourne comme une montre. */
{
const $=i=>document.getElementById(i),mot=(e,t,c='')=>{e.innerHTML=t;e.className='mot '+c};
const calme=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,vers=i=>$(i).scrollIntoView({behavior:calme()?'auto':'smooth'});
const M=t=>t.replace(/\{([^{}|]*)\|([^{}|]*)\}/g,(_,a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`);
document.querySelectorAll('.m').forEach(e=>{e.innerHTML=M(e.innerHTML)});
const juger=I=>{for(const i of I){const v=i.value.trim();i.classList.remove('ok','bad');if(v){const j=v===i.dataset.v;i.classList.add(j?'ok':'bad');i.disabled=j}}
  return I.some(i=>i.classList.contains('bad'))?'faux':I.some(i=>!i.value.trim())?'vide':'bien'};
const lever=(I,m)=>I.forEach(i=>{i.oninput=()=>{i.classList.remove('bad');mot(m,'')}});
const PI2=2*Math.PI,n4=v=>+v.toFixed(4),pgcd=(a,b)=>b?pgcd(b,a%b):a,petales=(N,d)=>N/pgcd(N,d),tours=(N,d)=>d/pgcd(N,d);
/* le stylo quand la roue a parcouru l'angle t ; h = 1 au bord de la roue */
const stylo=(N,d,h,t)=>{const r=d/N,k=(N-d)/d;return[(1-r)*Math.sin(t)-h*r*Math.sin(k*t),-(1-r)*Math.cos(t)-h*r*Math.cos(k*t)]};
const courbe=(N,d,h,a=0,b=PI2*tours(N,d))=>{const n=Math.max(40,Math.ceil((b-a)/PI2*N/d*60)),P=[];for(let i=0;i<=n;i++)P.push(stylo(N,d,h,a+(b-a)*i/n));return P};
const ligne=P=>'M'+P.map(p=>n4(p[0])+' '+n4(p[1])).join('L');
/* un bord denté : l'anneau et la roue ont la même onde au point de contact, les dents s'emboîtent */
const dente=(r,n,a)=>{const P=[],m=n*8;for(let i=0;i<m;i++){const t=PI2*i/m,u=r-a*Math.cos(n*t);P.push([u*Math.sin(t),-u*Math.cos(t)])}return P};
const mini=(N,d,h)=>`<svg viewBox="-1.06 -1.06 2.12 2.12" aria-hidden="true"><circle r="1.02" fill="none" stroke="#a9bae0" stroke-width=".016"/><path d="${ligne(courbe(N,d,h))}" fill="none" stroke="#1746c4" stroke-width=".018" stroke-linejoin="round"/></svg>`;

/* ---- question 1 : où le stylo touche-t-il l'anneau ? */
{const EX=[[12,8],[15,6]],L=$('a-jeu'),K=[0,0];let e=0,anim=0;const dire=(t,c)=>mot($('a-mot'),t,c),fini=()=>K[e]===petales(...EX[e]);
const voir=(u=K[e])=>{const[N,d]=EX[e],t=PI2*u*d/N,r=d/N,k=(N-d)/d,k0=K[e];let s=`<circle r="1.1" fill="#e6ebf7"/><path d="${ligne(dente(1,N,.035))}Z" fill="#fff" stroke="#1e2a4a" stroke-width=".014"/>`;
  s+=`<g transform="translate(${n4((1-r)*Math.sin(t))} ${n4(-(1-r)*Math.cos(t))}) rotate(${n4(-k*t*180/Math.PI)})"><path d="${ligne(dente(r,d,.035))}Z" fill="#9dbdf2" fill-opacity=".5" stroke="#1746c4" stroke-width=".014"/><circle r=".03" fill="#1746c4"/><path d="M0 0V${-r}" stroke="#1746c4" stroke-width=".01"/></g>`;
  if(u>0)s+=`<path d="${ligne(courbe(N,d,1,0,t))}" fill="none" stroke="#d3202f" stroke-width=".026" stroke-linejoin="round"/>`;
  const p=stylo(N,d,1,t),touche=new Set;for(let i=0;i<=k0;i++)touche.add(i*d%N);
  for(let i=0;i<N;i++){const a=PI2*i/N,x=n4(1.22*Math.sin(a)),y=n4(-1.22*Math.cos(a)),v=touche.has(i);s+=`<g class="n" data-i="${i}" tabindex="0" role="button" aria-label="Dent ${i}"><circle cx="${x}" cy="${y}" r=".22" fill="#fff" fill-opacity="0"/><circle cx="${x}" cy="${y}" r=".115" fill="${v?'#f3a79d':'#fff'}" stroke="#1e2a4a" stroke-width=".014"/><text x="${x}" y="${y}" font-size=".145" fill="#1e2a4a">${i}</text></g>`}
  L.innerHTML=s+`<circle cx="${n4(p[0])}" cy="${n4(p[1])}" r=".05" fill="#d3202f" pointer-events="none"/>`;
  $('a-faits').textContent='Dents touchées : '+Array.from({length:k0+1},(_,i)=>i*d%N).join(' → ');
  $('a-regle').innerHTML=`L’anneau a <b>${N} dents</b> et la roue a <b>${d} dents</b>.`;
  $('a-suite').hidden=!fini()||!!anim;$('a-suite').textContent=e?'Avec d’autres roues ↓':'Exemple 2 →';$('a-aide').disabled=fini();
  $('a-tours').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===e))};
const demande=()=>{const[N,d]=EX[e],k=K[e],p=k*d%N;if(fini())dire(`Bravo ! Le stylo est revenu à 0 : la courbe est fermée. Elle a <b>${petales(N,d)} pétales</b>, et la roue a fait <b>${tours(N,d)} tours</b> de l’anneau.`,'bien');
  else dire(`La roue avance encore de ${d} dents. Le stylo part de ${p} : quelle dent va-t-il toucher ? Touche-la.`)};
const stop=()=>{cancelAnimationFrame(anim);anim=0},choisir=i=>{stop();e=i;voir();demande()};
const essai=i=>{if(anim||fini())return;const[N,d]=EX[e],k=K[e],p=k*d%N;
  if(i!==(p+d)%N){dire(p+d<N?`Non. Compte ${d} dents à partir de ${p}.`:`Non. ${p} + ${d} = ${p+d}. Après ${N-1}, on revient à 0.`,'faux');return}
  dire(p+d<N?`Juste ! ${p} + ${d} = ${p+d}.`:`Juste ! ${p} + ${d} = ${p+d}, et ${p+d} = ${N} + ${p+d-N}.`,'bien');
  const fin=()=>{anim=0;K[e]=k+1;voir();if(fini())demande();else setTimeout(()=>{if(!anim&&K[e]===k+1&&!$('a-mot').classList.contains('faux'))demande()},900)};
  if(calme()){fin();return}let t0;const pas=t=>{t0??=t;const u=Math.min(1,(t-t0)/1500);if(u<1){voir(k+u);anim=requestAnimationFrame(pas)}else fin()};anim=requestAnimationFrame(pas)};
L.onclick=v=>{const g=v.target.closest('.n');if(g)essai(+g.dataset.i)};
L.onkeydown=v=>{const g=v.target.closest('.n');if(g&&(v.key==='Enter'||v.key===' ')){v.preventDefault();const i=g.dataset.i;essai(+i);L.querySelector(`[data-i="${i}"]`)?.focus({preventScroll:true})}};
$('a-tours').onclick=v=>{const b=v.target.closest('button');if(b)choisir(+b.dataset.i)};
$('a-aide').onclick=()=>{if(anim)return;const[N,d]=EX[e],p=K[e]*d%N;dire(p+d<N?`Calcule ${p} + ${d}.`:`${p} + ${d} = ${p+d}. Un tour complet, c’est ${N} dents : enlève ${N}.`,'presque')};
$('a-zero').onclick=()=>{K[e]=0;choisir(e)};$('a-suite').onclick=()=>e?vers('q2'):choisir(1);choisir(0)}

/* les boutons − et + des réglages */
document.querySelectorAll('.regl button').forEach(b=>{b.onclick=()=>{const r=$(b.dataset.r);r.value=+r.value+ +b.dataset.d;r.dispatchEvent(new Event('input'))}});

/* ---- question 2 : choisir de petites roues et les regarder rouler ; ou = l'angle parcouru */
{const C=$('g-plan'),X=C.getContext('2d'),RD=$('g-d'),RH=$('g-h'),Z=C.width*.375;let N=12,ou=0,film=0,attente=0;
const lire=()=>[N,+RD.value,RH.value/100],chemin=P=>{X.beginPath();P.forEach((p,i)=>X[i?'lineTo':'moveTo'](p[0]*Z,p[1]*Z))},disque=(x,y,r,c,b)=>{X.beginPath();X.arc(x,y,r,0,7);X.fillStyle=c;X.fill();if(b){X.strokeStyle=b;X.lineWidth=3;X.stroke()}};
const peindre=()=>{const[N,d,h]=lire(),q=tours(N,d),t=Math.min(ou,PI2*q),r=d/N,am=.42/N,n=Math.floor(t*N/d/PI2+1e-6),k=(N-d)/d,p=stylo(N,d,h,t);
  X.setTransform(1,0,0,1,0,0);X.fillStyle='#fff';X.fillRect(0,0,C.width,C.width);X.translate(C.width/2,C.width/2);X.lineJoin='round';
  disque(0,0,1.09*Z,'#e6ebf7');chemin(dente(1,N,am));X.closePath();X.fillStyle='#fff';X.fill();X.strokeStyle='#1e2a4a';X.lineWidth=4;X.stroke();
  const vu=new Set;for(let i=0;i<=n;i++)vu.add(i*d%N);X.textAlign='center';X.textBaseline='middle';const a=N>16?19:24;X.font=`${a*1.3}px "Patrick Hand",cursive`;
  for(let i=0;i<N;i++){const u=PI2*i/N,x=1.2*Z*Math.sin(u),y=-1.2*Z*Math.cos(u);disque(x,y,a,vu.has(i)?'#f3a79d':'#fff','#1e2a4a');X.fillStyle='#1e2a4a';X.fillText(i,x,y+1)}
  X.save();X.translate((1-r)*Math.sin(t)*Z,-(1-r)*Math.cos(t)*Z);X.rotate(-k*t);chemin(dente(r,d,am));X.closePath();X.fillStyle='rgba(157,189,242,.45)';X.fill();X.strokeStyle='#1746c4';X.lineWidth=4;X.stroke();X.beginPath();X.moveTo(0,0);X.lineTo(0,-r*h*Z);X.lineWidth=3;X.stroke();disque(0,0,8,'#1746c4');X.restore();
  if(t){chemin(courbe(N,d,h,0,t));X.strokeStyle='#d3202f';X.lineWidth=6;X.stroke()}disque(p[0]*Z,p[1]*Z,13,'#d3202f');
  $('g-dv').textContent=d+' dents';$('g-hv').textContent=h===1?'au bord':`à ${Math.round(h*100)} % du rayon`;$('g-compte').innerHTML=`Pétales : <b>${n}</b> &nbsp; Tours de l’anneau : <b>${Math.floor(t/PI2+1e-6)}</b>`;
  $('g-anneau').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===N))};
const arret=()=>{clearTimeout(attente);if(film){cancelAnimationFrame(film);film=0}$('g-film').textContent='▶ Tracer'};
const finir=()=>{const[N,d]=lire();arret();ou=PI2*tours(N,d);peindre();mot($('g-mot'),'La courbe est fermée : le stylo est revenu à son point de départ.','bien');juge()};
const tracer=()=>{arret();mot($('g-mot'),'');if(calme()){finir();return}const[N,d]=lire(),q=tours(N,d),dur=1000*Math.min(20,1.5+q*2);$('g-film').textContent='Voir la fin ▶▶';let t0;
  const pas=t=>{t0??=t;const u=(t-t0)/dur;if(u<1){ou=PI2*q*u;peindre();film=requestAnimationFrame(pas)}else finir()};ou=0;film=requestAnimationFrame(pas)};
const poser=()=>{arret();ou=0;mot($('g-mot'),'');peindre()},regler=()=>{poser();attente=setTimeout(tracer,700)};
RD.oninput=RH.oninput=regler;$('g-film').onclick=()=>film?finir():tracer();
$('g-anneau').onclick=e=>{const b=e.target.closest('button');if(b){N=+b.dataset.n;RD.max=N-2;regler()}};
/* les défis : l'anneau est donné, l'élève cherche la roue ; jugés quand la rosace est finie. p : pétales, q : tours possibles */
const DG=[{N:12,d:4,p:3,t:'Un triangle',i:'Il faut 3 pétales. Partage les 12 dents en 3 parts égales.',ok:'la courbe touche l’anneau 3 fois'},{N:16,d:4,p:4,t:'4 pétales',i:'Il faut 4 pétales. Partage les 16 dents en 4 parts égales.',ok:'la courbe touche l’anneau 4 fois'},{N:20,d:8,p:5,q:[2,3],t:'Une étoile',i:'Il faut 5 pétales, et des traits qui se croisent. À chaque pétale, le stylo saute une branche.',ok:'il y a 5 branches, et les traits se croisent'},{N:12,d:5,p:12,t:'Toutes les dents',i:'Les 12 dents de l’anneau doivent devenir rouges. Essaie plusieurs roues !',ok:'les 12 dents sont rouges'}],faits=new Set,dm=$('g-dmot');let df=-1;
const cartes=()=>{$('g-defis').innerHTML=DG.map((D,i)=>`<button data-i="${i}" aria-pressed="${i===df}" class="${faits.has(i)?'ok':''}">${mini(D.N,D.d,1)}Défi ${i+1} : ${D.t}${faits.has(i)?' ✓':''}</button>`).join('')};
function juge(){if(df<0||faits.has(df))return;const D=DG[df],[N,d]=lire(),p=petales(N,d),non=t=>{mot(dm,t,'presque');mot($('g-mot'),t,'presque')};
  if(N!==D.N)non(`Pour ce défi, garde l’anneau de ${D.N} dents.`);
  else if(p!==D.p)non(`Pas encore : la roue de ${d} dents donne ${p} pétales. Il en faut ${D.p}.`);
  else if(D.q&&!D.q.includes(tours(N,d)))non('Presque ! Il y a bien 5 pétales, mais les traits ne se croisent pas comme sur l’étoile.');
  else{faits.add(df);cartes();mot(dm,`Bravo ! Avec la roue de ${d} dents, ${D.ok}.`+(faits.size===DG.length?' Tu as réussi tous les défis !':''),'bien');mot($('g-mot'),`Défi ${df+1} réussi !`,'bien')}}
$('g-defis').onclick=e=>{const b=e.target.closest('button');if(!b)return;df=+b.dataset.i;cartes();if(faits.has(df)){mot(dm,'Défi déjà réussi.','bien');return}
  const D=DG[df];N=D.N;RD.max=N-2;RD.value=3;RH.value=100;poser();mot(dm,`Défi ${df+1} : ${D.i}`);mot($('g-mot'),`Défi ${df+1} : l’anneau a ${N} dents. Choisis la roue.`);vers('q2')};
cartes();$('g-suite').onclick=()=>vers('q3');poser();mot($('g-mot'),'Appuie sur « Tracer » : la roue va rouler dans l’anneau.');document.fonts?.ready.then(()=>{if(!film)peindre()})}

/* ---- question 3 : l'atelier, sans les roues : la rosace apparaît tout de suite */
const C=$('b-plan'),X=C.getContext('2d'),RD=$('b-d'),RH=$('b-h'),COUL=['#1746c4','#d3202f','#2c8a4b','#8a3fc0','#e0702a','#1a9aa8'];let N=96,coul=0,film=0,calques=[],defi=-1;
const Z=C.width*.46,lire=()=>({N,d:+RD.value,h:+RH.value/100,c:coul});
const trait=(P,c)=>{X.strokeStyle=c;X.lineWidth=3;X.lineJoin='round';X.beginPath();P.forEach((p,i)=>X[i?'lineTo':'moveTo'](p[0]*Z,p[1]*Z));X.stroke()};
const fond=()=>{X.setTransform(1,0,0,1,0,0);X.fillStyle='#fff';X.fillRect(0,0,C.width,C.width);X.translate(C.width/2,C.width/2);calques.forEach(q=>trait(q.P??=courbe(q.N,q.d,q.h),COUL[q.c]))};
/* t : la courbe s'arrête là, au stylo ; sans t, la rosace entière */
function peindre(t){const E=lire();fond();X.strokeStyle='#a9bae0';X.lineWidth=2;X.beginPath();X.arc(0,0,1.02*Z,0,7);X.stroke();trait(courbe(E.N,E.d,E.h,0,t),COUL[E.c]);
  if(t!==undefined){const p=stylo(E.N,E.d,E.h,t);X.fillStyle=COUL[E.c];X.beginPath();X.arc(p[0]*Z,p[1]*Z,9,0,7);X.fill()}
  $('b-dv').textContent=E.d+' dents';$('b-hv').textContent=E.h===1?'au bord':`à ${Math.round(E.h*100)} % du rayon`;
  $('b-coul').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.c===coul));$('b-anneau').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===N));$('b-vide').disabled=!calques.length}
const arret=()=>{if(film){cancelAnimationFrame(film);film=0}$('b-film').textContent='▶ Tracer'};
const regler=()=>{arret();mot($('b-mot'),'');peindre();juge()};
RD.oninput=RH.oninput=regler;
const anneau=n=>{N=n;RD.max=n-6};
$('b-anneau').onclick=v=>{const b=v.target.closest('button');if(b){anneau(+b.dataset.n);regler()}};
$('b-coul').innerHTML=COUL.map((c,i)=>`<button data-c="${i}" style="background:${c}" aria-label="Couleur ${i+1}"></button>`).join('');
$('b-coul').onclick=v=>{const b=v.target.closest('button');if(b){coul=+b.dataset.c;arret();peindre()}};
$('b-film').onclick=()=>{if(film){arret();peindre();return}if(calme()){peindre();return}const E=lire(),fin=PI2*tours(E.N,E.d),dur=1000*Math.min(14,2+tours(E.N,E.d)*.9);$('b-film').textContent='❚❚ Arrêter';mot($('b-mot'),'');let t0;
  const pas=t=>{t0??=t;const u=(t-t0)/dur;if(u<1){peindre(fin*u);film=requestAnimationFrame(pas)}else{arret();peindre()}};film=requestAnimationFrame(pas)};
$('b-plus').onclick=()=>{arret();if(calques.length>=8){mot($('b-mot'),'8 tracés, c’est le maximum.','presque');return}calques.push(lire());coul=(coul+1)%COUL.length;peindre();mot($('b-mot'),'Tracé gardé. Change la roue ou le stylo pour dessiner par-dessus.','bien')};
$('b-vide').onclick=()=>{arret();calques=[];peindre();mot($('b-mot'),'')};
const h=(u,v)=>u+Math.floor(Math.random()*(v-u+1));
$('b-hasard').onclick=()=>{let d;do d=h(15,N-10);while(petales(N,d)>48);RD.value=d;RH.value=5*h(8,20);coul=h(0,5);regler()};
$('b-image').onclick=()=>{arret();fond();trait(courbe(N,+RD.value,RH.value/100),COUL[coul]);C.toBlob(async k=>{peindre();const F=new File([k],'ma-rosace.png',{type:'image/png'});
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[F]})){try{await navigator.share({files:[F]})}catch{}return}
  const a=document.createElement('a');a.href=URL.createObjectURL(k);a.download='ma-rosace.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);mot($('b-mot'),'Image enregistrée dans tes téléchargements.','bien')})};
const DEFIS=[[64,1],[36,.8],[56,.7],[48,1]],gagnes=new Set,MINI=DEFIS.map(([d,s])=>mini(96,d,s)),but=i=>petales(96,DEFIS[i][0]),droit=i=>DEFIS[i][0]===48;
const defis=()=>{$('b-defis').innerHTML=DEFIS.map((_,i)=>`<button data-i="${i}" aria-pressed="${i===defi}" class="${gagnes.has(i)?'ok':''}">${MINI[i]}${gagnes.has(i)?(droit(i)?'Segment':but(i)+' pétales')+' ✓':`Défi ${i+1}`}</button>`).join('')};
function juge(){if(defi<0||gagnes.has(defi))return;const E=lire(),m=$('b-dmot'),p=petales(E.N,E.d);
  if(p===but(defi)&&(!droit(defi)||E.h===1)){gagnes.add(defi);defis();mot(m,(droit(defi)?`Bravo ! La roue de ${E.d} dents est deux fois plus petite que l’anneau : le stylo va tout droit !`:`Bravo ! La roue de ${E.d} dents donne ${p} pétales.`)+(gagnes.size===DEFIS.length?' Tu as réussi tous les défis !':''),'bien');mot($('b-mot'),`Défi ${defi+1} réussi !`,'bien')}
  else mot(m,droit(defi)?p===2?'Presque ! Où faut-il mettre le stylo ?':`Défi ${defi+1} : une courbe qui est un segment ! Elle ne touche l’anneau qu’en 2 endroits.`:`Défi ${defi+1} : compte les pétales du dessin. Avec ta roue, combien y en a-t-il ?`)}
$('b-defis').onclick=v=>{const b=v.target.closest('button');if(!b)return;defi=+b.dataset.i;defis();if(gagnes.has(defi)){mot($('b-dmot'),'Défi déjà réussi.','bien');return}
  calques=[];anneau(96);RD.value=20;RH.value=80;regler();mot($('b-mot'),`Défi ${defi+1} : trouve une roue.`);vers('q3')};
defis();peindre();

/* des questions qui s'ouvrent l'une après l'autre : un choix (c) ou un nombre (v) */
function etapes(boite,L,fin,i=0){if(i===L.length){fin();return}const E=L[i],d=document.createElement('div');d.className='etape';boite.append(d);
  d.innerHTML=`<h3>${E.h}</h3><p>${M(E.q)}</p>`+(E.c?`<div class="bar choix">${E.c.map((c,k)=>`<button data-k="${k}">${M(c[0])}</button>`).join('')}</div>`:`<form class="bar"><input type="text" inputmode="numeric" autocomplete="off" data-v="${E.v}" aria-label="ta réponse"><button>Vérifier</button></form>`)+'<p class="mot" role="status"></p>';
  const q=d.querySelector('.mot'),suite=()=>etapes(boite,L,fin,i+1);
  if(E.v){const I=[d.querySelector('input')];lever(I,q);d.querySelector('form').onsubmit=e=>{e.preventDefault();const r=juger(I);if(r==='bien'){d.querySelector('button').remove();mot(q,M(E.oui),'bien');suite()}else mot(q,r==='faux'?M(E.non):'Complète la case.',r==='faux'?'faux':'')};return}
  d.querySelector('.choix').onclick=e=>{const k=e.target.closest('button');if(!k||k.disabled)return;const c=E.c[k.dataset.k];if(!c[1]){k.classList.add('bad');mot(q,M(c[2]),'faux');return}
    d.querySelectorAll('button').forEach(j=>{j.disabled=true;j.classList.remove('bad')});k.classList.add('ok');mot(q,M(c[2]),'bien');suite()}}

/* ---- question 4 : la fraction irréductible */
$('c-fig').innerHTML=[24,64,36,60].map(d=>`<figure>${mini(96,d,.8)}<figcaption>Roue de ${d} dents</figcaption></figure>`).join('');
{const F=$('c-form'),I=[...F.querySelectorAll('input')],m=$('c-mot');lever(I,m);
$('c-aide').onclick=()=>mot(m,M('Pour simplifier {96|36}, divise par 12 en haut et en bas. Pour les autres, cherche le plus grand nombre qui divise les deux.'),'presque');
F.onsubmit=e=>{e.preventDefault();const r=juger(I);if(r==='faux')mot(m,'Non. Regarde les cases rouges : as-tu simplifié le plus possible ? As-tu compté toutes les pointes ?','faux');else if(r==='vide')mot(m,'Complète toutes les cases.');
  else{e.submitter?.remove();$('c-aide').hidden=true;mot(m,'Bravo ! Compare les colonnes du tableau.','bien');etapes($('c-etapes'),EC,()=>{})}}}
const EC=[{h:'a) Ta conjecture',q:'Quand la fraction est simplifiée le plus possible, que dit son numérateur, le nombre du haut ?',c:[['le nombre de pétales',1,'Juste ! Et le dénominateur donne le nombre de tours de l’anneau.'],['le nombre de tours',0,'Non. Regarde la roue de 36 dents : 8 en haut, 3 en bas, et 3 tours.'],['le nombre de dents',0,'Non. Le nombre de dents est dans la fraction de départ.']]},
 {h:'b) Prévois sans dessiner',q:'Avec l’anneau de 96 dents et une roue de 40 dents, combien y aura-t-il de pétales ?',v:'12',oui:'Juste ! {96|40} = {12|5} : 12 pétales et 5 tours. Vérifie avec ton spirographe !',non:'Non. Simplifie {96|40} le plus possible : 96 et 40 sont tous les deux divisibles par 8.'},
 {h:'c) Un défi impossible',q:'Peut-on dessiner une rosace à 7 pétales avec l’anneau de 96 dents ?',c:[['oui, avec une roue de 7 dents',0,'Non. {96|7} est déjà simplifiée : il y aurait 96 pétales !'],['non, jamais',1,'Juste ! Le numérateur simplifié est toujours un diviseur de 96, et 7 ne divise pas 96. Avec l’anneau de 105 dents, c’est possible : essaie !'],['oui, avec une très petite roue',0,'Non. Quand on simplifie {96|d}, le numérateur est toujours un diviseur de 96.']]}];

/* ---- question 5 : la démonstration */
const ED=[{h:'a) Quand la courbe se ferme-t-elle ?',q:'Après k pétales, la roue a avancé de k × d dents. Le stylo est revenu à son point de départ quand…',c:[['k × d = N',0,'Non. Dans l’exemple 1, la courbe se ferme après 3 × 8 = 24 dents, donc 2 × 12.'],['k × d est un multiple de N',1,'Juste ! La roue a fait un nombre entier de tours de l’anneau.'],['k = d',0,'Non. Dans l’exemple 1, la roue a 8 dents et il y a 3 pétales.']]},
 {h:'b) On simplifie',q:'On écrit N = p × g et d = q × g, où g est le plus grand diviseur commun. « k × d est un multiple de N » devient…',c:[['k × q est un multiple de p',1,'Juste ! On a divisé les deux nombres par g.'],['k × p est un multiple de q',0,'Non. k multiplie d, et d = q × g.'],['k est un multiple de q',0,'Non. Remplace d par q × g et N par p × g, puis divise par g.']]},
 {h:'c) p et q n’ont aucun diviseur commun, à part 1',q:'k × q est un multiple de p. Que peut-on dire de k ?',c:[['k est un multiple de q',0,'Non. Prends p = 3 et q = 2 : 2k est un multiple de 3 pour k = 3, 6, 9…'],['k est un multiple de p',1,'Juste ! C’est le théorème de Gauss : q n’apporte aucun des facteurs de p, donc c’est k qui les contient tous.'],['on ne sait rien',0,'Non. Prends p = 3 et q = 2 : 2k est un multiple de 3 pour k = 3, 6, 9…']]},
 {h:'d) Pétales et tours',q:'La courbe se ferme la première fois pour k = p. La roue a alors avancé de p × d = p × q × g dents. Combien cela fait-il de tours de l’anneau, qui a N = p × g dents ?',c:[['p tours',0,'Non. Divise p × q × g par p × g.'],['g tours',0,'Non. Divise p × q × g par p × g.'],['q tours',1,'Juste ! (p × q × g) ÷ (p × g) = q.']]}];
etapes($('d-etapes'),ED,()=>{$('d-demo').hidden=false});
if(calme()){$('t-fig').pauseAnimations();$('t-fig').setCurrentTime(1)}
/* pour les vérifications */
window.spiro={petales,tours,courbe,stylo};
}
