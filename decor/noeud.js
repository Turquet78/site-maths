/* courbe-noeud.html (Turquet, décembre 2026) : la courbe y² = x³ + x² tracée par une droite qui tourne autour de O,
   la formule de ses points, puis y² = x³ + ax² (nœud, pointe, point isolé). Unité du dessin : 20. */
{
const $=i=>document.getElementById(i),mot=(e,t,c='')=>{e.innerHTML=t;e.className='mot '+c};
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches,U=20;
const nb=v=>(Math.abs(v)<.005?0:v).toFixed(2).replace(/\.?0+$/,'').replace('.',',').replace('-','−'),X=l=>`<i class="x">${l}</i>`;
const P=(t,a=1)=>[(t*t-a)*U,-t*(t*t-a)*U],p2=q=>q.map(v=>v.toFixed(2)).join(' ');
const axes='<path class="axes" d="M-34 0H46M0 -56V56"/>',O='<circle class="pt" r="1.7"/><text x="9" y="4.4">O</text>';
const arc=(a,b,c=1)=>{let d='';for(let i=0;i<=80;i++)d+=(i?'L':'M')+p2(P(a+(b-a)*i/80,c));return d};
/* ---- question 1 : V[i] vaut 1 quand la pente −1,6 + 0,05 i a été vue */
const T=1.6,PAS=.05,NB=Math.round(2*T/PAS),F=$('n-fig'),C=$('n-t');let t,V,film=0;
const rang=t=>Math.round((t+T)/PAS);
function voir(){const[x,y]=P(t),L=Math.abs(t)>1.2?56/Math.abs(t):46;let d='';for(let i=0;i<NB;i++)if(V[i]&&V[i+1])d+=`M${p2(P(-T+i*PAS))}L${p2(P(-T+(i+.5)*PAS))}L${p2(P(-T+(i+1)*PAS))}`;
  F.innerHTML=axes+`<path class="dr" d="M${-L} ${t*L}L${L} ${-t*L}"/><path class="cb" d="${d}"/>`+O+`<circle class="pm" cx="${x}" cy="${y}" r="2.3"/><text x="${x+(x<0?-5:6)}" y="${y+(t*x<0?6:-3)}">M</text>`;
  C.value=t;$('n-val').innerHTML=`Pente : <b>${nb(t)}</b><br>M( ${nb(x/U)} ; ${nb(-y/U)} )`}
function aller(u,saut){u=Math.max(-T,Math.min(T,u));const a=rang(t),b=rang(u);if(saut)V[b]=1;else for(let i=Math.min(a,b);i<=Math.max(a,b);i++)V[i]=1;t=u;voir();
  const n=V.reduce((s,v)=>s+v,0);if(n>NB){if($('n-fin').hidden){mot($('n-mot'),'Bravo ! Toute la courbe est tracée.','bien');$('n-fin').hidden=false}}else mot($('n-mot'),n<4?'Fais glisser la droite, ou le curseur.':t>=T||t<=-T?'Tourne maintenant dans l’autre sens.':'Continue de tourner.')}
const stop=()=>{clearInterval(film);film=0;$('n-film').textContent='▶ Faire tourner'};
function neuf(){stop();t=.6;V=Array(NB+1).fill(0);$('n-fin').hidden=true;aller(.6)}
C.oninput=()=>{stop();aller(+C.value)};
const viser=e=>{const m=new DOMPoint(e.clientX,e.clientY).matrixTransform(F.getScreenCTM().inverse());if(Math.hypot(m.x,m.y)<5)return;const u=Math.abs(m.x)<.01?T*Math.sign(-m.y):-m.y/m.x,v=Math.max(-T,Math.min(T,u));aller(v,Math.abs(v-t)>1)};
F.onpointerdown=e=>{stop();F.setPointerCapture(e.pointerId);viser(e)};F.onpointermove=e=>{if(F.hasPointerCapture(e.pointerId))viser(e)};
$('n-film').onclick=()=>{if(film){stop();return}if(calme){aller(-T);aller(T);return}t=-T;V[0]=1;voir();$('n-film').textContent='❚❚ Pause';film=setInterval(()=>{aller(Math.round((t+PAS)*100)/100);if(t>=T)stop()},70)};
$('n-zero').onclick=neuf;neuf();
/* ---- démonstrations par étapes, comme dans transport.js */
function etapes(p,Q,avant,fin){let i=0;const m=$(p+'-mot'),K=$(p+'-choix');
  const poser=()=>{avant(i);$(p+'-q').innerHTML=`<h3>Étape ${i+1}</h3><p>${Q[i][0].replace(/ \?/g,'\u00a0?')}</p>`;K.innerHTML=Q[i].slice(1).map((c,n)=>`<button data-n="${n+1}">${c[0]}</button>`).join('')};
  K.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const c=Q[i][b.dataset.n];
    if(!c[1]){b.classList.add('bad');mot(m,'Non. '+c[2],'faux');return}
    mot(m,'Juste ! '+c[2],'bien');if(++i<Q.length){poser();K.firstChild.focus({preventScroll:true})}
    else{b.classList.add('ok');K.querySelectorAll('button').forEach(x=>x.disabled=true);avant(i);fin()}};
  poser()}
const f=s=>'<span class="m">'+s.replace(/ /g,'\u00a0').replace(/[a-z]/g,X)+'</span>';
etapes('b',[[`La droite passe par O et a pour pente ${X('t')}. Quelle est son équation ?`,[f('y = x + t'),0,`Avec ${f('x = 0')}, on trouverait ${f('y = t')} : elle ne passerait pas par O.`],[f('y = tx'),1,'C’est une fonction linéaire.'],[f('y = t'),0,'Cette droite est horizontale.']],
 [`Dans ${f('y² = x³ + x²')}, remplace ${X('y')} par ${f('tx')}. Qu’obtiens-tu ?`,[f('t²x² = x³ + x²'),1,`${f('(tx)² = t²x²')}.`],[f('tx² = x³ + x²'),0,`Le carré porte aussi sur ${X('t')}.`],[f('t²x = x³ + x²'),0,`Le carré porte aussi sur ${X('x')}.`]],
 [`M n’est pas en O, donc ${f('x ≠ 0')}. Divise les deux membres par ${f('x²')}.`,[f('t² = x³ + 1'),0,`${f('x³ ÷ x² = x')}.`],[f('t² = x'),0,`${f('x² ÷ x² = 1')}, et non 0.`],[f('t² = x + 1'),1,`${f('x³ ÷ x² = x')} et ${f('x² ÷ x² = 1')}.`]],
 [`Quelle est l’abscisse ${X('x')} de M ?`,[f('x = t² + 1'),0,'Le 1 change de côté : on le soustrait.'],[f('x = t² − 1'),1,'On soustrait 1 aux deux membres.'],[f('x = t − 1'),0,`Il faut garder le carré de ${X('t')}.`]],
 [`Et son ordonnée ${X('y')} ?`,[f('y = t(t² − 1)'),1,`On remplace ${X('x')} dans ${f('y = tx')}.`],[f('y = t² − 1'),0,`C’est ${X('x')}. Utilise ${f('y = tx')}.`],[f('y = t³ − 1'),0,`${X('t')} multiplie toute la parenthèse.`]]],
 i=>{const u=1.35,[x,y]=P(u);$('n-form').innerHTML=axes+`<path class="cb" d="${arc(-T,T)}"/><path class="dr" d="M-34 ${34*u}L46 ${-46*u}"/>`+(i>3?`<path class="dr" stroke-dasharray="2 1.6" d="M${x} ${y}V0${i>4?`M${x} ${y}H0`:''}"/><text x="${x}" y="6" class="tx">x</text>`:'')+(i>4?`<text x="-4" y="${y}">y</text>`:'')+O+`<circle class="pm" cx="${x}" cy="${y}" r="2.3"/><text x="${x+7}" y="${y+2}">M</text>`},
 ()=>{$('b-fin').hidden=false});
/* ---- question 3 */
{const D=$('d-form'),I=[...D.querySelectorAll('input')],m=$('d-mot');for(const x of I)x.oninput=()=>{x.classList.remove('bad');mot(m,'')};
D.onsubmit=e=>{e.preventDefault();let faux=0,vide=0;for(const x of I){if(x.disabled)continue;const v=x.value.trim();if(!v){vide++;continue}const ok=/^\d+$/.test(v)&&+v===+x.dataset.v;x.classList.toggle('ok',ok);x.classList.toggle('bad',!ok);x.disabled=ok;if(!ok)faux++}
  if(faux)mot(m,'Regarde les cases rouges. Tu peux utiliser l’indice.','faux');else if(vide)mot(m,'Il reste des cases à compléter.');else{mot(m,'Bravo ! Tu as trouvé trois nouveaux points de la courbe.','bien');$('d-fin').hidden=false;$('d-aide').disabled=true;D.querySelector('.plein').disabled=true}};
$('d-aide').onclick=()=>mot(m,`Pour la pente 2 : ${f('x = 2² − 1 = 3')}, puis ${f('y = 2 × 3 = 6')}. Fais pareil avec la pente 3.`)}
/* ---- question 4 */
const A=$('n-a');function forme(){const a=Math.round(A.value*10)/10,G=$('n-forme');
  /* les deux droites qui touchent la courbe en O, quand il y en a */
  const r=a>=0?Math.sqrt(a):-1,L=22,dr=r<0?'':[r,-r].map(s=>{const k=L/Math.hypot(1,s);return`M${-k} ${s*k}L${k} ${-s*k}`}).join('');
  G.innerHTML=axes+`<path class="dr" stroke-dasharray="2 1.6" d="${dr}"/><path class="cb" d="${arc(-1.9,1.9,a)}"/><circle class="pt" r="1.7"/><text x="-4.5" y="12">O</text>`;
  $('n-aval').innerHTML=`${X('a')} = <b>${nb(a)}</b>`;mot($('n-amot'),a>0?'La courbe se croise en O : c’est un <b>nœud</b>.':a<0?'O est tout seul, loin du reste : c’est un <b>point isolé</b>.':'La courbe fait une <b>pointe</b> en O.')}
A.oninput=forme;
etapes('c',[[`Le même calcul qu’à la question 2 donne ${f('t² = x + a')}. Quand M arrive-t-il en O ?`,[f('t² = a'),1,`En O, ${f('x = 0')}.`],[f('t = a'),0,`Garde le carré : remplace ${X('x')} par 0.`],[f('t² = −a'),0,`Remplace ${X('x')} par 0 dans ${f('t² = x + a')}.`]],
 [`Si ${f('a > 0')}, combien de pentes ${X('t')} vérifient ${f('t² = a')} ?`,['Aucune',0,`Essaie avec ${f('a = 1')}.`],['Une seule',0,`Avec ${f('a = 1')}, il y a 1, mais aussi −1.`],['Deux',1,`${f('√a')} et ${f('−√a')} : la courbe passe deux fois par O.`]],
 [`Si ${f('a < 0')}, combien de pentes ${X('t')} vérifient ${f('t² = a')} ?`,['Aucune',1,'Un carré n’est jamais négatif : la courbe évite O.'],['Une seule',0,'Quel nombre a un carré négatif ?'],['Deux',0,'Quel nombre a un carré négatif ?']]],
 i=>{A.value=[1,1,-.6,0][i];forme()},()=>{$('c-fin').hidden=false});
}
