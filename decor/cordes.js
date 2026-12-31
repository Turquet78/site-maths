/* cordes.html (Turquet, décembre 2026) : 1, 2, 4, 8, 16, 31 (Moser). Les angles des points laissent des morceaux bien visibles. */
{
const ANG={2:[25,215],3:[20,140,262],4:[19,108,197,288],5:[20,91,163,234,306],6:[7,72,128,208,260,314],7:[25,69,123,185,240,286,332]},REP={2:2,3:4,4:8,5:16,6:31};
const pt=t=>[Math.cos(t*Math.PI/180),Math.sin(t*Math.PI/180)],cordes=n=>{const L=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)L.push([a,b]);return L};
const morceaux=(A,L)=>L.reduce((R,[a,b])=>R.flatMap(P=>couper(P,pt(A[a]),pt(A[b]))),[disque(A)]);
const fond=(R,num)=>R.map((P,i)=>`<path d="${trait(P)}Z" fill="${COUL[i%8]}" stroke="${COUL[i%8]}" stroke-width=".004"/>`).join('')+'<circle r="1" fill="none" stroke="#1e2a4a" stroke-width=".018"/>'+(num?'NUM':'');
const lignes=(A,L,c=INK,w=.014)=>L.map(([a,b])=>`<path d="${trait([pt(A[a]),pt(A[b])])}" stroke="${c}" stroke-width="${w}"/>`).join('');
const nums=R=>R.map((P,i)=>{const c=centre(P);return`<text x="${f3(c[0])}" y="${f3(c[1])}" font-size="${Math.min(.12,Math.sqrt(Math.abs(aire(P)))*.62).toFixed(3)}" fill="${INK}">${i+1}</text>`}).join('');

/* ---- question 1 */
{const S=$('a-fig'),m=$('a-mot'),F=$('a-form'),I=F.querySelector('input'),E={},NB=[2,3,4,5,6];let n=2,p=-1;for(const k of NB)E[k]={L:[],ok:false,prevu:k<6};
const compte=()=>E[n].L.length===cordes(n).length;
const voir=()=>{const e=E[n],A=ANG[n],R=morceaux(A,e.L);S.innerHTML=fond(R)+lignes(A,e.L)+(e.ok?nums(R):'')+A.map((t,i)=>{const[x,y]=pt(t);return`<g data-k="${i}" ${CLE} aria-label="point ${i+1}"><circle class="vise" cx="${f3(x)}" cy="${f3(y)}" r=".15" fill="#fff" fill-opacity="0"/><circle cx="${f3(x)}" cy="${f3(y)}" r=".052" fill="${i===p?'#d3202f':INK}"/></g>`}).join('');
  $('a-niv').querySelectorAll('button').forEach(b=>{const k=+b.dataset.j;b.setAttribute('aria-pressed',k===n);b.textContent=k+' points'+(E[k].ok?' ✓':'');b.disabled=k>2&&!E[k-1].ok&&!E[k].ok});
  $('a-lab').textContent=e.prevu?'Nombre de morceaux :':'Je prévois :';F.hidden=e.ok||(e.prevu&&!compte());$('a-tout').hidden=e.ok||compte()||!e.prevu;$('a-suite').hidden=!e.ok;$('a-suite').textContent=n<6?`${n+1} points →`:'Pourquoi 31 ? ↓';
  $('a-compte').innerHTML='Morceaux : 1 point <b>1</b>'+NB.filter(k=>E[k].ok).map(k=>`, ${k} points <b>${REP[k]}</b>`).join('')};
const consigne=()=>{const e=E[n];mot(m,e.ok?`${n} points : ${REP[n]} morceaux.`:!e.prevu?'Avant de tracer : 1, 2, 4, 8, 16… Combien de morceaux avec 6 points ?':compte()?'Toutes les cordes sont tracées. Compte les morceaux du disque.':'Touche deux points pour tracer la corde qui les relie. Trace-les toutes.',e.ok?'bien':'')};
$('a-niv').innerHTML=NB.map(k=>`<button data-j="${k}"></button>`).join('');const aller=k=>{n=k;p=-1;I.value='';I.classList.remove('bad');voir();consigne()};
$('a-niv').onclick=v=>{const b=v.target.closest('button');if(b&&!b.disabled)aller(+b.dataset.j)};
toucher(S,k=>{const e=E[n];k=+k;if(e.ok||!e.prevu||compte())return;if(p<0||p===k){p=p===k?-1:k;voir();return}const c=[Math.min(p,k),Math.max(p,k)];p=-1;if(!e.L.some(x=>x[0]===c[0]&&x[1]===c[1]))e.L.push(c);voir();consigne()});
$('a-tout').onclick=()=>{E[n].L=cordes(n);p=-1;voir();consigne()};I.oninput=()=>I.classList.remove('bad');
F.onsubmit=v=>{v.preventDefault();const e=E[n],x=net(I.value);if(!x){mot(m,'Écris un nombre.');return}
  if(!e.prevu){e.prevu=true;I.value='';voir();mot(m,x==='31'?'Tu prévois 31. Trace les cordes et compte pour vérifier.':`Tu prévois ${x}. Trace les cordes et compte pour vérifier.`);return}
  if(x===String(REP[n])){e.ok=true;voir();mot(m,n===6?'31, et pas 32 ! Les nombres 1, 2, 4, 8, 16 semblaient doubler. Quelques exemples ne suffisent jamais : il faut démontrer.':`Juste ! ${REP[n]} morceaux.`,'bien')}
  else{I.classList.add('bad');mot(m,n===6&&x==='32'?'Recompte bien. N’oublie pas le petit triangle du milieu, mais n’en invente pas un !':'Non. Recompte : suis les morceaux un par un, du bord vers le centre.','faux')}};
$('a-suite').onclick=()=>n<6?aller(n+1):vers('q2');aller(2)}

/* ---- question 2 : un croisement, quatre points */
{const S=$('c-fig'),A=ANG[6],P=A.map(pt),X=[];for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)for(let c=b+1;c<6;c++)for(let d=c+1;d<6;d++){const[p,q,r,s]=[P[a],P[c],P[b],P[d]],D=(q[0]-p[0])*(s[1]-r[1])-(q[1]-p[1])*(s[0]-r[0]),t=((r[0]-p[0])*(s[1]-r[1])-(r[1]-p[1])*(s[0]-r[0]))/D;X.push({q:[a,b,c,d],x:p[0]+t*(q[0]-p[0]),y:p[1]+t*(q[1]-p[1])})}
let k=-1;const voir=()=>{const c=X[k];S.innerHTML='<circle r="1" fill="#fff" stroke="#1e2a4a" stroke-width=".018"/>'+lignes(A,cordes(6),c?'#c9d5ef':'#8fa3d0',.012)+(c?lignes(A,[[c.q[0],c.q[2]],[c.q[1],c.q[3]]],'#d3202f',.03):'')+X.map((x,i)=>`<g data-k="${i}" ${CLE} aria-label="croisement ${i+1}"><circle class="vise" cx="${f3(x.x)}" cy="${f3(x.y)}" r=".062" fill="#fff" fill-opacity="0"/><circle cx="${f3(x.x)}" cy="${f3(x.y)}" r=".036" fill="${i===k?'#d3202f':'#1746c4'}"/></g>`).join('')+P.map((p,i)=>`<circle cx="${f3(p[0])}" cy="${f3(p[1])}" r="${c?.q.includes(i)?.075:.05}" fill="${c?.q.includes(i)?'#d3202f':INK}"/>`).join('')};
toucher(S,i=>{k=+i;voir();mot($('c-mot'),'Ce croisement vient de ces 4 points, et de ces 4 points seulement. Essaie un autre croisement.','bien')});voir();
etapes($('c-etapes'),[{h:'a) On ajoute une corde',q:'Une nouvelle corde croise 3 cordes déjà tracées. Combien de morceaux du disque traverse-t-elle ?',v:'4',oui:'Juste ! Elle traverse 4 morceaux et les coupe en deux : il y a 4 morceaux de plus.',non:'Non. Avant le premier croisement, elle est déjà dans un morceau.'},
 {h:'b) La règle',q:'Au début, il y a 1 morceau. Chaque corde ajoute 1 morceau, plus 1 par croisement. Donc le nombre de morceaux est :',c:[['1 + cordes + croisements',1,'Juste !'],['cordes × croisements',0,'Non. On ajoute des morceaux, on ne multiplie pas.'],['cordes + croisements',0,'Presque : pense au disque entier du début.']]},
 {h:'c) Les cordes',q:'Avec 6 points, combien y a-t-il de cordes ?',v:'15',oui:'Juste ! Chacun des 6 points est relié à 5 autres, et chaque corde est comptée deux fois : 6 × 5 ÷ 2 = 15.',non:'Non. Chaque point est relié à 5 autres, mais chaque corde a deux extrémités.'},
 {h:'d) Les croisements',q:'Un croisement, c’est un choix de 4 points parmi 6. Choisir 4 points à garder, c’est choisir 2 points à enlever. Combien de croisements ?',v:'15',oui:'Juste ! Il y a autant de façons d’enlever 2 points que de cordes : 15.',non:'Non. Combien de façons de choisir 2 points parmi 6 ? Regarde la question c).'},
 {h:'e) Le total',q:'Combien de morceaux avec 6 points ?',v:'31',oui:'Juste ! 1 + 15 + 15 = 31. Ce n’est donc pas une erreur de comptage.',non:'Non. Calcule 1 + cordes + croisements.'},
 {h:'f) Et 7 points ?',q:'Avec 7 points, il y a 21 cordes et 35 croisements. Combien de morceaux ?',v:'57',oui:'Juste ! 1 + 21 + 35 = 57.',non:'Non. Calcule 1 + 21 + 35.'}],()=>{$('c-demo').hidden=false})}

/* ---- question 3 : la pizza ; des coupes droites, tirées d'un bord à l'autre */
{const S=$('b-fig'),m=$('b-mot'),MAX=[1,2,4,7,11,16],faits=new Set;let n=3,L=[],t=null;
const pos=e=>{const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(S.getScreenCTM().inverse());return[q.x,q.y]},bout=([a,b])=>{const d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d),u=[d[0]/l,d[1]/l],s=a[0]*u[0]+a[1]*u[1],h=[a[0]-s*u[0],a[1]-s*u[1]],r=1-h[0]*h[0]-h[1]*h[1];if(l<.05||r<=0)return null;const w=Math.sqrt(r);return[[h[0]-w*u[0],h[1]-w*u[1]],[h[0]+w*u[0],h[1]+w*u[1]]]};
const parts=()=>L.reduce((R,[a,b])=>R.flatMap(P=>couper(P,a,b)),[disque()]);
const voir=()=>{const R=parts(),g=t&&bout(t);S.innerHTML=fond(R)+L.map(c=>`<path d="${trait(c)}" stroke="${INK}" stroke-width=".02"/>`).join('')+nums(R)+(g?`<path d="${trait(g)}" stroke="#d3202f" stroke-width=".02" stroke-dasharray=".05 .03"/>`:'');$('b-compte').innerHTML=`Coupes : <b>${L.length}</b> sur ${n}. Parts : <b>${R.length}</b>`;
  $('b-niv').querySelectorAll('button').forEach(b=>{const k=+b.dataset.n;b.setAttribute('aria-pressed',k===n);b.textContent=`${k} coupes${faits.has(k)?' ✓':''}`});return R.length};
const juge=()=>{const r=voir();if(L.length<n){mot(m,L.length?'Continue.':`Trace ${n} coupes droites. Le défi : obtenir le plus de parts possible.`);return}if(r===MAX[n]){faits.add(n);voir();mot(m,`Bravo ! ${n} coupes, ${r} parts : on ne peut pas faire mieux.`,'bien')}else mot(m,`${r} parts. On peut faire mieux : chaque coupe doit croiser toutes les autres, jamais au même endroit.`,'presque')};
S.onpointerdown=e=>{if(L.length>=n){mot(m,'Toutes les coupes sont faites. Efface la dernière, ou recommence.','presque');return}S.setPointerCapture(e.pointerId);const a=pos(e);t=[a,a]};S.onpointermove=e=>{if(t){t[1]=pos(e);voir()}};
S.onpointerup=()=>{if(!t)return;const g=bout(t);t=null;if(g){L.push(g);juge()}else voir()};S.onpointercancel=()=>{t=null;voir()};
$('b-niv').innerHTML=[3,4,5].map(k=>`<button data-n="${k}"></button>`).join('');$('b-niv').onclick=e=>{const b=e.target.closest('button');if(b){n=+b.dataset.n;L=[];juge()}};$('b-moins').onclick=()=>{L.pop();juge()};$('b-zero').onclick=()=>{L=[];juge()};juge();
etapes($('b-etapes'),[{h:'a) La cinquième coupe',q:'Elle croise au mieux les 4 coupes déjà faites. Combien de parts ajoute-t-elle ?',v:'5',oui:'Juste ! Elle traverse 5 parts : 11 + 5 = 16.',non:'Non. Elle croise 4 coupes, donc elle traverse une part de plus.'},{h:'b) Et 6 coupes ?',q:'5 coupes donnent au mieux 16 parts. Et 6 coupes ?',v:'22',oui:'Juste ! 16 + 6 = 22. Avec n coupes, on obtient au mieux 1 + (1 + 2 + … + n) parts, donc 1 + {n(n + 1)|2}.',non:'Non. La sixième coupe ajoute 6 parts.'}]);window.pizza={parts:()=>parts().length}}
window.cordes={morceaux,cordes,ANG};
}
