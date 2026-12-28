/* chemins-recurrence.html, questions 2 et 3 (Turquet, décembre 2026). U(n) : nombre de chemins auto-évitants
   de longueur n, premier trait vertical, qui ne redescendent pas. */
{
const $=i=>document.getElementById(i),VAL=[0,1,3,7,17,41,99],u=k=>`<span class="u"><i>U</i><sub>${k}</sub></span>`;
const dire=(e,t,c='')=>{e.innerHTML=t;e.className='mot '+c};
/* ---- question 2 : un pas après l'autre. Une case accepte un nombre ou un calcul (« 2×3+1 = 7 ») : chaque membre est jugé */
const vaut=t=>/^\d+([*+]\d+)*$/.test(t)?t.split('+').reduce((s,m)=>s+m.split('*').reduce((p,f)=>p*+f,1),0):NaN;
const juste=(t,v)=>t.toLowerCase().replace(/[\s\u202f]/g,'').replace(/[×x]/g,'*').split('=').every(m=>vaut(m)===v);
const accolade=c=>`<svg viewBox="0 0 62 30" aria-hidden="true" stroke="${c}"><path d="M3 2Q3 9 11 9H24Q31 9 31 14Q31 9 38 9H51Q59 9 59 2M31 14V27M26 22L31 27L36 22"/></svg>`;
function pas(n){
  const d=document.createElement('div');d.className='pas';
  const c=(v,l,p)=>`<input type="text" inputmode="${p?'text':'numeric'}" autocomplete="off" data-v="${v}" aria-label="${l}">`;
  d.innerHTML=`<p>Pour n = ${n}</p><div class="calc">
    <span>${u(n+2)}</span><span>=</span><span>2 ×</span><span style="color:#b23c20">${u(n+1)}</span><span>+</span><span style="color:#6b3fa0">${u(n)}</span>
    <i></i><i></i><i></i>${accolade('#b23c20')}<i></i>${accolade('#6b3fa0')}
    <i></i><span>=</span><span>2 ×</span>${c(VAL[n+1],'valeur de U '+(n+1))}<span>+</span>${c(VAL[n],'valeur de U '+n)}
    <i></i><span>=</span><span class="res">${c(VAL[n+2],'résultat, valeur de U '+(n+2))}</span></div>
    <div class="bar" style="margin-bottom:0"><button>Vérifier</button></div><p class="mot" role="status"></p>`;
  $('pas').append(d);
  const I=[...d.querySelectorAll('input')],m=d.querySelector('.mot'),b=d.querySelector('button');
  const verifier=()=>{
    for(const i of I){const t=i.value.trim();i.classList.remove('ok','bad');if(t){const o=juste(t,+i.dataset.v);i.classList.add(o?'ok':'bad');i.disabled=o}}
    const faux=I.filter(i=>i.classList.contains('bad')),vide=I.filter(i=>!i.value.trim());
    if(faux.length){dire(m,faux.length>1?'Les cases rouges sont fausses. Corrige-les.':'La case rouge est fausse. Corrige-la.','faux');faux[0].focus();return}
    if(vide.length){dire(m,'Complète les cases vides.');vide[0].focus();return}
    b.parentNode.remove();
    if(n<4){dire(m,`Juste ! C’est bien le nombre de la question 1 : ${u(n+2)} = ${VAL[n+2]}.`,'bien');pas(n+1).focus({preventScroll:true})}
    else{$('u6').textContent=VAL[6];dire(m,`Juste ! La formule donne ${u(6)} = 99 sans dessiner un seul chemin. Il reste à la démontrer.`,'bien')}
  };
  b.onclick=verifier;
  I.forEach((i,k)=>{i.oninput=()=>{i.classList.remove('bad');dire(m,'')};
    i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const s=I.slice(k+1).find(x=>!x.disabled&&!x.value.trim());s?s.focus():verifier()}}});
  if(n===4)d.querySelector('p').innerHTML=`Pour n = 4 : trouve ${u(6)} sans dessiner`;
  return I[0];
}
pas(1);
/* ---- question 3 : le schéma. Le chemin P est un exemple de chemin de longueur n+1 ; l'élève trouve ses suites */
const G=(P,L,o={})=>{
  const X=[-1,4],H=4.6,a=P.at(-1),t=Q=>'M'+Q.map(([x,y])=>x+' '+-y).join('L');let g='';
  for(let x=X[0];x<=X[1];x++)g+=`<path d="M${x} ${-H}V.4" stroke="var(--grid)" stroke-width=".025"/>`;
  for(let y=0;y<=4;y++)g+=`<path d="M-1.4 ${-y}H4.4" stroke="var(--grid)" stroke-width=".025"/>`;
  g+='<path d="M-1.4 0H4.4" stroke="var(--ink)" stroke-width=".04"/>';
  if(!o.efface)for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]])if(a[1]+y>=0)g+=`<circle cx="${a[0]+x}" cy="${-a[1]-y}" r=".12" fill="#8ba1d4"/>`;
  g+=`<path d="${t(P.slice(0,-1))}" fill="none" stroke="var(--ink)" stroke-width=".14" stroke-linejoin="round" stroke-linecap="round"/>`;
  g+=`<path d="${t(P.slice(-2))}" fill="none" stroke="#b23c20" stroke-width=".14" stroke-linecap="round"${o.efface?' stroke-dasharray=".02 .24"':''}/>`;
  for(const q of L)g+=`<path d="${t([a,q])}" stroke="var(--b)" stroke-width=".12" stroke-dasharray=".2 .2" stroke-linecap="round"/><circle cx="${q[0]}" cy="${-q[1]}" r=".17" fill="var(--b)"/>`;
  if(o.faux)g+=`<path d="${t([a,o.faux])}" stroke="var(--r)" stroke-width=".12" stroke-linecap="round"/><circle cx="${o.faux[0]}" cy="${-o.faux[1]}" r=".17" fill="var(--r)"/>`;
  const f=o.efface?P.at(-2):a;
  return g+`<circle r=".13" fill="var(--ink)"/><circle cx="${f[0]}" cy="${-f[1]}" r=".17" fill="${o.efface?'var(--ink)':'#b23c20'}"/>`;
};
const egal=(a,b)=>a[0]===b[0]&&a[1]===b[1],VUE='-1.4 -4.6 5.8 5';
function suites(id,P,fin,apres){
  const e=$(id),S=e.querySelector('svg'),m=e.querySelector('.mot'),L=[],a=P.at(-1),av=P.at(-2),N=[[a[0]-1,a[1]],[a[0]+1,a[1]],[a[0],a[1]+1]].filter(q=>!egal(q,av));
  S.setAttribute('viewBox',VUE);S.innerHTML=G(P,L);
  const essai=q=>{
    if(L.length===N.length||Math.abs(q[0]-a[0])+Math.abs(q[1]-a[1])!==1)return;
    if(!N.some(k=>egal(k,q))){S.innerHTML=G(P,L,{faux:q});dire(m,`Impossible : le chemin ${egal(q,av)?'revient sur lui-même':'redescend'}.`,'faux');return}
    if(!L.some(k=>egal(k,q)))L.push(q);S.innerHTML=G(P,L);
    if(L.length<N.length)dire(m,`${L.length} façon${L.length>1?'s':''} trouvée${L.length>1?'s':''}. Il en manque encore.`);
    else{dire(m,fin,'bien');apres()}
  };
  S.onclick=v=>{const k=S.getScreenCTM().inverse(),x=k.a*v.clientX+k.e,y=-(k.d*v.clientY+k.f),q=[Math.round(x),Math.round(y)];if(Math.hypot(x-q[0],y-q[1])<.49)essai(q)};
  S.onkeydown=v=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[v.key];if(d){v.preventDefault();essai([a[0]+d[0],a[1]+d[1]])}};
}
const HOR=[[0,0],[0,1],[1,1],[1,2],[2,2]],VER=[[0,0],[0,1],[1,1],[2,1],[2,2]],montrer=i=>{$(i).hidden=false};
suites('e-h',HOR,'2 façons : tout droit ou vers le haut.',()=>montrer('e-v'));
suites('e-v',VER,'3 façons : à gauche, à droite ou vers le haut.',()=>montrer('e-n'));
const n=$('e-n');n.querySelector('svg').setAttribute('viewBox',VUE);n.querySelector('svg').innerHTML=G(VER,[],{efface:true});
n.querySelector('.choix').onclick=v=>{
  const b=v.target.closest('button');if(!b||b.disabled)return;const m=n.querySelector('.mot');
  if(b.dataset.r==='1'){n.querySelectorAll('button').forEach(k=>{k.disabled=true;k.classList.remove('bad')});b.classList.add('ok');
    dire(m,`Juste ! Il reste un chemin de longueur n, et chaque chemin de longueur n convient : il y en a ${u('n')}.`,'bien');montrer('e-c')}
  else{b.classList.add('bad');dire(m,'Non. Le chemin avait n+1 traits et on en efface un. Quelle est la longueur du chemin qui reste ?','faux')}
};
const c=$('e-c'),C=[...c.querySelectorAll('select')];
C.forEach(s=>s.onchange=()=>{
  s.classList.remove('ok','bad');if(!s.value)return;const o=s.value===s.dataset.v;s.classList.add(o?'ok':'bad');s.disabled=o;const m=c.querySelector('.mot');
  if(!o)dire(m,s.dataset.v==='n'?'Non. Regarde le résultat du c).':'Non. On compte ici tous les chemins de longueur n+1.','faux');
  else if(C.every(k=>k.disabled)){dire(m,'Bravo ! La formule est démontrée.','bien');montrer('demo')}else dire(m,'Juste. Continue.','bien')});
}
