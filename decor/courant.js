/* courant.html (Turquet, décembre 2026) : bateau 5 km/h, courant 3 km/h vers la droite ; en 1 h on atteint le cercle de rayon 5
   centré 3 km à droite du départ. Unité du dessin : 10 pour 1 km. */
{
const $=i=>document.getElementById(i),mot=(e,t,c='')=>{e.innerHTML=t;e.className='mot '+c},calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---- question 1 */
const B=[[60,-40],[0,-40],[-10,30]],F=$('k-lac'),C=$('k-cap'),V=50,W=30;let cap,n,faits,trace,img=0,aide,pos;
const vec=()=>[V*Math.cos(cap*Math.PI/180),-V*Math.sin(cap*Math.PI/180)];
let eau='<rect class="eau" x="-40" y="-58" width="140" height="116"/>';for(let y=-50;y<=50;y+=20)for(let x=-34+(y+50)%40/2;x<95;x+=34)eau+=`<path class="vague" d="M${x} ${y}h8m-2 -1.8l2 1.8l-2 1.8"/>`;
function voir(){const[x,y]=vec(),fini=n>=B.length,p=pos||[0,0];
  F.innerHTML=eau+(fini?'<circle class="sans" r="50"/><circle class="avecc" cx="30" r="50"/>':'')
   +B.map((b,i)=>`<circle class="bouee${faits[i]?' fait':i===n?' but':''}" cx="${b[0]}" cy="${b[1]}" r="4"/><text x="${b[0]}" y="${b[1]}">${i+1}</text>`).join('')
   +(aide&&!fini?`<path class="pousse" d="M${B[n][0]-W} ${B[n][1]}H${B[n][0]-5}"/><circle class="capt" cx="${B[n][0]-W}" cy="${B[n][1]}" r="1.8"/>`:'')
   +trace+(fini?'':`<path class="cap" d="M0 0L${x} ${y}"/><path class="capt" transform="translate(${x} ${y}) rotate(${-cap})" d="M3 0L-3 -2.6V2.6Z"/>`)
   +`<circle class="dep" r="1.8"/><path class="coque" transform="translate(${p}) rotate(${-cap})" d="M7 0Q3 -3.4 -5 -3V3Q3 3.4 7 0Z"/>`;
  C.value=cap;$('k-but').innerHTML=fini?'Les trois bouées sont atteintes.':`Bouée <b>${n+1}</b>`;$('k-go').disabled=$('k-aide').disabled=fini||!!img;C.disabled=fini||!!img;$('k-fin').hidden=!fini}
function regler(a){if(img||n>=B.length)return;cap=Math.round((a+540)%360-180);pos=0;trace='';mot($('k-mot'),'');voir()}
function arriver(p){img=0;const b=B[n],ok=Math.hypot(p[0]-b[0],p[1]-b[1])<4;trace=`<path class="route-b${ok?'':' rate'}" d="M0 0L${p}"/>`;pos=p;
  if(ok){faits[n++]=1;aide=0;mot($('k-mot'),n<B.length?`Bravo ! Vise maintenant la bouée ${n+1}.`:'Bravo ! Tu sais naviguer dans le courant.','bien')}
  else mot($('k-mot'),`Raté : tu arrives trop à ${p[0]>b[0]?'droite':'gauche'}. Change la direction et repars.`,'faux');voir()}
$('k-go').onclick=()=>{if(img)return;const[x,y]=vec(),fin=[x+W,y];if(calme){arriver(fin);return}
  const t0=performance.now(),pas=t=>{const s=Math.min(1,Math.max(0,(t-t0)/1300));if(s>=1){arriver(fin);return}pos=[fin[0]*s,fin[1]*s];trace=`<path class="route-b" d="M0 0L${pos}"/>`;img=requestAnimationFrame(pas);voir()};mot($('k-mot'),'');img=requestAnimationFrame(pas);voir()};
$('k-aide').onclick=()=>{aide=1;pos=0;trace='';mot($('k-mot'),'En 1 h, le courant te pousse de 3 km vers la droite. Vise le point orange, 3 km à gauche de la bouée.');voir()};
function neuf(){cancelAnimationFrame(img);img=0;cap=90;n=0;faits=[];trace='';aide=0;pos=0;mot($('k-mot'),'Fais tourner la flèche orange.');voir()}
$('k-zero').onclick=neuf;C.oninput=()=>regler(+C.value);
const viser=e=>{const m=new DOMPoint(e.clientX,e.clientY).matrixTransform(F.getScreenCTM().inverse());if(Math.hypot(m.x,m.y)>4)regler(Math.atan2(-m.y,m.x)*180/Math.PI)};
F.onpointerdown=e=>{F.setPointerCapture(e.pointerId);viser(e)};F.onpointermove=e=>{if(F.hasPointerCapture(e.pointerId))viser(e)};neuf();
/* ---- questions 2 et 4 : une case juste bleue, une fausse rouge, une vide ne rougit pas */
function cases(q,fini,aide){const F=$(q+'-form'),m=$(q+'-mot'),I=[...F.querySelectorAll('input')];
  for(const i of I)i.oninput=()=>{i.classList.remove('bad');mot(m,'')};
  F.onsubmit=e=>{e.preventDefault();let faux=0,vide=0;
    for(const i of I){if(i.disabled)continue;const v=i.value.trim();if(!v){vide++;continue}const ok=/^\d+$/.test(v)&&+v===+i.dataset.v;i.classList.toggle('ok',ok);i.classList.toggle('bad',!ok);i.disabled=ok;if(!ok)faux++}
    if(faux)mot(m,'Regarde les cases rouges. Tu peux utiliser l’indice.','faux');else if(vide)mot(m,'Il reste des cases à compléter.');
    else{mot(m,fini,'bien');$(q+'-fin').hidden=false;$(q+'-aide').disabled=true;F.querySelector('.plein').disabled=true}};
  $(q+'-aide').onclick=()=>mot(m,aide)}
cases('b','Bravo ! L’aller dure 1 h, mais le retour dure 4 h.','À l’aller, le courant aide : 5 + 3. Au retour, il freine : 5 − 3. Ensuite, durée = distance ÷ vitesse.');
cases('d','Bravo ! C’est le théorème de Pythagore.','Pour la première ligne : 5² − 3² = 25 − 9 = 16, et 16 est le carré de 4. Fais pareil avec 10² − 6².');
/* ---- question 3 */
const f=s=>'<span class="m">'+s.replace(/ /g,'\u00a0').replace(/[a-z]/g,l=>`<i class="x">${l}</i>`)+'</span>',q=(a,b)=>`<span class="fr"><span>${f(a)}</span><span>${f(b)}</span></span>`;
const Q=[['À l’aller, le courant aide le bateau. Combien de temps dure l’aller ?',[q('d','v + w'),1,'Durée = distance ÷ vitesse, et les vitesses s’ajoutent.'],[q('d','v − w'),0,'C’est la durée du retour, contre le courant.'],[q('v + w','d'),0,'Durée = distance ÷ vitesse, et non l’inverse.']],
 [`On ajoute ${q('d','v + w')} et ${q('d','v − w')}. Quel dénominateur commun choisir ?`,[f('2v'),0,'On n’ajoute pas les dénominateurs : on les multiplie.'],[f('v² + w²'),0,`Développe ${f('(v + w)(v − w)')}.`],[f('v² − w²'),1,`${f('(v + w)(v − w) = v² − w²')}.`]],
 [`Le numérateur est ${f('d(v − w) + d(v + w)')}. À quoi est-il égal ?`,[f('2dw'),0,`${f('−dw')} et ${f('+dw')} s’annulent.`],[f('2dv'),1,`${f('dv − dw + dv + dw = 2dv')}.`],[f('d²v'),0,`Développe : ${f('dv − dw + dv + dw')}.`]],
 [`Sans courant, la durée est ${q('2d','v')} = ${q('2dv','v²')}. Compare avec ${q('2dv','v² − w²')}.`,[`${q('2dv','v² − w²')} est plus grand`,1,'Même numérateur, mais un dénominateur positif plus petit : la fraction est plus grande.'],['Les deux sont égaux',0,`${f('w')} n’est pas nul : les dénominateurs sont différents.`],[`${q('2dv','v² − w²')} est plus petit`,0,'Avec un dénominateur plus petit, on partage en moins de parts : chaque part est plus grande.']]];
{let i=0;const m=$('c-mot'),K=$('c-choix'),poser=()=>{$('c-q').innerHTML=`<h3>Étape ${i+1}</h3><p>${Q[i][0].replace(/ \?/g,'\u00a0?')}</p>`;K.innerHTML=Q[i].slice(1).map((c,n)=>`<button data-n="${n+1}">${c[0]}</button>`).join('')};
K.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const c=Q[i][b.dataset.n];if(!c[1]){b.classList.add('bad');mot(m,'Non. '+c[2],'faux');return}
  mot(m,'Juste ! '+c[2],'bien');if(++i<Q.length){poser();K.firstChild.focus({preventScroll:true})}else{b.classList.add('ok');K.querySelectorAll('button').forEach(x=>x.disabled=true);$('c-fin').hidden=false}};poser()}
}
