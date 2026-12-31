/* algebre.html (Turquet, décembre 2026) : x² + 10x = 39 résolue en complétant un carré, comme al-Khwarizmi ; puis la méthode, et le discriminant. */
{
const $=i=>document.getElementById(i),mot=(e,t,c='')=>{e.innerHTML=t;e.className='mot '+c};
/* ---- question 1. Le dessin n'est pas à l'échelle, sinon x se lirait dessus : x = 60, 5 = 50. */
const F=$('u-jeu'),um=$('u-mot'),X=60,C=50,PL=[[75,75,C,X],[15,25,X,C]];/* à droite du carré jaune, puis au-dessus */
let P,coupe,aide,fini,prise,sel;const pose=()=>P.filter(p=>p.ou>=0).length===2;
const txt=(x,y,t,c='')=>`<text class="et ${c}" x="${x}" y="${y}">${t}</text>`;
function voir(){const L=pose();let s=`<rect class="carre" x="15" y="75" width="${X}" height="${X}"/>`+txt(45,105,'<tspan>x</tspan>²')+txt(45,143,'x','v')+txt(8,105,'x','v');
  if(aide&&!L)s+=PL.map((q,k)=>P.some(p=>p.ou===k)?'':`<rect class="cibl" x="${q[0]}" y="${q[1]}" width="${q[2]}" height="${q[3]}"/>`).join('');
  if(!coupe)s+=`<rect class="bande" x="145" y="75" width="100" height="${X}"/>`+txt(195,105,'10<tspan>x</tspan>')+txt(195,143,'10')+txt(251,105,'x','v');
  else P.forEach((p,i)=>{const[x,y,w,h]=p.r;s+=`<rect class="bande${p.ou<0?' libre':''}${sel===i&&p.ou<0?' prise':''}" data-i="${i}" x="${x}" y="${y}" width="${w}" height="${h}"/>`+txt(x+w/2,y+h/2,'5<tspan>x</tspan>')+(p.ou===0?txt(100,143,'5'):p.ou===1?txt(8,50,'5'):w===C?txt(x+w/2,y+h+8,'5'):txt(x-6,y+h/2,'5'))});
  if(L)s+=`<rect class="${fini?'plein3':'vide'}" x="75" y="25" width="${C}" height="${C}"/>`+txt(100,50,fini?'25':'?',fini?'':'rg');
  F.innerHTML=s;$('u-coupe').hidden=coupe;$('u-tour').hidden=!coupe||L;$('u-aide').disabled=fini;$('u-form').hidden=!L;$('u-fin').hidden=!fini}
function neuf(){P=[[143,75,C,X],[203,75,C,X]].map(r=>({r,ou:-1}));coupe=aide=fini=false;prise=null;sel=0;const c=$('u-c');c.value='';c.className='';c.disabled=$('u-form').querySelector('button').disabled=false;mot(um,'Commence par couper le rectangle bleu.');voir()}
const tourner=i=>{const[x,y,w,h]=P[i].r;P[i].r=[Math.min(262-h,Math.max(0,x+w/2-h/2)),Math.min(157-w,Math.max(0,y+h/2-w/2)),h,w]};
$('u-coupe').onclick=()=>{coupe=true;mot(um,'Glisse chaque morceau contre le carré jaune. Touche un morceau pour le tourner.');voir()};
$('u-tour').onclick=()=>{if(P[sel].ou>=0)sel=1-sel;tourner(sel);mot(um,'Le morceau a tourné.');voir()};
$('u-aide').onclick=()=>{if(pose())mot(um,'Le coin est un carré de côté 5.');else{if(!coupe)coupe=true;aide=true;mot(um,'Un morceau va à droite du carré jaune. L’autre, tourné, va au-dessus.')}voir()};
$('u-zero').onclick=neuf;
const ou=e=>{const m=new DOMPoint(e.clientX,e.clientY).matrixTransform(F.getScreenCTM().inverse());return[m.x,m.y]};
F.onpointerdown=e=>{if(!coupe||pose())return;const[x,y]=ou(e),i=P.findIndex(p=>p.ou<0&&x>=p.r[0]-3&&x<=p.r[0]+p.r[2]+3&&y>=p.r[1]-3&&y<=p.r[1]+p.r[3]+3);if(i<0)return;sel=i;prise={i,dx:P[i].r[0]-x,dy:P[i].r[1]-y,x,y,bouge:false};F.setPointerCapture(e.pointerId);mot(um,'');voir()};
F.onpointermove=e=>{if(!prise)return;const[x,y]=ou(e),r=P[prise.i].r;if(Math.hypot(x-prise.x,y-prise.y)>4)prise.bouge=true;if(!prise.bouge)return;r[0]=Math.min(262-r[2],Math.max(0,x+prise.dx));r[1]=Math.min(157-r[3],Math.max(0,y+prise.dy));voir()};
const lacher=()=>{if(!prise)return;const p=P[prise.i];if(!prise.bouge){tourner(prise.i);mot(um,'Le morceau a tourné.')}
  else{const pres=(q,d)=>Math.hypot(p.r[0]+p.r[2]/2-q[0]-q[2]/2,p.r[1]+p.r[3]/2-q[1]-q[3]/2)<d,k=PL.findIndex((q,n)=>!P.some(o=>o.ou===n)&&pres(q,22));
    if(k>=0&&PL[k][2]===p.r[2]){p.r=[...PL[k]];p.ou=k;sel=1-prise.i;if(pose())mot(um,'Bravo ! Il ne manque qu’un coin pour avoir un grand carré.','bien');else mot(um,'C’est collé ! Place l’autre morceau.','bien')}
    else if(k>=0)mot(um,'C’est la bonne place, mais tourne le morceau.','faux');else mot(um,'Approche-le d’un côté du carré jaune.')}
  prise=null;voir()};F.onpointerup=F.onpointercancel=lacher;
$('u-c').oninput=()=>{$('u-c').classList.remove('bad')};
$('u-form').onsubmit=e=>{e.preventDefault();const c=$('u-c'),v=c.value.trim();if(!v){mot(um,'Écris l’aire du coin.');return}if(v==='25'){c.classList.add('ok');c.disabled=$('u-form').querySelector('button').disabled=true;fini=true;mot(um,'Bravo ! Le coin est un carré de côté 5 : son aire est 25.','bien');voir()}else{c.classList.add('bad');mot(um,'Non. Regarde les longueurs notées sur les bords.','faux')}};neuf();
/* ---- question 2 */
{const f=$('t2-form'),m=$('t2-mot'),I=[...f.querySelectorAll('input')];for(const i of I)i.oninput=()=>{i.classList.remove('bad');mot(m,'')};
f.onsubmit=e=>{e.preventDefault();let faux=0,vide=0;for(const i of I){if(i.disabled)continue;const v=i.value.trim();if(!v){vide++;continue}const ok=/^\d+$/.test(v)&&+v===+i.dataset.v;i.classList.toggle('ok',ok);i.classList.toggle('bad',!ok);i.disabled=ok;if(!ok)faux++}
  if(faux)mot(m,'Regarde les cases rouges et recommence.','faux');else if(vide)mot(m,'Il reste des cases à compléter.');else{mot(m,'Bravo ! Les trois équations sont résolues.','bien');$('t2-fin').hidden=false;$('t2-aide').disabled=f.querySelector('.plein').disabled=true}};
$('t2-aide').onclick=()=>mot(m,'Grand carré = nombre de droite + carré ajouté. Prends sa racine carrée, puis enlève la moitié : tu obtiens la dernière colonne.')}
/* ---- questions 3 et 4 : démonstrations par étapes */
const x=s=>`<span class="m">${s.replace(/ /g,'\u00a0').replace(/[a-z]/g,l=>`<i class="x">${l}</i>`)}</span>`,fr=(a,b)=>`<span class="fr"><span>${x(a)}</span><span>${x(b)}</span></span>`,par=s=>`<span class="pg">(</span>${s}<span class="pg">)</span><span class="ex">2</span>`;
function etapes(p,Q,avant){let i=0;const m=$(p+'-mot'),K=$(p+'-choix'),poser=()=>{avant(i);$(p+'-q').innerHTML=`<h3>Étape ${i+1}</h3><p>${Q[i][0].replace(/ \?/g,'\u00a0?')}</p>`;K.innerHTML=Q[i].slice(1).map((c,n)=>`<button data-n="${n+1}">${c[0]}</button>`).join('')};
  K.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const c=Q[i][b.dataset.n];if(!c[1]){b.classList.add('bad');mot(m,'Non. '+c[2],'faux');return}
    mot(m,'Juste ! '+c[2],'bien');if(++i<Q.length){poser();K.firstChild.focus({preventScroll:true})}else{b.classList.add('ok');K.querySelectorAll('button').forEach(z=>z.disabled=true);avant(i);$(p+'-fin').hidden=false}};poser()}
const dem=(a,b)=>`<g transform="translate(${a} ${b})">${txt(0,-6,'b','v')}<path class="barre" d="M-5 0H5"/>${txt(0,7,'2')}</g>`;
etapes('s2',[[`Dans l’exemple, on coupe le rectangle d’aire ${x('10x')} en deux bandes de largeur 5. Ici, le rectangle a pour aire ${x('bx')}. Quelle est la largeur d’une bande ?`,[x('b'),0,'C’est la largeur du rectangle entier.'],[fr('b','2'),1,`Deux bandes de largeur ${fr('b','2')} font bien ${x('b')}.`],[x('2b'),0,'On coupe en deux : on divise par 2.']],
 ['Quelle est l’aire du coin qui manque ?',[fr('b²','4'),1,`C’est ${fr('b','2')} × ${fr('b','2')}.`],[fr('b²','2'),0,'Le dénominateur se multiplie aussi : 2 × 2.'],[fr('b','4'),0,`Il faut aussi multiplier ${x('b')} par ${x('b')}.`]],
 ['Quelle égalité obtient-on avec l’aire du grand carré ?',[par(x('x')+' + '+fr('b','2'))+' = '+x('c'),0,'Il faut ajouter l’aire du coin des deux côtés.'],[par(x('x')+' + '+fr('b','2'))+' = '+x('c')+' + '+fr('b²','4'),1,`Les morceaux ont pour aire ${x('c')}, et on ajoute le coin.`],[par(x('x + b'))+' = '+x('c')+' + '+fr('b²','4'),0,`Le côté du grand carré est ${x('x')} plus la largeur d’une bande.`]],
 [`Avec ${x('x² + 10x = 39')}, on trouve ${x('(x + 5)²')} = 64. Quelles sont toutes les solutions ?`,['Seulement 3',0,'Un autre nombre a aussi pour carré 64.'],['3 et −13',1,`${x('x + 5')} = 8 ou ${x('x + 5')} = −8.`],['3 et −3',0,`Vérifie : (−3)² + 10 × (−3) = −21, et pas 39.`]]],
 i=>{$('s2-fig').innerHTML=`<rect class="carre" x="0" y="50" width="60" height="60"/><rect class="bande" x="60" y="50" width="50" height="60"/><rect class="bande" x="0" y="0" width="60" height="50"/><rect class="${i>1?'plein3':'vide'}" x="60" y="0" width="50" height="50"/>`+txt(30,80,'<tspan>x</tspan>²')+txt(30,119,'x','v')+txt(-8,80,'x','v')+(i>0?dem(85,126)+dem(-9,25):txt(85,121,'?','rg')+txt(-8,25,'?','rg'))+(i>1?`<g transform="translate(85 25)">${txt(0,-7,'<tspan>b</tspan>²')}<path class="barre" d="M-7 0H7"/>${txt(0,8,'4')}</g>`:txt(85,25,'?','rg'))});
etapes('r2',[[`On passe ${x('c')} de l’autre côté, puis on divise tout par ${x('a')}. Qu’obtient-on ?`,[`${x('x²')} + ${fr('b','a')} ${x('x')} = −${fr('c','a')}`,1,`C’est la forme de la question 3, avec d’autres nombres.`],[`${x('x² + bx')} = −${fr('c','a')}`,0,`Il faut aussi diviser ${x('b')} par ${x('a')}.`],[`${x('x²')} + ${fr('b','a')} ${x('x')} = ${fr('c','a')}`,0,`${x('c')} change de signe quand il change de côté.`]],
 [`La moitié de ${fr('b','a')} est ${fr('b','2a')}. Que faut-il ajouter des deux côtés ?`,[fr('b²','2a²'),0,'Le 2 se met aussi au carré.'],[fr('b','2a'),0,'Il faut ajouter son carré.'],[fr('b²','4a²'),1,'C’est le carré de la moitié.']],
 [`On a ${par(x('x')+' + '+fr('b','2a'))} = ${fr('b²','4a²')} − ${fr('c','a')}. Écris le membre de droite avec un seul dénominateur.`,[fr('b² − c','4a²'),0,`Pour passer de ${x('a')} à ${x('4a²')}, on multiplie par ${x('4a')}, en haut aussi.`],[fr('b² − 4ac','4a²'),1,`${fr('c','a')} = ${fr('4ac','4a²')}. Et voilà le discriminant !`],[fr('b² + 4ac','4a²'),0,'Attention au signe.']],
 [`Que se passe-t-il si ${x('b² − 4ac')} est négatif ?`,['Il y a deux solutions',0,'À gauche, il y a un carré. Peut-il être négatif ?'],['Il y a une seule solution',0,'C’est le cas quand il est nul.'],['Il n’y a aucune solution',1,'Un carré n’est jamais négatif.']]],()=>{});
}
