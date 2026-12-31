/* tortue.html (Turquet, décembre 2026) : répéter n fois « avancer, puis tourner à droite de a degrés ».
   360/a = p/q irréductible : p côtés, q tours. La tortue part vers le haut. */
{
const cotes=a=>360/pgcd(360,a),RAD=Math.PI/180,COUL=['#1746c4','#d3202f','#2e8b4a','#8a3fc7','#e0762a','#1b9aa8'];
/* les sommets : le pas numéro k vaut 100 + g × k */
const chemin=(n,a,g=0)=>{const P=[[0,0]];let x=0,y=0;for(let k=0;k<n;k++){const t=k*a*RAD,l=100+g*k;x+=l*Math.sin(t);y-=l*Math.cos(t);P.push([x,y])}return P};
const cadre=P=>{const X=P.map(p=>p[0]),Y=P.map(p=>p[1]),x=Math.min(...X),y=Math.min(...Y),w=Math.max(...X)-x,h=Math.max(...Y)-y;return{x:x+w/2,y:y+h/2,t:Math.max(w,h,60)}};
/* la figure après s répétitions (s peut être un nombre à virgule : 70 % du temps pour avancer, 30 % pour tourner) */
function dessiner(C,{n,a,g=0,c=COUL[0],angle=false},s=n,tortue=true){const X=C.getContext('2d'),W=C.width,P=chemin(n,a,g),B=cadre(P),z=W*(angle?.56:.8)/B.t,k=Math.min(n,Math.floor(s)),r=s-k,av=Math.min(1,r/.7),to=Math.max(0,(r-.7)/.3);
  const T=p=>[W/2+(p[0]-B.x)*z,W/2+(p[1]-B.y)*z];X.setTransform(1,0,0,1,0,0);X.fillStyle='#fff';X.fillRect(0,0,W,W);X.lineJoin=X.lineCap='round';
  const Q=P.slice(0,k+1);if(k<n&&av>0)Q.push([0,1].map(i=>P[k][i]+(P[k+1][i]-P[k][i])*av));const fin=T(Q[Q.length-1]);
  /* le premier virage : le prolongement en pointillés et l'angle */
  if(angle&&(s>=.7)){const o=T(P[1]),L=W*.15,v=s>=1?a:a*to;X.strokeStyle='#5b5870';X.lineWidth=4;X.setLineDash([12,12]);X.beginPath();X.moveTo(...o);X.lineTo(o[0],o[1]-L);X.stroke();X.setLineDash([]);
    X.strokeStyle='#b23c20';X.lineWidth=6;X.beginPath();X.arc(...o,L*.55,-Math.PI/2,-Math.PI/2+v*RAD);X.stroke();if(s>=1){const m=a/2*RAD;X.fillStyle='#b23c20';X.font='700 46px "Patrick Hand",cursive';X.textAlign='center';X.textBaseline='middle';X.fillText(a+'°',o[0]+L*Math.sin(m),o[1]-L*Math.cos(m))}}
  X.strokeStyle=c;X.lineWidth=n>60?4:7;X.beginPath();Q.forEach((p,i)=>X[i?'lineTo':'moveTo'](...T(p)));X.stroke();
  if(!tortue)return;X.save();X.translate(...fin);X.rotate((k*a+to*a)*RAD);const e=W/900*(angle?1.25:1);X.scale(e,e);
  X.fillStyle='#8fd0a6';X.strokeStyle=INK;X.lineWidth=3;const o=(x,y,rx,ry,t=0)=>{X.beginPath();X.ellipse(x,y,rx,ry,t,0,7);X.fill();X.stroke()};
  o(-17,-14,6,11,-.9);o(17,-14,6,11,.9);o(-16,17,6,10,.8);o(16,17,6,10,-.8);o(0,-30,9,11);X.fillStyle='#2e8b4a';o(0,2,19,23);X.beginPath();X.moveTo(-9,-6);X.lineTo(9,-6);X.lineTo(11,10);X.lineTo(0,17);X.lineTo(-11,10);X.closePath();X.stroke();X.restore()}
const mini=(a,n=cotes(a))=>{const P=chemin(n,a),B=cadre(P),r=B.t*.58;return`<svg viewBox="${B.x-r} ${B.y-r} ${2*r} ${2*r}" aria-hidden="true"><path d="M${P.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="#1746c4" stroke-width="${r*.024}" stroke-linejoin="round"/></svg>`};
const duree=n=>1000*Math.min(12,Math.max(2,n*.55));

/* ---- question 1 : le carré, le triangle, le pentagone */
{const EX=[['carré',4,90,'Un carré a 4 côtés et 4 angles droits.'],['triangle équilatéral',3,120,'Les angles du triangle font 60°, mais la tortue ne tourne pas de 60°. Regarde les pointillés : elle tourne du reste de l’angle plat, 180 − 60.'],['pentagone régulier',5,72,'En faisant tout le tour du pentagone, la tortue fait un tour complet : 360° en 5 virages égaux.']],C=$('a-plan'),I=[$('a-n'),$('a-a')],m=$('a-mot'),faits=new Set;let e=0,stop=()=>{};
const consigne=()=>mot(m,`Complète le programme pour dessiner un <b>${EX[e][0]}</b>.`);
const choisir=i=>{stop();e=i;const f=faits.has(i);I.forEach((x,j)=>{x.value=f?EX[i][j+1]:'';x.classList.remove('bad');x.classList.toggle('ok',f)});$('a-suite').hidden=true;$('a-ex').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i));dessiner(C,{n:1,a:0},0);consigne()};
I.forEach(x=>x.oninput=()=>{x.classList.remove('bad','ok');mot(m,'')});
const verdict=(n,a)=>{const[nom,N,A]=EX[e],k=cotes(a);I[0].classList.add(n===N?'ok':'bad');I[1].classList.add(a===A?'ok':'bad');
  if(n===N&&a===A){faits.add(e);const s=$('a-suite');s.hidden=false;s.textContent=e<2?'Figure suivante →':'Crée tes figures ↓';mot(m,`Bravo ! Voilà un ${nom}. La tortue a tourné en tout de ${N} × ${A} = 360°.`,'bien')}
  else if(a===A)mot(m,n<N?'L’angle est juste, mais la figure n’est pas fermée.':`L’angle est juste, mais la tortue repasse sur ses traits : ${N} répétitions suffisent.`,'faux');
  else if(e===1&&a===60)mot(m,'Non. La tortue a tourné de 60° par rapport aux pointillés. À l’intérieur, l’angle fait donc 180 − 60 = 120° : c’est trop grand.','faux');
  else mot(m,`Non. Ce n’est pas un ${nom} : avec ${a}°, ${k>60?'il faudrait énormément de côtés':`il faut ${k} côtés`} pour fermer la figure.`,'faux')};
$('a-form').onsubmit=v=>{v.preventDefault();const L=I.map(x=>net(x.value));if(L.some(x=>!x)){mot(m,'Complète les deux cases.');return}const[n,a]=L.map(x=>/^\d+$/.test(x)?+x:NaN);
  if(!(n>=1&&n<=100)||!(a>=1&&a<=359)){mot(m,'Écris des nombres entiers : entre 1 et 100 pour les répétitions, entre 1 et 359 pour l’angle.','faux');return}
  stop();mot(m,'');I.forEach(x=>x.classList.remove('ok','bad'));const F={n,a,angle:true};stop=animer(duree(n),u=>dessiner(C,F,u*n),()=>{dessiner(C,F);verdict(n,a)})};
$('a-aide').onclick=()=>mot(m,EX[e][3],'presque');$('a-suite').onclick=()=>e<2?choisir(e+1):vers('q2');
$('a-ex').onclick=v=>{const b=v.target.closest('button');if(b)choisir(+b.dataset.i)};choisir(0)}

/* ---- question 2 : l'atelier et les défis */
{const C=$('b-plan'),R=['b-a','b-n','b-g'].map($),DEF=[['Hexagone',60,'Un hexagone a 6 côtés. En tout, la tortue tourne de 360°.'],['Octogone',45,'Un octogone a 8 côtés. En tout, la tortue tourne de 360°.'],['Étoile à 5 branches',144,'Cette fois, la tortue fait 2 tours sur elle-même : 720° en 5 virages.'],['Étoile à 8 branches',135,'Cette fois, la tortue fait 3 tours sur elle-même, en 8 virages.']],faits=new Set,m=$('b-mot'),dm=$('b-dmot');let coul=0,df=-1,stop=()=>{},film=false,attente=0;
const lire=()=>({a:+R[0].value,n:+R[1].value,g:+R[2].value,c:COUL[coul]});
const code=()=>{const{a,n,g}=lire();$('p-code').textContent=`from turtle import *\nspeed(0)\nfor i in range(${n}):\n    forward(100${g?` + ${g}*i`:''})\n    right(${a})\ndone()`};
const dire=()=>{const F=lire();$('b-av').textContent=F.a+'°';$('b-nv').textContent=F.n+' fois';$('b-gv').textContent=F.g+(F.g>1?' pas':' pas');code()};
const arret=()=>{clearTimeout(attente);stop();film=false;$('b-film').textContent='▶ Dessiner'};
const finir=()=>{arret();dessiner(C,lire());juge()};
const tracer=()=>{arret();mot(m,'');const F=lire();film=true;$('b-film').textContent='Voir la fin ▶▶';stop=animer(duree(F.n),u=>dessiner(C,F,u*F.n),finir)};
const poser=()=>{arret();mot(m,'');dire();dessiner(C,lire(),0)},regler=()=>{poser();attente=setTimeout(tracer,700)};
function juge(){const{a,n,g}=lire(),k=cotes(a);if(df<0||faits.has(df)){if(!g)mot(m,n>=k?`La figure est fermée. Elle a ${k} côtés.`:'La figure n’est pas fermée.',n>=k?'bien':'');return}
  const[nom,A]=DEF[df],N=cotes(A),non=t=>{mot(m,t,'presque');mot(dm,t,'presque')};
  if(g)non('Pour ce défi, le pas ne doit pas grandir : mets 0.');
  else if(a===A&&n>=N){faits.add(df);cartes();mot(m,`Défi ${df+1} réussi !`,'bien');mot(dm,`Bravo ! Avec ${A}°, la tortue tourne en tout de ${N} × ${A} = ${N*A}°.`+(faits.size===DEF.length?' Tu as réussi tous les défis !':''),'bien')}
  else if(a===A)non('L’angle est bon, mais la figure n’est pas fermée : répète plus de fois.');
  else if(k===N)non(A>90?`Presque ! Il y a bien ${N} côtés, mais les traits ne se croisent pas. La tortue doit tourner plus.`:'Presque ! Il y a bien le bon nombre de côtés, mais les traits se croisent. La tortue doit tourner moins.');
  else non(`Pas encore : avec ${a}°, il faut ${k} côtés pour fermer la figure. Il en faut ${N}.`)}
const cartes=()=>{$('b-defis').innerHTML=DEF.map((D,i)=>`<button data-i="${i}" aria-pressed="${i===df}" class="${faits.has(i)?'ok':''}">${mini(D[1])}Défi ${i+1} : ${D[0]}${faits.has(i)?' ✓':''}</button>`).join('')};
$('b-defis').onclick=v=>{const b=v.target.closest('button');if(!b)return;df=+b.dataset.i;cartes();if(faits.has(df)){mot(dm,'Défi déjà réussi.','bien');return}R[0].value=100;R[1].value=12;R[2].value=0;poser();mot(dm,`Défi ${df+1} : ${DEF[df][2]}`);mot(m,`Défi ${df+1} : ${DEF[df][2]}`);vers('q2')};
R.forEach(r=>r.oninput=regler);$('b-film').onclick=()=>film?finir():tracer();
$('b-coul').innerHTML=COUL.map((c,i)=>`<button data-c="${i}" style="background:${c}" aria-pressed="${!i}" aria-label="Couleur ${i+1}"></button>`).join('');
$('b-coul').onclick=v=>{const b=v.target.closest('button');if(!b)return;coul=+b.dataset.c;$('b-coul').querySelectorAll('button').forEach(k=>k.setAttribute('aria-pressed',k===b));finir()};
const BEAU=[[91,60,6],[121,60,6],[144,5,0],[160,9,0],[100,18,0],[170,36,0],[73,70,4],[89,80,4],[150,12,0],[145,72,0],[168,15,0],[61,90,3],[179,90,4]];let h=0;
$('b-hasard').onclick=()=>{let i;do i=Math.floor(Math.random()*BEAU.length);while(i===h);h=i;BEAU[i].forEach((v,j)=>{R[j].value=v});coul=Math.floor(Math.random()*6);$('b-coul').querySelectorAll('button').forEach((k,j)=>k.setAttribute('aria-pressed',j===coul));dire();tracer()};
$('b-image').onclick=()=>{arret();dessiner(C,lire(),undefined,false);garderImage(C,'ma-tortue.png',m);dessiner(C,lire())};
cartes();poser();mot(m,'Appuie sur « Dessiner » : la tortue va partir.')}

/* ---- question 3 : l'angle total */
{const L=[90,72,144,135],F=$('c-form'),c=(v,t)=>`<input type="text" inputmode="numeric" autocomplete="off" data-v="${v}" aria-label="${t}">`;
$('c-fig').innerHTML=L.map(a=>`<figure>${mini(a)}<figcaption>La tortue tourne de ${a}°</figcaption></figure>`).join('');
F.innerHTML=`<table class="etapes"><thead><tr><th scope="col">Angle</th><th scope="col">Côtés</th><th scope="col">Angle total</th><th scope="col">Tours complets</th></tr></thead><tbody>${L.map(a=>{const k=cotes(a);return`<tr><th scope="row">${a}°</th><td>${c(k,`nombre de côtés avec ${a} degrés`)}</td><td>${c(k*a,`angle total avec ${a} degrés`)}°</td><td>${c(k*a/360,`nombre de tours avec ${a} degrés`)}</td></tr>`}).join('')}</tbody></table><div class="bar"><button class="plein">Vérifier</button><button type="button" id="c-aide">Indice</button></div><p class="mot" id="c-mot" role="status"></p>`;
const I=[...F.querySelectorAll('input')],m=$('c-mot');lever(I,m);
$('c-aide').onclick=()=>mot(m,'Compte les côtés sur le dessin. Angle total = angle × nombre de côtés. Un tour complet, c’est 360°.','presque');
F.onsubmit=e=>{e.preventDefault();const r=juger(I);if(r==='faux')mot(m,'Non. Regarde les cases rouges. L’angle total est l’angle multiplié par le nombre de côtés.','faux');else if(r==='vide')mot(m,'Complète toutes les cases.');
  else{e.submitter?.remove();$('c-aide').hidden=true;mot(m,'Bravo ! Regarde bien la colonne « Angle total ».','bien');etapes($('c-etapes'),EC)}}}
const EC=[{h:'a) Ta conjecture',q:'Quand la figure se ferme, que peut-on dire de l’angle total ?',c:[['il vaut toujours 360°',0,'Non. Pour l’étoile à 5 branches, on a trouvé 720°.'],['c’est un multiple de 360°',1,'Juste ! La tortue a fait un nombre entier de tours sur elle-même.'],['on ne peut rien dire',0,'Non. Regarde la dernière colonne : ce sont toujours des nombres entiers.']]},
 {h:'b) Prévois sans dessiner',q:'La tortue tourne de 40° à chaque fois. Combien la figure a-t-elle de côtés ?',v:'9',oui:'Juste ! 9 × 40 = 360. Vérifie avec ta tortue !',non:'Non. Cherche combien de fois il faut 40° pour faire un tour complet.'},
 {h:'c) Une étoile',q:'La tortue tourne de 160° à chaque fois. Combien l’étoile a-t-elle de branches ?',v:'9',oui:'Juste ! 9 × 160 = 1 440 = 4 × 360 : 9 branches et 4 tours.',non:'Non. Cherche le premier multiple de 160 qui est aussi un multiple de 360 : 160, 320, 480…'},
 {h:'d) Un défi impossible',q:'L’angle est un nombre entier de degrés. La tortue peut-elle dessiner une figure fermée à 7 côtés égaux ?',c:[['oui, avec 51°',0,'Non. 7 × 51 = 357 : la figure ne se ferme pas, il manque 3°.'],['oui, une étoile',0,'Non. Il faudrait que 7 × a soit un multiple de 360, sans que a le soit.'],['non, jamais',1,'Juste ! Pour que 7 × a soit un multiple de 360, il faut que a soit lui-même un multiple de 360, car 7 ne divise pas 360.']]}];

/* ---- question 4 : la démonstration */
etapes($('d-etapes'),[{h:'a) Après k répétitions',q:'La tortue tourne de a degrés à chaque fois. De combien a-t-elle tourné après k répétitions ?',c:[['k + a',0,'Non. Après 2 répétitions, elle a tourné de a + a = 2 × a.'],['k × a',1,'Juste !'],['{360|k}',0,'Non. Cette formule ne dépend pas de a : elle n’est vraie que pour les polygones sans croisement.']]},
 {h:'b) Quand la figure se ferme-t-elle ?',q:'La tortue doit regarder à nouveau dans la direction du départ. Il faut donc que…',c:[['k × a = 360',0,'Non. Pour l’étoile à 5 branches, k × a = 720.'],['k × a soit un multiple de 360',1,'Juste ! Et dans ce cas, elle est aussi revenue à son point de départ : la démonstration le dira.'],['k = a',0,'Non. Pour le carré, k = 4 et a = 90.']]},
 {h:'c) On simplifie',q:'Avec a = 144, on écrit {360|144} = {5|2}. Que donne le numérateur, 5 ?',c:[['le nombre de côtés',1,'Juste ! Et le dénominateur, 2, est le nombre de tours.'],['le nombre de tours',0,'Non. L’étoile à 5 branches demande 2 tours.'],['l’angle',0,'Non. L’angle est 144°.']]},
 {h:'d) À toi',q:'La tortue tourne de 100°. Simplifie {360|100}, puis donne le nombre de côtés.',v:'18',oui:'Juste ! {360|100} = {18|5} : 18 côtés et 5 tours.',non:'Non. 360 et 100 sont tous les deux divisibles par 20.'}],()=>{$('d-demo').hidden=false});

/* ---- question 5 : Python */
{const F=$('p-form'),I=[...F.querySelectorAll('input')],m=$('p-mot');lever(I,m);F.onsubmit=e=>{e.preventDefault();const r=juger(I);
  if(r==='faux')mot(m,'Non. Il faut 8 côtés, et 360 ÷ 8 degrés à chaque virage.','faux');else if(r==='vide')mot(m,'Complète les deux cases.');else{e.submitter?.remove();mot(m,'Bravo ! Ce programme dessine un octogone régulier.','bien')}};
$('p-copie').onclick=async()=>{try{await navigator.clipboard.writeText($('p-code').textContent);mot($('p-cmot'),'Programme copié.','bien')}catch{const s=getSelection();s.selectAllChildren($('p-code'));mot($('p-cmot'),'Le programme est sélectionné : copie-le.')}}}
/* pour les vérifications */
window.tortue={cotes,chemin};
}
