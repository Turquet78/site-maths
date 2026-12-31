/* tournesol.html (Turquet, décembre 2026) : la graine n est dans la direction n × a, à la distance √n du centre (Vogel, 1979).
   Direction 0 en haut, on tourne comme une montre. */
{
const RAD=Math.PI/180,OR=180*(3-Math.sqrt(5)),place=(n,a)=>[Math.sqrt(n)*Math.sin(n*a*RAD),-Math.sqrt(n)*Math.cos(n*a*RAD)],fleur=(N,a)=>Array.from({length:N},(_,i)=>place(i+1,a));
/* le plus petit écart entre deux graines */
const ecart=P=>{let d=1e9;for(let i=1;i<P.length;i++){const[x,y]=P[i];for(let j=0;j<i;j++){const u=x-P[j][0],v=y-P[j][1],w=u*u+v*v;if(w<d)d=w}}return Math.sqrt(d)};
/* les graines ont pour rayon r = écart/2 ; la part du disque de la fleur qu'elles couvrent */
const rempli=P=>{const r=ecart(P)/2;return{r,pc:100*P.length*r*r/(Math.sqrt(P.length)+r)**2}};
/* a en dixièmes de degré : le nombre de lignes sur lesquelles tombent les graines */
const lignes=a=>{const d=Math.round(a*10);return 3600/pgcd(3600,d)};

/* ---- question 1 : douze directions */
{const EX=[[90,4],[150,5]],L=$('a-jeu'),K=[0,0],m=$('a-mot');let e=0;const f3=v=>+v.toFixed(3),au=(t,r)=>[f3(r*Math.sin(t*RAD)),f3(-r*Math.cos(t*RAD))],fini=()=>K[e]===EX[e][1];
const voir=()=>{const[a]=EX[e],k=K[e],vu=new Set;let s='<circle r="1.02" fill="#fff" stroke="#a9bae0" stroke-width=".012"/>';
  for(let t=0;t<360;t+=30){const p=au(t,1.02);s+=`<path d="M0 0L${p}" stroke="#c9d5ef" stroke-width=".008"/>`}
  if(fini())for(let i=0;i<=120;i++){const p=au(i*a,.96*Math.sqrt(i/120));s+=`<circle cx="${p[0]}" cy="${p[1]}" r=".03" fill="#b06a1c"/>`}
  else for(let i=0;i<=k;i++){const p=au(i*a,.2+.12*i);s+=`<circle cx="${p[0]}" cy="${p[1]}" r=".062" fill="${i===k?'#d3202f':'#b06a1c'}"/><text x="${p[0]}" y="${p[1]}" font-size=".09" fill="#fff">${i}</text>`}
  for(let i=0;i<=(fini()?11:k);i++)vu.add(i*a%360);
  for(let t=0;t<360;t+=30){const p=au(t,1.21);s+=`<g class="n" data-t="${t}" tabindex="0" role="button" aria-label="Direction ${t} degrés"><circle cx="${p[0]}" cy="${p[1]}" r=".17" fill="#fff" fill-opacity="0"/><circle cx="${p[0]}" cy="${p[1]}" r=".125" fill="${vu.has(t)?'#f8dc7a':'#fff'}" stroke="${INK}" stroke-width=".012"/><text x="${p[0]}" y="${p[1]}" font-size=".105" fill="${INK}">${t}°</text></g>`}
  L.innerHTML=s;$('a-regle').innerHTML=`On tourne de <b>${a}°</b> à chaque graine.`;$('a-faits').textContent='Directions : '+Array.from({length:k+1},(_,i)=>i*a%360+'°').join(' → ');
  $('a-suite').hidden=!fini();$('a-suite').textContent=e?'Cherche le meilleur angle ↓':'Exemple 2 →';$('a-tours').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===e))};
const demande=(t='')=>{const[a]=EX[e],p=K[e]*a%360;if(fini())mot(m,t+(e?'On continue jusqu’à 120 graines : elles sont toutes sur <b>12 lignes</b>. C’est mieux, mais il reste du vide.':'On continue jusqu’à 120 graines : elles sont toutes sur <b>4 lignes</b>. Quel gâchis de place !'),'bien');
  else mot(m,t+`La graine ${K[e]} est à ${p}°. Où est la graine ${K[e]+1} ? Touche sa direction.`,t?'bien':'')};
const essai=t=>{if(fini())return;const[a]=EX[e],p=K[e]*a%360,q=p+a;if(t!==q%360){mot(m,q<360?`Non. Calcule ${p} + ${a}.`:`Non. ${p} + ${a} = ${q}. Au-delà de 360°, on a fait un tour : enlève 360.`,'faux');return}
  K[e]++;voir();demande(q<360?`Juste ! ${p} + ${a} = ${q}. `:`Juste ! ${p} + ${a} = ${q}, et ${q} − 360 = ${q-360}. `)};
L.onclick=v=>{const g=v.target.closest('.n');if(g)essai(+g.dataset.t)};L.onkeydown=v=>{const g=v.target.closest('.n');if(g&&(v.key==='Enter'||v.key===' ')){v.preventDefault();const t=g.dataset.t;essai(+t);L.querySelector(`[data-t="${t}"]`)?.focus()}};
const choisir=i=>{e=i;voir();demande()};$('a-tours').onclick=v=>{const b=v.target.closest('button');if(b)choisir(+b.dataset.i)};
$('a-suite').onclick=()=>e?vers('q2'):choisir(1);$('a-zero').onclick=()=>{K[e]=0;choisir(e)};choisir(0)}

/* ---- question 2 : l'atelier ; les pétales jaunes quand la fleur est bien remplie */
const SEUIL=55;
function peindre(C,P,r,k=P.length,petales=false){const X=C.getContext('2d'),W=C.width,R=Math.sqrt(P.length)+r,z=W*(petales?.36:.46)/R;X.setTransform(1,0,0,1,0,0);X.fillStyle='#fff';X.fillRect(0,0,W,W);X.translate(W/2,W/2);
  if(petales)for(const[c,d]of[['#e9b52c',0],['#f8d24a',.5]])for(let i=0;i<21;i++){X.save();X.rotate((i+d)*2*Math.PI/21);X.fillStyle=c;X.strokeStyle='#b8860b';X.lineWidth=2;X.beginPath();X.moveTo(-W*.045,-R*z*.96);X.quadraticCurveTo(-W*.05,-W*.45,0,-W*.485);X.quadraticCurveTo(W*.05,-W*.45,W*.045,-R*z*.96);X.fill();X.stroke();X.restore()}
  X.fillStyle='#fbf1dc';X.beginPath();X.arc(0,0,R*z,0,7);X.fill();X.fillStyle='#8a4f14';for(let i=0;i<k;i++){X.beginPath();X.arc(P[i][0]*z,P[i][1]*z,Math.max(1.5,r*z),0,7);X.fill()}}
{const C=$('b-plan'),RA=$('b-a'),RN=$('b-n'),m=$('b-mot'),dm=$('b-dmot'),DEF=[[4,90,'4 lignes','Pour 4 lignes, essaie un quart de tour.'],[5,72,'5 lignes','Pour 5 lignes, partage 360° en 5.'],[8,45,'8 lignes','Pour 8 lignes, partage 360° en 8. Il y a une autre réponse !'],[0,137.5,`${SEUIL}&nbsp;% remplie`,'Aucune ligne ne doit apparaître. Cherche entre 130° et 140°, puis avance de 0,1° en 0,1°.']],faits=new Set;let df=-1,stop=()=>{},film=false,E;
const calcul=()=>{const a=+RA.value,N=+RN.value,P=fleur(N,a),q=rempli(P);E={a,N,P,r:q.r,pc:Math.round(q.pc)}};
const voir=k=>peindre(C,E.P,E.r,k,E.pc>=SEUIL);
const montrer=()=>{arret();calcul();voir();$('b-av').textContent=virg(E.a)+'°';$('b-nv').textContent=E.N;$('b-jauge').value=E.pc;$('b-pc').textContent=E.pc+' %';const q=lignes(E.a);
  mot(m,E.pc>=SEUIL?'Magnifique ! La fleur est bien remplie.':q<=40?`Toutes les graines sont sur ${q} ligne${q>1?'s':''}.`:'',E.pc>=SEUIL?'bien':'');juge()};
const arret=()=>{stop();film=false;$('b-film').textContent='▶ Faire pousser'};
const pousser=()=>{arret();film=true;$('b-film').textContent='Voir la fin ▶▶';stop=animer(5000,u=>voir(Math.floor(u*u*E.N)+1),()=>{arret();voir()})};
function juge(){if(df<0||faits.has(df))return;const D=DEF[df],q=lignes(E.a),ok=D[0]?q===D[0]:E.pc>=SEUIL;
  if(ok){faits.add(df);cartes();const t=D[0]?`Bravo ! Avec ${virg(E.a)}°, les graines sont sur ${q} lignes.`:`Bravo ! Avec ${virg(E.a)}°, la fleur est remplie à ${E.pc} %. L’angle d’un vrai tournesol est très proche de 137,5°.`;mot(dm,t+(faits.size===DEF.length?' Tu as réussi tous les défis !':''),'bien');mot(m,`Défi ${df+1} réussi !`,'bien')}
  else if(D[0]&&q<=40)mot(dm,`Pas encore : avec ${virg(E.a)}°, il y a ${q} ligne${q>1?'s':''}. Il en faut ${D[0]}.`,'presque');
  else mot(dm,`Défi ${df+1} : ${D[3]}`)}
const image=D=>{const P=fleur(D[0]?90:150,D[0]?D[1]:OR),r=D[0]?.35:rempli(P).r,R=Math.sqrt(P.length)+1;return`<svg viewBox="${-R} ${-R} ${2*R} ${2*R}" aria-hidden="true"><circle r="${R*.97}" fill="#fbf1dc"/>${P.map(p=>`<circle cx="${p[0].toFixed(2)}" cy="${p[1].toFixed(2)}" r="${r.toFixed(2)}" fill="#8a4f14"/>`).join('')}</svg>`},IM=DEF.map(image);
const cartes=()=>{$('b-defis').innerHTML=DEF.map((D,i)=>`<button data-i="${i}" aria-pressed="${i===df}" class="${faits.has(i)?'ok':''}">${IM[i]}Défi ${i+1} : ${D[2]}${faits.has(i)?' ✓':''}</button>`).join('')};
$('b-defis').onclick=v=>{const b=v.target.closest('button');if(!b)return;df=+b.dataset.i;cartes();if(faits.has(df)){mot(dm,'Défi déjà réussi.','bien');return}RA.value=df===3?130:100;RN.value=300;montrer();mot(dm,`Défi ${df+1} : ${DEF[df][3]}`);mot(m,`Défi ${df+1} : ${DEF[df][3]}`);vers('q2')};
RA.oninput=RN.oninput=montrer;$('b-film').onclick=()=>{if(film){arret();voir()}else pousser()};
$('b-image').onclick=()=>{arret();voir();garderImage(C,'ma-fleur.png',m)};
cartes();montrer();mot(m,'Change l’angle et regarde la fleur.')}

/* ---- question 3 : relier de k en k */
{const C=$('s-plan'),X=C.getContext('2d'),N=400,P=fleur(N,OR),r=rempli(P).r,W=C.width,z=W*.47/(Math.sqrt(N)+r),B=$('s-k'),F=$('s-form'),I=[...F.querySelectorAll('input')],m=$('s-mot'),BON=['13','21','34'];
const relier=k=>{X.setTransform(1,0,0,1,0,0);X.fillStyle='#fff';X.fillRect(0,0,W,W);X.translate(W/2,W/2);X.fillStyle='#e3cfae';P.forEach(p=>{X.beginPath();X.arc(p[0]*z,p[1]*z,r*z,0,7);X.fill()});
  X.lineWidth=k?5:0;X.lineCap='round';for(let i=0;i<k;i++){X.strokeStyle=['#1746c4','#d3202f','#2e8b4a'][i%3];X.beginPath();for(let n=i;n<N;n+=k)X.lineTo(P[n][0]*z,P[n][1]*z);X.stroke()}
  B.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.k===k))};
B.onclick=v=>{const b=v.target.closest('button');if(b)relier(+b.dataset.k)};
I.forEach(i=>i.oninput=()=>{i.classList.remove('bad');mot(m,'')});
F.onsubmit=e=>{e.preventDefault();const V=I.map(i=>net(i.value));if(V.some(v=>!v)){mot(m,'Complète les trois cases.');return}
  I.forEach((i,j)=>{const ok=BON.includes(V[j])&&V.indexOf(V[j])===j;i.classList.remove('ok','bad');i.classList.add(ok?'ok':'bad');i.disabled=ok});
  if(I.every(i=>i.classList.contains('ok'))){e.submitter?.remove();mot(m,'Bravo ! Pour ces trois nombres, les graines reliées sont voisines. Pour les autres, les traits se mélangent.','bien');
    etapes($('s-etapes'),[{h:'a) Une suite célèbre',q:'Ces nombres font partie de la suite de Fibonacci : 1, 1, 2, 3, 5, 8, 13, 21, 34… Chaque nombre est la somme des deux précédents. Quel est le suivant ?',v:'55',oui:'Juste ! 21 + 34 = 55.',non:'Non. Ajoute les deux derniers nombres : 21 et 34.'},{h:'b) Encore un',q:'Et le nombre d’après ?',v:'89',oui:'Juste ! 34 + 55 = 89. Sur un vrai tournesol, on compte très souvent des nombres de Fibonacci : par exemple 34 spirales dans un sens et 55 dans l’autre.',non:'Non. Ajoute 34 et 55.'}])}
  else mot(m,'Non. Appuie sur chaque bouton : pour certains nombres, on voit de belles courbes qui ne se croisent pas.','faux')};relier(0)}

/* ---- question 4 : pourquoi pas une fraction de tour, puis l'angle d'or */
etapes($('d-etapes'),[{h:'a) Une fraction de tour',q:'Un angle de 135°, c’est {3|8} de tour. Sur combien de lignes les graines tombent-elles ?',v:'8',oui:'Juste ! C’est le dénominateur de la fraction irréductible.',non:'Non. Essaie 135° à la question 2, ou regarde bien la fraction.'},
 {h:'b) Pourquoi ?',q:'L’angle est {3|8} de tour. Après 8 graines, de combien a-t-on tourné ?',c:[['de 8 tours',0,'Non. Calcule 8 × {3|8}.'],['de 3 tours exactement',1,'Juste ! La graine 8 est donc dans la même direction que la graine 0, la graine 9 dans celle de la graine 1, et ainsi de suite.'],['de {1|8} de tour',0,'Non. Calcule 8 × {3|8}.']]},
 {h:'c) Que faut-il éviter ?',q:'Pour bien remplir la fleur, quel angle faut-il choisir ?',c:[['une fraction de tour très simple',0,'Non. Avec {1|4} de tour, il n’y a que 4 lignes.'],['un angle très petit',0,'Non. Essaie 1° ou 2° à la question 2 : les graines se suivent sur une spirale serrée.'],['un angle loin des fractions simples de tour',1,'Juste ! C’est là qu’intervient le nombre d’or.']]},
 {h:'d) L’angle d’or',q:'On coupe un tour complet en deux angles. Le grand est 360 ÷ 1,618 ≈ 222,5°, où 1,618 est le nombre d’or. Combien mesure le petit, à 0,1° près ?',v:'137,5',oui:'Juste ! 360 − 222,5 = 137,5. C’est l’angle de la fleur la mieux remplie.',non:'Non. Les deux angles font 360° en tout.'}],()=>{$('d-demo').hidden=false});

/* ---- question 5 : les trois distances ; tout est en degrés entiers, donc exact */
const arcs=(a,n)=>{const P=[...new Set(Array.from({length:n},(_,i)=>i*a%360))].sort((x,y)=>x-y),G=P.map((p,i)=>[p,(P[(i+1)%P.length]-p+360)%360||360]);return{P,G,L:[...new Set(G.map(g=>g[1]))].sort((x,y)=>x-y)}};
{const RA=$('e-a'),RN=$('e-n'),CO=['#1746c4','#e0762a','#2e8b4a'],pt=(t,r=1)=>[(r*Math.sin(t*RAD)).toFixed(4),(-r*Math.cos(t*RAD)).toFixed(4)];
const voir=()=>{const a=+RA.value,n=+RN.value,{P,G,L}=arcs(a,n);$('e-av').textContent=a+'°';$('e-nv').textContent=n;
  $('e-fig').innerHTML=G.map(([p,l])=>`<path d="${l===360?'M0 -1A1 1 0 1 1 0 1A1 1 0 1 1 0 -1':`M${pt(p)}A1 1 0 ${l>180?1:0} 1 ${pt(p+l)}`}" fill="none" stroke="${CO[L.indexOf(l)]}" stroke-width=".07"/>`).join('')+P.map(p=>`<path d="M0 0L${pt(p,.96)}" stroke="#c9d5ef" stroke-width=".008"/>`).join('')+P.map(p=>`<circle cx="${pt(p)[0]}" cy="${pt(p)[1]}" r=".045" fill="${INK}"/>`).join('');
  $('e-leg').innerHTML=L.map((l,i)=>`<li><i style="background:${CO[i]}"></i>${l}°</li>`).join('')+`<li><b>${L.length} longueur${L.length>1?'s':''} différente${L.length>1?'s':''}</b></li>`};
RA.oninput=RN.oninput=voir;voir();
etapes($('e-etapes'),[{h:'a) Ta conjecture',q:'Essaie beaucoup d’angles et de nombres de points. Combien de longueurs différentes peut-on obtenir, au maximum ?',c:[['2',0,'Non. Essaie 100° avec 5 points.'],['3',1,'Juste ! C’est le théorème des trois distances.'],['4',0,'Non. Personne n’en a jamais trouvé quatre : c’est démontré, c’est impossible.'],['autant qu’on veut',0,'Non. Ajoute des points : le nombre de couleurs ne dépasse jamais une certaine valeur.']]},
 {h:'b) Quand il y en a trois',q:'Avec 100° et 5 points, les longueurs sont 40°, 60° et 100°. Quel lien vois-tu entre elles ? Vérifie avec d’autres réglages.',c:[['la plus grande est le double de la plus petite',0,'Non. Le double de 40 est 80.'],['la plus grande est la somme des deux autres',1,'Juste ! 40 + 60 = 100, et c’est toujours vrai quand il y a trois longueurs.'],['il n’y a pas de lien',0,'Non. Calcule 40 + 60.']]}])}
/* pour les vérifications */
window.graines={fleur,rempli,lignes,arcs,OR};
}
