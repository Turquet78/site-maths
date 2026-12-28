/* hanoi.html (Turquet, décembre 2026) : jouer, découvrir U(n+1) = 2U(n) + 1, la démontrer par un schéma */
{
const $=i=>document.getElementById(i),u=k=>`<span class="u"><i>U</i><sub>${k}</sub></span>`,MAX=5,CLE='hanoi-records';
const pl=(k,m)=>k+' '+m+(k>1?'s':''),mini=n=>2**n-1,X=[160,450,740],TEINTE=['#f6c945','#ee8548','#56b56f','#5b93e0','#a479d3'];
const mot=(e,t,c='')=>{e.innerHTML=t;e.className='mot '+c};
/* ---- question 1 : le jeu. pos[d] est le piquet du palet d (0 : le plus petit) */
let rec={};try{rec=JSON.parse(localStorage.getItem(CLE))||{}}catch(e){}
let n=1,pos=[],coups=0,pris=-1,fini=false;const J=$('h-jeu'),dire=(t,c)=>mot($('h-mot'),t,c);
const dessus=p=>pos.indexOf(p);   /* le plus petit palet du piquet, ou -1 */
const lieu=d=>{const b=pos.slice(d+1).filter(p=>p===pos[d]).length;return[X[pos[d]],330-44*b]};
function placer(xy){for(let d=0;d<n;d++){const g=J.querySelector(`[data-d="${d}"]`),q=d===pris?(xy||[X[pos[d]],62]):lieu(d);g.style.transform=`translate(${q[0]}px,${q[1]}px)`;g.classList.toggle('pris',d===pris)}
  $('h-coups').textContent=pl(coups,'coup')}
function valeurs(){$('h-vals').innerHTML=Array.from({length:MAX},(_,i)=>`<li>${u(i+1)} = <b>${rec[i+1]===mini(i+1)?mini(i+1):'?'}</b></li>`).join('');
  $('h-n').innerHTML=Array.from({length:MAX},(_,i)=>`<button data-n="${i+1}" aria-pressed="${i+1===n}" aria-label="${pl(i+1,'palet')}">${i+1}</button>`).join('')}
function ouvrir(k){n=k;pos=Array(n).fill(0);coups=0;pris=-1;fini=false;
  J.innerHTML='<path d="M30 354H870" stroke="var(--ink)" stroke-width="8" stroke-linecap="round"/>'+X.map((x,i)=>`<path d="M${x} 350V110" stroke="var(--ink)" stroke-width="8" stroke-linecap="round"/>`).join('')+
    Array.from({length:n},(_,i)=>n-1-i).map(d=>{const w=90+d*34;return`<g class="p" data-d="${d}"><rect x="${-w/2}" y="-20" width="${w}" height="40" rx="14" fill="${TEINTE[d]}" stroke="var(--ink)" stroke-width="3"/></g>`}).join('');
  $('h-suite').hidden=true;$('h-aide').disabled=false;placer();valeurs();dire(rec[n]===mini(n)?`Tu as déjà trouvé le minimum : ${pl(rec[n],'coup')}.`:'Touche un piquet pour prendre le palet du dessus, puis touche le piquet où le poser.')}
function poser(p){const d=pris;if(d<0)return;const t=dessus(p);
  if(p===pos[d]){pris=-1;placer();return}
  if(t>=0&&t<d){pris=-1;placer();dire('Impossible : on ne pose pas un palet sur un palet plus petit.','faux');return}
  pos[d]=p;pris=-1;coups++;placer();dire('');
  if(pos.every(q=>q===2)){fini=true;$('h-aide').disabled=true;const m=mini(n);
    if(!rec[n]||coups<rec[n]){rec[n]=coups;try{localStorage.setItem(CLE,JSON.stringify(rec))}catch(e){}}
    valeurs();if(coups===m){dire(`Bravo ! ${pl(coups,'coup')} : on ne peut pas faire moins.`,'bien');$('h-suite').hidden=false;$('h-suite').textContent=n<MAX?`Jouer avec ${n+1} palets →`:'Le prolongement ↓'}
    else dire(`Réussi en ${pl(coups,'coup')}. Mais on peut faire moins : recommence !`,'presque')}
  else if(pos.every(q=>q===1))dire('La tour est au milieu. Il faut l’amener à droite.')}
const prendre=p=>{const d=dessus(p);if(d<0)return false;pris=d;placer();return true};
const lire=e=>{const m=J.getScreenCTM().inverse();return[m.a*e.clientX+m.e,m.d*e.clientY+m.f]},piquet=x=>x<305?0:x<595?1:2;
let tire=null;
J.onpointerdown=e=>{if(fini||tire)return;const q=lire(e),p=piquet(q[0]);try{J.setPointerCapture(e.pointerId)}catch(x){}
  if(pris>=0){poser(p);return}
  if(prendre(p))tire={id:e.pointerId,q,loin:false}};
J.onpointermove=e=>{if(!tire||e.pointerId!==tire.id)return;const q=lire(e);if(!tire.loin&&Math.hypot(q[0]-tire.q[0],q[1]-tire.q[1])<16)return;tire.loin=true;J.classList.add('tire');placer(q)};
J.onpointerup=e=>{if(!tire||e.pointerId!==tire.id)return;const l=tire.loin;tire=null;J.classList.remove('tire');if(l)poser(piquet(lire(e)[0]))};
J.onpointercancel=()=>{if(tire){tire=null;pris=-1;J.classList.remove('tire');placer()}};
J.onkeydown=e=>{const p='123'.indexOf(e.key);if(p<0||e.key.length!==1||fini)return;e.preventDefault();if(pris<0)prendre(p);else poser(p)};
$('h-n').onclick=e=>{const k=+e.target.dataset.n;if(k){ouvrir(k);$('h-n').children[k-1].focus({preventScroll:true})}};
$('h-zero').onclick=()=>ouvrir(n);
$('h-suite').onclick=()=>{if(n<MAX)ouvrir(n+1);else $('q2').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
/* le meilleur coup depuis n'importe quelle position : du plus grand au plus petit, ce qui empêche le précédent d'avancer */
$('h-aide').onclick=()=>{let but=2,c=null;pris=-1;placer();for(let d=n-1;d>=0;d--)if(pos[d]!==but){c=[pos[d],but];but=3-pos[d]-but}
  const N=['de gauche','du milieu','de droite'];if(c)dire(`Prends le palet du piquet ${N[c[0]]} et pose-le sur le piquet ${N[c[1]]}.`)};
ouvrir(1);
/* ---- question 2 : l'élève essaie une formule, la page la teste sur les nombres trouvés */
const A=$('r-a'),B=$('r-b');
for(const i of[A,B])i.oninput=()=>{A.classList.remove('bad');B.classList.remove('bad');mot($('r-mot'),'')};
$('r-form').onsubmit=e=>{e.preventDefault();const a=A.value.trim(),b=B.value.trim(),m=$('r-mot'),L=$('r-tests');
  if(!/^\d+$/.test(a)||!/^\d+$/.test(b)){mot(m,'Écris un nombre entier dans chaque case.');(/^\d+$/.test(a)?B:A).focus();return}
  let t='',ok=true;for(let k=1;k<5&&ok;k++){const r=a*mini(k)+ +b;ok=r===mini(k+1);t+=`<li class="${ok?'bien':'faux'}">Pour n = ${k} : ${+a} × ${mini(k)} + ${+b} = ${r}${ok?` et ${u(k+1)} = ${r}. Juste.`:`, mais ${u(k+1)} = ${mini(k+1)}.`}</li>`}
  L.innerHTML=t;for(const i of[A,B]){i.classList.toggle('ok',ok);i.classList.toggle('bad',!ok);i.disabled=ok}
  if(ok){e.target.querySelector('button').hidden=true;mot(m,'Bravo ! La formule marche pour les 5 premiers nombres. Mais quelques essais ne prouvent rien : il faut la démontrer.','bien')}
  else mot(m,'Cette formule ne marche pas à chaque fois. Essaie d’autres nombres.','faux')};
/* ---- question 3 : le schéma. état : [piquet des n petits, piquet du grand] */
const schema=([s,g])=>{const w=190,x=i=>150+i*225;let r='<path d="M20 214H730" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/>'+[0,1,2].map(i=>`<path d="M${x(i)} 211V40" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/>`).join('');
  r+=`<rect x="${x(g)-w/2}" y="177" width="${w}" height="34" rx="11" fill="#e2604a" stroke="var(--ink)" stroke-width="3"/>`;
  const b=s===g?177:211;for(let i=0;i<3;i++){const l=150-i*32;r+=`<rect x="${x(s)-l/2}" y="${b-32*(i+1)}" width="${l}" height="32" rx="10" fill="#8fb8f0" stroke="var(--ink)" stroke-width="3"/>`}
  return r+`<text x="${x(s)}" y="${b-47}" text-anchor="middle" dominant-baseline="central" font-family="Patrick Hand,cursive" font-size="25" fill="var(--ink)">n palets</text>`};
const N=u('n'),ET=[
 {h:'a) Pour bouger le grand palet',q:'Le grand palet doit aller à droite. Où faut-il d’abord mettre les n petits palets ?',a:[0,0],z:[1,0],
  c:[['Tous à droite',0,'Non. Le grand palet ne peut pas se poser sur des petits : le piquet de droite doit être vide.'],['Tous au milieu',1,'Juste ! Le grand palet est libre, et le piquet de droite est vide.'],['Une partie de chaque côté',0,'Non. Le piquet de droite doit être vide.']]},
 {h:'b) Les n petits palets vont au milieu',q:'Combien de coups faut-il au minimum ?',a:[0,0],z:[1,0],
  c:[['n',0,'Non. Avec 2 palets, il faut 3 coups, pas 2.'],[N,1,`Juste ! C’est le jeu avec n palets : le grand palet ne gêne pas. Il faut ${N} coups.`],[u('n+1'),0,`Non. ${u('n+1')} compte les coups pour les n+1 palets.`]]},
 {h:'c) Le grand palet va à droite',q:'Combien de coups faut-il au minimum ?',a:[1,0],z:[1,2],c:[['1',1,'Juste ! Un seul coup suffit.'],['2',0,'Non. Le piquet de droite est vide : il y va directement.'],[N,0,'Non. On ne déplace qu’un seul palet.']]},
 {h:'d) Les n petits palets viennent sur le grand',q:'Combien de coups faut-il au minimum ?',a:[1,2],z:[2,2],c:[['1',0,'Non. On déplace un seul palet à la fois.'],[u('n+1'),0,'Non. Le grand palet ne bouge plus.'],[N,1,`Juste ! C’est encore le jeu avec n palets : ${N} coups.`]]}];
function etape(i){
  const d=document.createElement('div');d.className='etape';$('etapes').append(d);
  if(i===ET.length){
    d.innerHTML=`<h3>e) Compte tous les coups</h3><p>On ajoute les trois nombres de coups.</p><div class="formule">${u('n+1')} = ${N} + 1 + ${N}</div><form class="formule essai" style="margin-top:12px">${u('n+1')} = <input type="text" inputmode="numeric" autocomplete="off" data-v="2" aria-label="nombre qui multiplie U n"> × ${N} + <input type="text" inputmode="numeric" autocomplete="off" data-v="1" aria-label="nombre ajouté"> <button>Vérifier</button></form><p class="mot" role="status"></p>`;
    const I=[...d.querySelectorAll('input')],m=d.querySelector('.mot');I.forEach(k=>k.oninput=()=>{k.classList.remove('bad');mot(m,'')});
    d.querySelector('form').onsubmit=e=>{e.preventDefault();for(const k of I){const v=k.value.trim();k.classList.remove('ok','bad');if(v){const o=v===k.dataset.v;k.classList.add(o?'ok':'bad');k.disabled=o}}
      if(I.some(k=>k.classList.contains('bad')))mot(m,`Non. Combien de fois ${N} apparaît-il dans la ligne du dessus ?`,'faux');else if(I.some(k=>!k.value.trim()))mot(m,'Complète les deux cases.');
      else{d.querySelector('button').hidden=true;mot(m,'Bravo ! La formule est démontrée.','bien');$('demo').hidden=false}};
    return}
  const E=ET[i];d.innerHTML=`<h3>${E.h}</h3><p>${E.q}</p><svg viewBox="0 0 750 224" role="img" aria-label="${E.h.slice(3)}">${schema(E.a)}</svg><div class="bar choix">${E.c.map((c,k)=>`<button data-k="${k}">${c[0]}</button>`).join('')}</div><p class="mot" role="status"></p>`;
  d.querySelector('.choix').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const c=E.c[b.dataset.k],m=d.querySelector('.mot');
    if(!c[1]){b.classList.add('bad');mot(m,c[2],'faux');return}
    d.querySelectorAll('button').forEach(k=>{k.disabled=true;k.classList.remove('bad')});b.classList.add('ok');d.querySelector('svg').innerHTML=schema(E.z);mot(m,c[2],'bien');etape(i+1)};
}
etape(0);
}
