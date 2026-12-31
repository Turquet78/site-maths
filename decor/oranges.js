/* oranges.html (Turquet, décembre 2026) : 12 pièces dans une boîte prévue pour 9 (la pièce tenue glisse contre les autres), les deux densités,
   au plus 6 pièces autour d'une pièce, puis la boule du milieu qui sort de la boîte en dimension 10. */
{
const $=i=>document.getElementById(i),mot=(e,t,c='')=>{e.innerHTML=t;e.className='mot '+c};
/* ---- question 1. La boîte mesure 73 sur 75, une pièce 20 de diamètre : 3 × 3 en rangées droites, 4 rangées de 3 décalées */
const F=$('w-jeu'),wm=$('w-mot'),R=10,L=73,H=75,MAX=12,JEU=.6;
const PLACES=[0,1,2,3].flatMap(j=>[0,1,2].map(i=>[10.5+i*21+(j%2?10.2:0),H-10.5-j*18]));
let P,aide,tenue=-1,gagne;
const borne=(v,M)=>Math.min(M-R,Math.max(R,v));
/* la pièce k, posée en (x, y), glisse contre les autres jusqu'à ne plus en chevaucher ; à défaut de place, elle reste où on l'a mise */
function poser1(k,x,y){let a=x=borne(x,L),b=y=borne(y,H),pire=9;for(let n=0;n<60&&pire>.01;n++){pire=0;P.forEach((q,i)=>{if(i===k)return;let dx=a-q[0],dy=b-q[1],d=Math.hypot(dx,dy);if(d<1e-6){dx=.01;dy=.02;d=Math.hypot(dx,dy)}const c=2*R-d;if(c>0){pire=Math.max(pire,c);a+=dx*c/d;b+=dy*c/d}});a=borne(a,L);b=borne(b,H)}
  P[k]=P.some((q,i)=>i!==k&&Math.hypot(a-q[0],b-q[1])<2*R-JEU/2)||Math.hypot(a-x,b-y)>R*1.3?[x,y]:[a,b]}
const serre=()=>P.map((p,i)=>P.some((q,j)=>i!==j&&Math.hypot(p[0]-q[0],p[1]-q[1])<2*R-JEU));
function voir(){const S=serre();F.innerHTML=`<rect class="boite" x="-1" y="-1" width="${L+2}" height="${H+2}" rx="1.5"/>`+P.map((p,i)=>`<circle class="piece${gagne?' gagne':S[i]?' trop':''}" data-i="${i}" cx="${p[0].toFixed(2)}" cy="${p[1].toFixed(2)}" r="${R}"/>`).join('')+(aide&&!gagne?PLACES.map(p=>`<circle class="place" cx="${p[0]}" cy="${p[1]}" r="9.4"/>`).join(''):'');
  $('w-nb').textContent=P.length;$('w-plus').disabled=gagne||P.length>=MAX;$('w-aide').disabled=gagne;$('w-fin').hidden=!gagne}
function juger(){if(tenue>=0||gagne)return;const mal=serre().includes(true);
  if(mal)mot(wm,'Les pièces rouges se chevauchent. Fais de la place en déplaçant les pièces.','faux');
  else if(P.length>=MAX){gagne=true;mot(wm,'Bravo ! Les 12 pièces tiennent dans la boîte.','bien')}
  else mot(wm,'Ça tient ! Ajoute une pièce.','bien');voir()}
$('w-plus').onclick=()=>{if(P.length>=MAX||gagne)return;let m=[0,0],best=-1;for(let x=R;x<=L-R;x+=1.7)for(let y=R;y<=H-R;y+=1.7){const d=Math.min(...P.map(p=>Math.hypot(p[0]-x,p[1]-y)));if(d>best+1e-6){best=d;m=[x,y]}}P.push(m);poser1(P.length-1,...m);juger()};
$('w-aide').onclick=()=>{aide=true;mot(wm,'Décale une rangée sur deux. Glisse chaque pièce dans un rond en pointillés, en commençant par le bas.');voir()};
function neuf(){P=[0,1,2].flatMap(j=>[0,1,2].map(i=>[10+20*i,H-10-20*j]));aide=gagne=false;tenue=-1;mot(wm,'Les 9 pièces sont bien rangées. Il reste de la place perdue.');voir()}
$('w-zero').onclick=neuf;
const ou=e=>{const m=new DOMPoint(e.clientX,e.clientY).matrixTransform(F.getScreenCTM().inverse());return[m.x,m.y]};let dec=[0,0];
F.onpointerdown=e=>{if(gagne)return;const[x,y]=ou(e);let i=-1,d=R+2;P.forEach((p,k)=>{const h=Math.hypot(p[0]-x,p[1]-y);if(h<d){d=h;i=k}});if(i<0)return;tenue=i;dec=[P[i][0]-x,P[i][1]-y];F.setPointerCapture(e.pointerId);mot(wm,'');voir()};
F.onpointermove=e=>{if(tenue<0)return;const[x,y]=ou(e);poser1(tenue,x+dec[0],y+dec[1]);voir()};
const lacher=()=>{if(tenue<0)return;const p=P[tenue];if(aide){const q=PLACES.find(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<7);if(q){/* la pièce prend la place ; celle qui l'occupait déjà file vers une place libre */
    p[0]=q[0];p[1]=q[1];P.forEach((r,k)=>{if(k===tenue||Math.hypot(r[0]-q[0],r[1]-q[1])>=8)return;const l=PLACES.filter(s=>!P.some((t,n)=>n!==k&&Math.hypot(t[0]-s[0],t[1]-s[1])<8)).sort((a,b)=>Math.hypot(a[0]-r[0],a[1]-r[1])-Math.hypot(b[0]-r[0],b[1]-r[1]))[0];if(l){r[0]=l[0];r[1]=l[1]}})}}
  tenue=-1;juger()};F.onpointerup=F.onpointercancel=lacher;neuf();
/* ---- question 2 : chaque case accepte un nombre entre data-a et data-b, ou une fraction */
{const f=$('d2-form'),m=$('d2-mot'),I=[...f.querySelectorAll('input')];for(const i of I)i.oninput=()=>{i.classList.remove('bad');mot(m,'')};
const nb=t=>{t=t.replace(/\s/g,'').replace(/,/g,'.');const k=t.match(/^(\d*\.?\d+)\/(\d*\.?\d+)$/);return k?k[1]/k[2]:/^\d*\.?\d+$/.test(t)?+t:NaN};
f.onsubmit=e=>{e.preventDefault();let faux=0,vide=0;for(const i of I){if(i.disabled)continue;if(!i.value.trim()){vide++;continue}const v=nb(i.value),ok=v>=+i.dataset.a&&v<=+i.dataset.b;i.classList.toggle('ok',ok);i.classList.toggle('bad',!ok);i.disabled=ok;if(!ok)faux++}
  if(faux)mot(m,'Regarde les cases rouges et recommence.','faux');else if(vide)mot(m,'Il reste des cases à compléter.');else{mot(m,'Bravo ! Tous les nombres sont justes.','bien');$('d2-fin').hidden=false;$('d2-aide').disabled=f.querySelector('.plein').disabled=true}};
$('d2-aide').onclick=()=>mot(m,'La part couverte, c’est l’aire des pièces divisée par l’aire de la figure, puis multipliée par 100. Un angle de 60°, c’est un sixième de tour.')}
/* ---- questions 3 et 4 : démonstrations par étapes */
const x=s=>`<span class="m">${s.replace(/ /g,'\u00a0').replace(/[a-z]/g,l=>`<i class="x">${l}</i>`)}</span>`,rac='<span class="rac" role="img" aria-label="racine de n"><svg viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12L2.5 10.5L5.5 18.5L9.6 .8H10"/></svg><span>'+x('n')+'</span></span>';
function etapes(p,Q,avant){let i=0;const m=$(p+'-mot'),K=$(p+'-choix'),poser=()=>{avant(i);$(p+'-q').innerHTML=`<h3>Étape ${i+1}</h3><p>${Q[i][0].replace(/ \?/g,'\u00a0?')}</p>`;K.innerHTML=Q[i].slice(1).map((c,n)=>`<button data-n="${n+1}">${c[0]}</button>`).join('')};
  K.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const c=Q[i][b.dataset.n];if(!c[1]){b.classList.add('bad');mot(m,'Non. '+c[2],'faux');return}
    mot(m,'Juste ! '+c[2],'bien');if(++i<Q.length){poser();K.firstChild.focus({preventScroll:true})}else{b.classList.add('ok');K.querySelectorAll('button').forEach(z=>z.disabled=true);avant(i);$(p+'-fin').hidden=false}};poser()}
const pt=(a,r=2)=>[r*Math.cos(a*Math.PI/180),-r*Math.sin(a*Math.PI/180)],co=(p,k='')=>`<circle class="piece ${k}" cx="${p[0].toFixed(3)}" cy="${p[1].toFixed(3)}" r="1"/>`;
etapes('y',[['Deux pièces, de centres A et B, touchent la pièce du milieu, de centre O. Combien vaut OA ?',['1',0,'1 est le rayon d’une seule pièce.'],['2',1,'Un rayon de chaque pièce : 1 + 1.'],['3',0,'Ajoute le rayon de chacune des deux pièces.']],
 ['Les pièces A et B ne se chevauchent pas. Que peut-on dire de AB ?',['AB ⩾ 2',1,'Si AB était plus petit que 2, elles se chevaucheraient.'],['AB = 2',0,'Seulement si elles se touchent. Ici, elles peuvent être écartées.'],['AB ⩽ 2',0,'Alors elles pourraient se chevaucher.']],
 ['OA = OB = 2 et AB ⩾ 2. Que peut-on dire de l’angle en O ?',['Il est au plus de 60°',0,'Quand B s’éloigne de A, l’angle s’ouvre.'],['Il est au moins de 90°',0,'Si AB = 2, le triangle est équilatéral. Combien vaut alors l’angle ?'],['Il est au moins de 60°',1,'Il vaut 60° quand le triangle est équilatéral, et plus quand AB est plus grand.']],
 ['Le tour complet fait 360°. Combien de pièces peut-on mettre autour, au maximum ?',['5',0,'5 × 60 = 300 : il reste de la place.'],['6',1,'6 × 60 = 360 : le tour est complet.'],['7',0,'7 × 60 = 420 : c’est plus que 360.']]],
 i=>{const b=i<3?88:60,A=pt(0),B=pt(b),T=i>3?[0,60,120,180,240,300]:[0,b],s=[pt(0,.62),pt(b,.62)],lt=(p,t,dx,dy)=>`<circle class="point2" cx="${p[0]}" cy="${p[1]}" r=".08"/><text class="let" x="${p[0]+dx}" y="${p[1]+dy}">${t}</text>`;
  $('y-fig').innerHTML=T.map(a=>co(pt(a))).join('')+co([0,0],'mil')+(i>1?`<path class="angle" d="M0 0L${s[0]}A.62 .62 0 0 0 ${s[1]}Z"/>`:'')+(i>0?`<path class="lien2 ab" d="M${A}L${B}"/>`:'')+`<path class="lien2" d="M${A}L0 0L${B}"/>`+lt([0,0],'O',-.28,.32)+lt(A,'A',.3,.32)+lt(B,'B',.34,-.28);if(i>3)$('y-plus').hidden=false});
const zn=$('z-n');function boite(){const n=+zn.value,r=Math.sqrt(n)-1,v=r.toFixed(2).replace('.',',').replace(',00','');
  $('z-nb').textContent=n;$('z-fig').innerHTML='<rect class="boite" x="-2" y="-2" width="4" height="4"/>'+[[1,1],[1,-1],[-1,1],[-1,-1]].map(p=>co(p)).join('')+`<circle class="petite${n>9?' sort':''}" r="${r}"/>`;
  mot($('z-dit'),`Rayon de la petite boule ${Number.isInteger(r)?'=':'≈'} ${v}. `+(n===2?'Elle est minuscule.':n===4?'Elle est aussi grosse que les autres !':n===9?'Elle touche les parois.':n>9?'Elle sort de la boîte !':n===3?'Elle grossit.':n>4?'Elle est plus grosse que les autres.':''),n>9?'faux':'')}
zn.oninput=boite;boite();
etapes('z',[[`On place l’origine au centre de la boîte. Une boule de coin a pour centre (1 ; 1 ; … ; 1), avec ${x('n')} coordonnées. À quelle distance de l’origine est-il ?`,[x('n'),0,'Pense à Pythagore : en dimension 2, la diagonale d’un carré de côté 1 ne vaut pas 2.'],[rac,1,`On ajoute ${x('n')} fois 1², puis on prend la racine carrée.`],['1',0,'1 est la distance à un axe, pas à l’origine.']],
 ['La petite boule touche les boules de rayon 1. Quel est son rayon ?',[rac+' − 1',1,'On enlève à la distance le rayon de la boule de coin.'],[rac,0,'Il faut enlever le rayon de la boule de coin.'],[rac+' + 1',0,'On irait alors trop loin, à l’intérieur de la boule de coin.']],
 [`Les parois sont à la distance 2 du centre. Pour quelle dimension la petite boule touche-t-elle les parois ?`,[x('n = 4'),0,'La racine de 4 est 2, et 2 − 1 = 1 seulement.'],[x('n = 5'),0,'Il faut que la racine carrée soit égale à 3.'],[x('n = 9'),1,'La racine de 9 est 3, et 3 − 1 = 2.']]],()=>{});
}
