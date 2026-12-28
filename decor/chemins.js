/* L’exercice de tracé des chemins auto-évitants : chemins.html et chemins-recurrence.html (Turquet, décembre 2026) */
{
/* L'élève finit le chemin commencé par un trait vertical. Règle : jamais deux fois le même point, jamais
   sous l'axe, et l'axe touché une seule fois au plus après le départ (donc jamais longé).
   Une faute se montre tout de suite, en rouge ; un chemin juste s'ajoute aux chemins trouvés. */
const $=i=>document.getElementById(i),DIR=[[-1,0,'gauche'],[0,1,'haut'],[1,0,'droite'],[0,-1,'bas']],
  /* data-monte (chemins-recurrence.html) : le chemin ne redescend jamais */
  MONTE='monte' in document.getElementById('exo').dataset,CLE=MONTE?'chemins-montants':'chemins-trouves';
const egal=(a,b)=>a[0]===b[0]&&a[1]===b[1];
/* ce qui ne va pas si le chemin P continue en q ('' : rien) */
const faute=(P,q)=>P.some(p=>egal(p,q))?'il revient sur lui-même':MONTE&&q[1]<P.at(-1)[1]?'il redescend':q[1]<0?'il passe sous l’axe des abscisses':
  q[1]===0&&P.slice(1).some(p=>p[1]===0)?'il touche l’axe des abscisses une deuxième fois':'';
const tous=n=>{const L=[],va=P=>{if(P.length===n+1){L.push(P);return}for(const[a,b]of DIR){const p=P.at(-1),q=[p[0]+a,p[1]+b];if(!faute(P,q))va([...P,q])}};va([[0,0],[0,1]]);return L};
const cle=P=>P.slice(1).map((p,i)=>DIR.findIndex(d=>d[0]===p[0]-P[i][0]&&d[1]===p[1]-P[i][1])).join('');
let garde={};try{garde=JSON.parse(localStorage.getItem(CLE))||{}}catch(e){}
let n=2,SOL=[],P=[],etat='cours',ici='',tire=false;   /* etat : cours, juste, faux */
const vus=()=>{const L=garde[n];return Array.isArray(L)?L.filter(k=>SOL.some(s=>cle(s)===k)):[]};
const noter=L=>{garde[n]=L;try{localStorage.setItem(CLE,JSON.stringify(garde))}catch(e){}};
const dire=(t,c='')=>{$('ex-mot').textContent=t;$('ex-mot').className=c};
const pl=(k,m)=>k+' '+m+(k>1?'s':'');
const trace=Q=>'M'+Q.map(([x,y])=>x+' '+-y).join('L');
function dessiner(){
  const R=n-1,x0=-R-.8,x1=R+.8,h=n+2.25,c=etat==='faux'?'var(--r)':'var(--b)',f=P.at(-1);let g='';
  g+=`<rect x="${x0}" y="0" width="${x1-x0}" height="3" fill="#e6ecf8"/>`;
  for(let x=-R;x<=R;x++)g+=`<path d="M${x} ${-n-.9}V2" stroke="var(--grid)" stroke-width=".025"/>`;
  for(let y=-1;y<=n;y++)g+=`<path d="M${x0} ${-y}H${x1}" stroke="var(--grid)" stroke-width=".025"/>`;
  g+=`<path d="M${x0} 0H${x1-.05}m-.16 -.1l.16 .1l-.16 .1" fill="none" stroke="var(--ink)" stroke-width=".04"/>`;
  for(let x=-R;x<=R;x++)for(let y=-1;y<=n;y++){const v=etat==='cours'&&Math.abs(x-f[0])+Math.abs(y-f[1])===1&&!P.some(p=>egal(p,[x,y]));g+=`<circle cx="${x}" cy="${-y}" r="${v?.11:.055}" fill="${v?'#8ba1d4':'#a9bae0'}"/>`}
  g+=`<path d="${trace(P)}" fill="none" stroke="${c}" stroke-width=".15" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 0V-1" stroke="${etat==='faux'?c:'var(--ink)'}" stroke-width=".15" stroke-linecap="round"/>`;
  g+=`<circle r=".13" fill="var(--ink)"/><circle cx="${f[0]}" cy="${-f[1]}" r=".17" fill="${c}"/>`;
  $('ex-svg').setAttribute('viewBox',`${x0} ${-n-.9} ${x1-x0} ${h}`);$('ex-svg').innerHTML=g;
  $('ex-undo').disabled=P.length<3&&etat==='cours';$('ex-undo').textContent=etat==='cours'?'Effacer le dernier trait':'Nouveau chemin';
}
function listes(){
  const L=vus(),fini=L.length===SOL.length;
  $('ex-vus').innerHTML=L.map(k=>{const Q=SOL.find(s=>cle(s)===k),X=Q.map(p=>p[0]),Y=Q.map(p=>p[1]),m=(Math.min(...X)+Math.max(...X))/2,o=(Math.min(...Y)+Math.max(...Y))/2,t=n+.9;
    return`<svg class="${k===ici?'ici':''}" role="img" aria-label="${[...k].map(i=>DIR[i][2]).join(', ')}" viewBox="${m-t/2} ${-o-t/2} ${t} ${t}"><path d="${trace(Q)}" fill="none" stroke="var(--b)" stroke-width="${t*.045}" stroke-linejoin="round" stroke-linecap="round"/><circle r="${t*.05}" fill="var(--ink)"/></svg>`}).join('');
  $('ex-zero').hidden=!L.length;$('ex-aide').disabled=fini;$('ex-suite').hidden=!fini||n>=5;$('ex-suite').textContent=`Passer à la longueur ${n+1} →`;
  $('ex-lens').innerHTML=[2,3,4,5].map(i=>`<button data-n="${i}" aria-pressed="${i===n}" aria-label="Longueur ${i}">${i}</button>`).join('');
}
const neuf=()=>{P=[[0,0],[0,1]];etat='cours'};
const bilan=()=>{const k=vus().length;return k===SOL.length?`Tu as trouvé les ${k} chemins de longueur ${n}.`:k?`${pl(k,'chemin')} trouvé${k>1?'s':''}. Il en manque encore.`:`Trouve tous les chemins de longueur ${n}.`};
function ouvrir(k){n=k;SOL=tous(n);ici='';neuf();$('ex-q').textContent=n===2?'Ajoute 1 trait pour finir le chemin.':`Ajoute ${n-1} traits pour finir le chemin.`;dire(bilan(),vus().length===SOL.length?'bien':'');dessiner();listes()}
function juger(){
  const k=cle(P),L=vus();ici=k;etat='juste';
  if(L.includes(k))dire('Ce chemin est juste, mais tu l’as déjà trouvé. '+(L.length<SOL.length?'Il en manque encore.':''));
  else{noter([...L,k]);const m=vus().length;
    dire(m===SOL.length?`Bravo ! Tu as trouvé les ${m} chemins de longueur ${n}.`:`Juste ! ${pl(m,'chemin')} trouvé${m>1?'s':''}. Il en manque encore.`,'bien')}
  listes();
}
/* rend vrai si le trait est posé et que le chemin peut encore continuer */
function aller(q){
  if(etat!=='cours'){neuf();ici='';dire(bilan());listes()}
  const f=P.at(-1);if(egal(q,f)||Math.abs(q[0]-f[0])+Math.abs(q[1]-f[1])!==1){dessiner();return false}
  if(egal(q,P.at(-2))){if(P.length>2)P.pop();dessiner();return true}   /* revenir d'un pas efface ce pas */
  const e=faute(P,q);P.push(q);
  if(e){etat='faux';dire(`Faux : ${e}. Recommence ce chemin.`,'faux')}else if(P.length===n+1)juger();
  dessiner();return etat==='cours';
}
const S=$('ex-svg'),point=e=>{const m=S.getScreenCTM().inverse(),x=m.a*e.clientX+m.e,y=-(m.d*e.clientY+m.f),q=[Math.round(x)+0,Math.round(y)+0];
  return Math.hypot(x-q[0],y-q[1])<(e.type==='pointerdown'?.49:.36)&&Math.abs(q[0])<n&&q[1]>=-1&&q[1]<=n?q:null};
S.onpointerdown=e=>{const q=point(e);tire=true;try{S.setPointerCapture(e.pointerId)}catch(x){}if(q&&!aller(q)&&etat!=='cours')tire=false};
S.onpointermove=e=>{if(!tire)return;const q=point(e);if(q&&!egal(q,P.at(-1))&&!aller(q)&&etat!=='cours')tire=false};
S.onpointerup=S.onpointercancel=()=>{tire=false};
S.onkeydown=e=>{const i=['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'].indexOf(e.key);
  if(e.key==='Backspace'){e.preventDefault();$('ex-undo').click();return}if(i<0)return;e.preventDefault();
  if(etat!=='cours'){neuf();ici=''}const f=P.at(-1);aller([f[0]+DIR[i][0],f[1]+DIR[i][1]])};
$('ex-undo').onclick=()=>{if(etat!=='cours'){neuf();ici='';dire(bilan());listes()}else if(P.length>2)P.pop();dessiner()};
$('ex-aide').onclick=()=>{const L=vus(),m=SOL.find(s=>!L.includes(cle(s)));if(!m)return;neuf();dessiner();
  dire(n===2?'Depuis le bout du premier trait, combien de directions sont possibles ?':`Il manque un chemin qui commence par : ${[...cle(m)].slice(0,-1).map(i=>DIR[i][2]).join(', ')}…`)};
$('ex-lens').onclick=e=>{const k=+e.target.dataset.n;if(k){ouvrir(k);$('ex-lens').children[k-2].focus()}};
$('ex-suite').onclick=()=>ouvrir(n+1);$('ex-zero').onclick=()=>{noter([]);ouvrir(n)};
ouvrir(2);
}
