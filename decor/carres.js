/* carres.html (Turquet, décembre 2026) : recouvrir un rectangle, puis un carré, avec des carrés tous différents.
   Un recouvrement s'écrit par la suite des tailles, chaque carré posé dans le coin libre le plus haut, puis le plus à gauche. */
{
const $=i=>document.getElementById(i),mot=(e,t,c='')=>{e.innerHTML=t;e.className='mot '+c};
const E4=['#f8dc7a','#9dbdf2','#8fd0a6','#f2a987'];   /* quatre couleurs suffisent : deux voisins ne se confondent jamais */
const PUZ={a:{W:33,H:32,T:[18,15,7,8,14,4,10,1,9],K:{1:1,4:3,7:2,8:0,9:2,10:0,14:1,15:1,18:0}},
 b:{W:112,H:112,T:[50,35,27,8,19,15,17,11,6,24,29,25,9,2,7,18,16,42,4,37,33],K:{2:1,4:2,6:1,7:2,8:2,9:0,11:3,15:2,16:1,17:0,18:3,19:1,24:0,25:3,27:0,29:1,33:3,35:1,37:0,42:2,50:0}}};
function poser(P,seq){const h=Array(P.W).fill(0),R=[];for(const s of seq){const y=Math.min(...h),x=h.indexOf(y);for(let i=0;i<s;i++)h[x+i]=y+s;R.push([s,x,y])}
  const y=Math.min(...h),x=h.indexOf(y);let w=0;while(x+w<P.W&&h[x+w]===y)w++;return{R,x,y,w,plein:y===P.H}}
/* les solutions : la solution connue, tournée et retournée */
function variantes(P){const B=poser(P,P.T).R,S=new Set();for(let k=0;k<8;k++){const Q=B.map(([s,x,y])=>{let X=k&1?P.W-x-s:x,Y=k&2?P.H-y-s:y;if(k&4)[X,Y]=[Y,X];return[s,X,Y]});if(k&4&&P.W!==P.H)continue;S.add(Q.sort((a,b)=>a[2]-b[2]||a[1]-b[1]).map(q=>q[0]).join())}return[...S].map(s=>s.split(',').map(Number))}
const carre=(s,x,y,f,W,txt=s,cl='')=>`<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${f}" stroke="var(--ink)" stroke-width="${W/220}"/><text class="${cl}" x="${x+s/2}" y="${y+s/2}" font-size="${Math.min(W/13,s*(String(txt).length>2?.3:.62))}">${txt}</text>`;
function jeu(p,donnes,apres){const P=PUZ[p],V=variantes(P),L=$(p+'-plan'),e=P.W/100;let S,g;L.setAttribute('viewBox',`${-e} ${-e} ${P.W+2*e} ${P.H+2*e}`);
  const dire=(t,c)=>mot($(p+'-mot'),t,c);
  function voir(){const r=poser(P,S);let d=`<rect x="0" y="0" width="${P.W}" height="${P.H}" fill="#eef2fb" stroke="var(--ink)" stroke-width="${e}"/>`+r.R.map(([s,x,y],i)=>carre(s,x,y,E4[P.K[s]],P.W)).join('');
    if(!r.plein){const c=Math.min(P.W/14,r.w);d+=`<path class="coin" stroke-width="${2.2*e}" d="M${r.x+e} ${r.y+c}V${r.y+e}H${r.x+c}"/>`}
    L.innerHTML=d;const m=48/(P.W/2);
    $(p+'-tas').innerHTML=P.T.filter(t=>!S.includes(t)).sort((a,b)=>b-a).map(t=>`<button data-s="${t}" aria-label="Carré de côté ${t}" style="--c:${Math.round(34+t*m)}px;--t:${E4[P.K[t]]}">${t}</button>`).join('');
    $(p+'-large').textContent=r.plein?'':`Au coin rouge, la place libre fait ${r.w} de large.`;
    $(p+'-moins').disabled=S.length<=g;$(p+'-aide').disabled=r.plein;$(p+'-suite').hidden=!r.plein;return r}
  function ouvrir(k){g=k;S=P.T.slice(0,k);voir();dire('Choisis un carré pour le coin rouge.')}
  $(p+'-tas').onclick=ev=>{const b=ev.target.closest('button');if(!b)return;const s=+b.dataset.s,r=poser(P,S);
    if(s>r.w){dire(`Le carré de côté ${s} est trop grand : la place libre fait ${r.w} de large.`,'faux');return}
    if(r.y+s>P.H){dire(`Le carré de côté ${s} est trop haut : il dépasse en bas.`,'faux');return}
    S.push(s);const q=voir();$(p+'-tas').querySelector('button')?.focus({preventScroll:true});
    if(q.plein){dire(apres.bravo,'bien');return}
    const reste=P.T.filter(t=>!S.includes(t));dire(reste.some(t=>t<=q.w&&q.y+t<=P.H)?'':'Aucun carré ne rentre dans ce coin : enlève le dernier.',reste.some(t=>t<=q.w&&q.y+t<=P.H)?'':'presque')};
  $(p+'-moins').onclick=()=>{if(S.length>g){S.pop();voir();dire('')}};$(p+'-zero').onclick=()=>ouvrir(g);
  $(p+'-aide').onclick=()=>{let best=0,B=V[0];for(const v of V){let i=0;while(i<S.length&&v[i]===S[i])i++;if(i>best){best=i;B=v}}
    const t=S.length-best;if(t){dire(t>1?`On ne peut plus finir. Enlève les ${t} derniers carrés.`:'On ne peut plus finir. Enlève le dernier carré.','presque');return}
    S.push(B[S.length]);const n=S[S.length-1];if(voir().plein)dire(apres.bravo,'bien');else dire(`Voici un carré bien placé : celui de côté ${n}.`)};
  $(p+'-suite').textContent=apres.bouton;$(p+'-suite').onclick=()=>$(apres.vers).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  ouvrir(donnes);return ouvrir}
jeu('a',0,{bravo:'Bravo ! Le rectangle est recouvert par 9 carrés tous différents.',bouton:'Et un carré ? ↓',vers:'q2'});
const ouvrirB=jeu('b',15,{bravo:'Bravo ! Le carré est recouvert par 21 carrés tous différents. La somme de leurs aires vaut 112 × 112 = 12 544.',bouton:'Le prolongement ↓',vers:'q3'});
const niv=g=>$('b-niv').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.g===g));niv(15);
$('b-niv').onclick=e=>{const b=e.target.closest('button');if(b){niv(+b.dataset.g);ouvrirB(+b.dataset.g)}};
/* ---- question 3 : retrouver les tailles avec x et y */
const F=t=>t.replace(/(?<![a-zà-ÿ])[xy](?![a-zà-ÿ]| a )/gi,m=>`<i class="x">${m}</i>`);
const A=poser(PUZ.a,PUZ.a.T).R,su=t=>t.replace(/[xy]/g,m=>`<tspan class="x">${m}</tspan>`),NOM={18:'A',15:'B',14:'C',10:'D',9:'E',7:'F',4:'G'};let conn={1:'x',8:'y'},vise=9;
const plan=()=>{$('c-plan').innerHTML=A.map(([s,X,Y])=>carre(s,X,Y,s===vise?'#ffe9a8':conn[s]?'#e3ebff':'#fff',33,'')+
  [NOM[s]&&[NOM[s],conn[s]?-s*.19:0,conn[s]?Math.min(1.7,s*.36):2.4,'700'],conn[s]&&[su(conn[s]),NOM[s]?s*.19:0,s===1?.95:Math.min(2.2,s*.4,s/Math.max(2.1,conn[s].length*.52)),'400']].filter(Boolean)
    .map(([t,d,h,g])=>`<text x="${X+s/2}" y="${Y+s/2+d}" font-size="${h}" font-weight="${g}">${t}</text>`).join('')).join('')};
$('c-plan').setAttribute('viewBox','-.4 -.4 33.8 32.8');
const Q=[[9,'Le bord du haut de E touche le petit carré et le carré de côté y.',['x + y',1],['y − x',0,'E est plus large que le carré de côté y.'],['2y',0,'Le petit carré et le carré de côté y n’ont pas la même taille.']],
 [7,'Le carré de côté y descend plus bas que F. La différence, c’est le petit carré.',['x + y',0,'F est plus petit que le carré de côté y.'],['y − x',1],['y',0,'Leurs bords du bas ne sont pas au même niveau.']],
 [10,'À droite de D, il y a le petit carré, puis E en dessous.',['2x + y',1,'x + (x + y) = 2x + y'],['x + 2y',0,'Ajoute x et le côté de E, qui vaut x + y.'],['x + y',0,'C’est le côté de E seulement : il faut ajouter le petit carré.']],
 [15,'Sous B, il y a F et le carré de côté y.',['2y − x',1,'(y − x) + y = 2y − x'],['2y + x',0,'Ajoute y − x et y.'],['x + y',0,'Ajoute le côté de F, qui vaut y − x, et y.']],
 [4,'G et F ont le même bord du bas. En dessous, il y a D et le petit carré : donc G + F = D + x.',['2x',0,'Calcule (2x + y) + x − (y − x).'],['4x',1,'(2x + y) + x − (y − x) = 4x'],['4x + 2y',0,'Attention aux signes : on enlève y − x.']],
 [14,'À droite de C, il y a G, puis D en dessous.',['6x + y',1,'4x + (2x + y) = 6x + y'],['4x + y',0,'Ajoute 4x et 2x + y.'],['8x + y',0,'Ajoute 4x et 2x + y.']],
 [18,'Sous A, il y a C et G.',['10x + y',1,'(6x + y) + 4x = 10x + y'],['6x + y',0,'C’est le côté de C seulement : il faut ajouter G.'],['2x + y',0,'On ajoute G, on ne l’enlève pas.']],
 [0,'G et F ont le même bord du bas. En partant du haut, on a donc A + G = B + F. Que trouve-t-on ?',['y = 8x',1,'14x + y = 3y − 2x, donc 16x = 2y, donc y = 8x'],['y = 7x',0,'Écris 14x + y = 3y − 2x, puis regroupe les x d’un côté et les y de l’autre.'],['y = 16x',0,'On a 16x = 2y : divise par 2.']]];
let i=0;function etape(){vise=Q[i][0];plan();$('c-q').innerHTML=`<h3>${i+1}) ${vise?`Le côté de ${NOM[vise]}`:'La dernière égalité'}</h3><p>${F(Q[i][1])}</p>`;$('c-choix').innerHTML=Q[i].slice(2).map((c,k)=>`<button data-k="${k+2}">${F(c[0])}</button>`).join('')}
$('c-choix').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const c=Q[i][b.dataset.k],m=$('c-mot');
  if(!c[1]){b.classList.add('bad');mot(m,'Non. '+F(c[2]),'faux');return}
  mot(m,'Juste !'+(c[2]?' '+F(c[2])+'.':''),'bien');if(vise){conn[vise]=c[0];$('c-faits').insertAdjacentHTML('beforeend',`<li>${NOM[vise]} = ${F(c[0])}</li>`)}
  if(++i<Q.length){etape();$('c-choix').firstChild.focus({preventScroll:true})}else{$('c-choix').innerHTML='';$('c-q').innerHTML=`<h3>${F('y = 8x')}</h3><p>${F('On choisit x = 1, donc y = 8.')}</p>`;vise=-1;for(const s of PUZ.a.T)conn[s]=String(s);$('c-faits').innerHTML='';plan();$('c-fin').hidden=false}};
etape();
}
