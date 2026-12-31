/* billard.html (Turquet, décembre 2026) : viser avec des rebonds, la boule à 45° sur une table p sur q, la preuve par dépliage,
   puis les trajectoires qui se referment sur un carré. Une trajectoire se calcule dépliée (une droite), puis se replie. */
{
const $=i=>document.getElementById(i),mot=(e,t,c='')=>{e.innerHTML=t;e.className='mot '+c},calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const plie=(u,L)=>{const r=((u%(2*L))+2*L)%(2*L);return r>L?2*L-r:r};
/* les instants t où la droite (x,y)+t(a,b) coupe un bord déplié, jusqu'à tmax, dans l'ordre */
function chocs(x,y,a,b,L,H,tmax){const R=[];for(const[p,d,M]of[[x,a,L],[y,b,H]]){if(Math.abs(d)<1e-9)continue;for(let k=d>0?Math.floor(p/M)+1:Math.ceil(p/M)-1;;k+=Math.sign(d)){const t=(k*M-p)/d;if(t>tmax)break;R.push(t)}}return R.sort((s,t)=>s-t)}
/* joue une ligne brisée P en ms millisecondes ; rend la fonction qui l'arrête */
function jouer(P,ms,dessin,fin){const D=[0];for(let i=1;i<P.length;i++)D.push(D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const T=D[D.length-1];let id=0;
  const a=s=>{const Q=[P[0]];let i=1;for(;i<P.length&&D[i]<=s;i++)Q.push(P[i]);if(i<P.length){const k=(s-D[i-1])/(D[i]-D[i-1]);Q.push([0,1].map(j=>P[i-1][j]+k*(P[i][j]-P[i-1][j])))}return Q};
  if(calme){dessin(P);fin();return()=>{}}
  const t0=performance.now(),pas=t=>{const s=Math.min(1,Math.max(0,(t-t0)/ms));dessin(a(s*T));if(s<1)id=requestAnimationFrame(pas);else fin()};id=requestAnimationFrame(pas);return()=>cancelAnimationFrame(id)}
const trait=(P,c='')=>`<path class="traj2 ${c}" d="M${P.map(p=>p.map(v=>v.toFixed(2)).join(' ')).join('L')}"/>`;
/* ---- question 1. i : le reflet de la cible donné par l'indice, r : les tables à montrer */
const N=[{b:[20,60],c:[100,50],k:1,i:[100,-50],r:[[0,-1]],v:'-6 -86 252 176'},{b:[30,55],c:[80,60],k:2,i:[160,-60],r:[[0,-1],[1,-1]],v:'-6 -86 252 176'},{b:[40,30],c:[60,50],k:3,i:[180,-110],r:[[0,-1],[1,-1],[1,-2]],v:'-6 -166 380 264'}];
const F=$('v-jeu'),C=$('v-cap'),vm=$('v-mot'),RAY=6,L=120,H=80;let n,cap,trace,aide,bouge,stop=()=>{},bille;
function voir(){const fini=n>=N.length,q=N[Math.min(n,N.length-1)],u=cap*Math.PI/180,g=30*(aide?1.5:1),p=bille||q.b;
  F.setAttribute('viewBox',aide&&!fini?q.v:'-6 -6 132 92');
  F.innerHTML=(aide&&!fini?q.r.map(([i,j])=>`<rect class="reflet" x="${i*L}" y="${j*H}" width="${L}" height="${H}"/>`).join('')+`<path class="droite" d="M${q.b}L${q.i}"/><circle class="cible im" cx="${q.i[0]}" cy="${q.i[1]}" r="${RAY}"/>`:'')
   +`<rect class="tapis" x="0" y="0" width="${L}" height="${H}"/><circle class="cible${fini?' touche':''}" cx="${q.c[0]}" cy="${q.c[1]}" r="${RAY}"/>`+trace
   +(fini||bouge?'':`<path class="fleche2" d="M${q.b}l${g*Math.cos(u)} ${-g*Math.sin(u)}"/><path class="tete2" transform="translate(${q.b[0]+g*Math.cos(u)} ${q.b[1]-g*Math.sin(u)}) rotate(${-cap})" d="M5 0L-1 -3V3Z"/>`)
   +`<circle class="boule" cx="${p[0]}" cy="${p[1]}" r="3.2"/>`;
  C.value=cap;$('v-but').innerHTML=fini?'Les trois tirs sont réussis.':`Avec exactement <b>${q.k}</b> rebond${q.k>1?'s':''}`;$('v-go').disabled=$('v-aide').disabled=C.disabled=fini||bouge;$('v-fin').hidden=!fini}
const regler=a=>{if(bouge||n>=N.length)return;cap=Math.round(((a+540)%360-180)*2)/2;trace='';bille=0;mot(vm,'');voir()};
$('v-go').onclick=()=>{if(bouge)return;const q=N[n],u=cap*Math.PI/180,a=Math.cos(u),b=-Math.sin(u),[x,y]=q.b,T=chocs(x,y,a,b,L,H,1500),pt=t=>[plie(x+a*t,L),plie(y+b*t,H)];
  /* la cible est touchée sur le segment j, donc après j rebonds */
  let touche=-1,t1=0;const B=[0,...T];for(let j=0;j<=q.k&&touche<0;j++){const P=pt(B[j]),Q=pt(B[j+1]),d=B[j+1]-B[j],s=((q.c[0]-P[0])*(Q[0]-P[0])+(q.c[1]-P[1])*(Q[1]-P[1]))/d;if(s>0&&s<d&&Math.hypot(P[0]+(Q[0]-P[0])*s/d-q.c[0],P[1]+(Q[1]-P[1])*s/d-q.c[1])<RAY){touche=j;t1=B[j]+s}}
  const ok=touche===q.k,fin=touche<0?B[q.k+1]:t1,P=[...B.filter(t=>t<fin),fin].map(pt);bouge=true;mot(vm,'');
  stop=jouer(P,350+fin*5,Q=>{bille=Q[Q.length-1];trace=trait(Q);voir()},()=>{bouge=false;trace=trait(P,ok?'':'rate');
    if(ok){n++;const f=n>=N.length;mot(vm,f?'Bravo ! Tu vises comme un champion.':`Bravo ! Maintenant, il faut ${N[n].k} rebonds.`,'bien');if(!f){aide=false;bille=0;trace='';cap=0}}
    else{bille=0;mot(vm,touche<0?'Raté. Change un peu la direction et recommence.':`Tu touches la cible après ${touche||'zéro'} rebond${touche>1?'s':''}. Il en faut ${q.k}.`,'faux')}voir()})};
$('v-aide').onclick=()=>{aide=true;trace='';bille=0;mot(vm,'On a retourné la table, comme dans un miroir. Vise le reflet de la cible, en suivant la droite orange.');voir()};
function neuf(){stop();n=0;cap=0;trace='';aide=bouge=false;bille=0;mot(vm,'Fais tourner la flèche orange.');voir()}
$('v-zero').onclick=neuf;C.oninput=()=>regler(+C.value);
const viser=e=>{if(n>=N.length)return;const m=new DOMPoint(e.clientX,e.clientY).matrixTransform(F.getScreenCTM().inverse()),[x,y]=N[n].b;if(Math.hypot(m.x-x,m.y-y)>4)regler(Math.atan2(y-m.y,m.x-x)*180/Math.PI)};
F.onpointerdown=e=>{F.setPointerCapture(e.pointerId);viser(e)};F.onpointermove=e=>{if(F.hasPointerCapture(e.pointerId))viser(e)};neuf();
/* ---- question 2 : la boule part du coin en bas à gauche */
const G=$('b-jeu');let arret=()=>{};
function lancer(p,q,anime){arret();const c=Math.min(140/p,80/q),W=p*c,K=q*c,g=(a,b)=>b?g(b,a%b):a,D=p*q/g(p,q),t=chocs(0,0,1,1,p,q,D-1e-6),P=[0,...t,D].map(s=>[plie(s,p)*c,K-plie(s,q)*c]);
  let fond=`<rect class="tapis" x="0" y="0" width="${W}" height="${K}"/><path class="quad" d="`;for(let i=1;i<p;i++)fond+=`M${i*c} 0V${K}`;for(let j=1;j<q;j++)fond+=`M0 ${j*c}H${W}`;fond+='"/>';G.setAttribute('viewBox',`-6 -6 ${W+12} ${K+12}`);
  const des=Q=>{const f=Q[Q.length-1];G.innerHTML=fond+trait(Q)+Q.slice(1,-1).map(r=>`<circle class="choc" cx="${r[0]}" cy="${r[1]}" r="2.6"/>`).join('')+`<circle class="coin" cx="0" cy="${K}" r="2.2"/><circle class="boule" cx="${f[0]}" cy="${f[1]}" r="3.2"/>`};
  $('b-form').querySelectorAll('.voir').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.p===p&&+b.dataset.q===q));
  if(anime)arret=jouer(P,Math.min(4500,220*D),des,()=>{});else des([P[0],P[0]])}
$('b-form').querySelectorAll('.voir').forEach(b=>b.onclick=()=>lancer(+b.dataset.p,+b.dataset.q,true));lancer(3,2);
{const F=$('b-form'),m=$('b-mot'),I=[...F.querySelectorAll('input')];for(const i of I)i.oninput=()=>{i.classList.remove('bad');mot(m,'')};
F.onsubmit=e=>{e.preventDefault();let faux=0,vide=0;for(const i of I){if(i.disabled)continue;const v=i.value.trim();if(!v){vide++;continue}const ok=/^\d+$/.test(v)&&+v===+i.dataset.v;i.classList.toggle('ok',ok);i.classList.toggle('bad',!ok);i.disabled=ok;if(!ok)faux++}
  if(faux)mot(m,'Regarde les cases rouges. Relance la boule et recompte.','faux');else if(vide)mot(m,'Il reste des cases à compléter.');else{mot(m,'Bravo ! Tous les nombres sont justes.','bien');$('b-fin').hidden=false;$('b-aide').disabled=true;F.querySelector('.plein').disabled=true}};
$('b-aide').onclick=()=>mot(m,'Touche ▶ à côté d’une table. Chaque point rouge est un rebond : compte-les.')}
/* ---- questions 3 et 4 : démonstrations par étapes */
const f=s=>'<span class="m">'+s.replace(/ /g,'\u00a0').replace(/[a-z]/g,l=>`<i class="x">${l}</i>`)+'</span>',fr=(a,b)=>`<span class="fr"><span>${f(a)}</span><span>${f(b)}</span></span>`;
const R2='<span class="rac" role="img" aria-label="racine de 2"><svg viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12L2.5 10.5L5.5 18.5L9.6 .8H10"/></svg><span>2</span></span>';
function etapes(p,Q,avant){let i=0;const m=$(p+'-mot'),K=$(p+'-choix'),poser=()=>{avant(i);$(p+'-q').innerHTML=`<h3>Étape ${i+1}</h3><p>${Q[i][0].replace(/ \?/g,'\u00a0?')}</p>`;K.innerHTML=Q[i].slice(1).map((c,n)=>`<button data-n="${n+1}">${c[0]}</button>`).join('')};
  K.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const c=Q[i][b.dataset.n];if(!c[1]){b.classList.add('bad');mot(m,'Non. '+c[2],'faux');return}
    mot(m,'Juste ! '+c[2],'bien');if(++i<Q.length){poser();K.firstChild.focus({preventScroll:true})}else{b.classList.add('ok');K.querySelectorAll('button').forEach(x=>x.disabled=true);avant(i);$(p+'-fin').hidden=false}};poser()}
etapes('c',[['À chaque rebond, on retourne la table au lieu de faire rebondir la boule. Que devient la trajectoire ?',['Un zigzag',0,'Les zigzags viennent des rebonds, et il n’y en a plus.'],['Une ligne droite',1,'La boule traverse les tables retournées sans tourner.'],['Un cercle',0,'Entre deux rebonds, la boule roule tout droit.']],
 [`La droite monte à 45°. Quand elle avance de ${f('n')} carreaux, elle monte de ${f('n')} carreaux. Quand arrive-t-elle dans un coin ?`,[`Quand ${f('n')} est un multiple de ${f('p')} et de ${f('q')}`,1,`Les coins sont tous les ${f('p')} carreaux en largeur et tous les ${f('q')} carreaux en hauteur.`],[`Quand ${f('n')} est un multiple de ${f('p')} seulement`,0,'Elle touche alors un bord vertical, mais pas forcément un coin.'],[`Quand ${f('n = p + q')}`,0,'Avec 3 et 2, regarde : au bout de 5 carreaux, il n’y a pas de coin.']],
 [`Les nombres ${f('p')} et ${f('q')} n’ont aucun diviseur commun, sauf 1. Quel est le plus petit ${f('n')} possible ?`,[f('p + q'),0,'5 n’est un multiple ni de 3, ni de 2.'],[f('pq'),1,'Pour 3 sur 2, c’est 6.'],[`Le plus grand de ${f('p')} et ${f('q')}`,0,'3 n’est pas un multiple de 2.']],
 [`La droite avance de ${f('pq')} carreaux. Il y a un bord vertical tous les ${f('p')} carreaux. Combien en coupe-t-elle avant l’arrivée ?`,[f('q'),0,'Le dernier passe par le coin d’arrivée : il ne compte pas.'],[f('p − 1'),0,`C’est le nombre de bords horizontaux. Calcule ${f('pq ÷ p')}.`],[f('q − 1'),1,`${f('pq ÷ p = q')}, et on enlève le dernier.`]],
 [`De même, elle coupe ${f('p − 1')} bords horizontaux. Combien y a-t-il de rebonds en tout ?`,[f('p + q − 2'),1,`${f('(q − 1) + (p − 1)')}.`],[f('pq − 2'),0,'On ajoute les deux nombres, on ne les multiplie pas.'],[f('p + q'),0,'N’oublie pas les deux « − 1 ».']]],
 i=>{let s='';for(let a=0;a<2;a++)for(let b=0;b<3;b++)s+=`<rect class="reflet" x="${a*30}" y="${40-b*20}" width="30" height="20"/>`;const V=i>3,Z=i>4;
  $('c-fig').innerHTML=s+'<rect class="tapis" style="stroke-width:1.4" x="0" y="40" width="30" height="20"/>'+(V?'<path style="stroke:var(--g);stroke-width:1.6" d="M30 0V60"/>':'')+(Z?'<path style="stroke:var(--r);stroke-width:1.6" d="M0 20H60M0 40H60"/>':'')
   +(i<1?'<path class="traj2" d="M0 60L20 40L30 50L20 60L0 40"/>':'<path class="droite" style="stroke-dasharray:none" d="M0 60L60 0"/>'+[[20,40],[30,30],[40,20]].map(p=>`<circle class="choc" cx="${p[0]}" cy="${p[1]}" r="1.9"/>`).join('')+'<circle class="coin" cx="60" cy="0" r="2"/>')+'<circle class="coin" cy="60" r="2"/>'});
const PE=[[1,1],[2,1],[3,2],[1,Math.SQRT2]],Dj=$('d-jeu');let halte=()=>{};
function pente(k,anime=true){halte();const[a,b]=PE[k],x=.45,y=.12,irr=k===3,T=irr?26:2,t=chocs(x,y,a,b,1,1,T-1e-9),P=[0,...t,T].map(s=>[plie(x+a*s,1)*100,100-plie(y+b*s,1)*100]);
  const des=Q=>{const f=Q[Q.length-1];Dj.innerHTML='<rect class="tapis" x="0" y="0" width="100" height="100"/>'+trait(Q,irr?'fin2':'')+`<circle class="boule" cx="${f[0]}" cy="${f[1]}" r="2.6"/><circle class="dep" cx="${P[0][0]}" cy="${P[0][1]}" r="2"/>`};
  $('d-pente').querySelectorAll('button').forEach((z,i)=>z.setAttribute('aria-pressed',i===k));mot($('d-dit'),'');
  const fin=()=>mot($('d-dit'),irr?`Après ${t.length} rebonds, la trajectoire n’est toujours pas refermée.`:`La trajectoire se referme après ${t.length} rebonds. Ensuite, la boule refait le même tour.`);
  if(anime)halte=jouer(P,irr?6000:1200+t.length*220,des,fin);else{des(P);fin()}}
$('d-pente').onclick=e=>{const b=e.target.closest('button');if(b)pente(+b.dataset.i)};pente(0,false);
etapes('e',[[`Le côté du carré vaut 1. On déplie la table. La boule revient au départ, dans la même direction, si elle a avancé de ${f('2a')} et monté de ${f('2b')}, avec ${f('a')} et ${f('b')} entiers. Quelle est alors la pente ?`,[fr('a','b'),0,'Pente = ce qui monte ÷ ce qui avance.'],[fr('b','a'),1,`${fr('2b','2a')} se simplifie par 2.`],[f('2b − 2a'),0,'Une pente est un quotient, pas une différence.']],
 [`Avec la pente ${R2}, la trajectoire peut-elle se refermer ?`,['Non, jamais',1,`${R2} est irrationnel : ce n’est pas une fraction de deux entiers.`],['Oui, après beaucoup de rebonds',0,`Il faudrait que ${R2} soit une fraction de deux entiers.`],['Oui, après 4 rebonds',0,'C’est le cas de la pente 1.']]],()=>{});
/* ---- la vidéo : YouTube n'est appelé qu'au clic, et elle se lit dans le cadre */
$('m-video').onclick=()=>{if($('m-video').querySelector('iframe'))return;const v=document.createElement('iframe');v.src='https://www.youtube-nocookie.com/embed/arMJuxnsP-0?autoplay=1&playsinline=1&rel=0';v.title='Vidéo : Maryam Mirzakhani';v.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';v.allowFullscreen=true;v.referrerPolicy='strict-origin-when-cross-origin';$('m-video').replaceChildren(v);v.focus()};
}
