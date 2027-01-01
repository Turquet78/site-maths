/* =====================================================================
   Les letchis (Turquet, janvier 2027) : une question réussie = un letchi, une seule fois.
   Chargé par chaque sujet de maths-etonnantes.html. Rien à déclarer : toutes les pages
   écrivent « Bravo… » quand une question est réussie ; la <section id="…"> qui montre ce mot
   est la question gagnée. Ils sont gardés sur l'appareil (localStorage), sans compte.
   ===================================================================== */
window.LETCHIS=(()=>{
const CLE='letchis';
const lire=()=>{try{const o=JSON.parse(localStorage.getItem(CLE));return o&&typeof o==='object'&&!Array.isArray(o)?o:{}}catch{return{}}};
const combien=p=>{const o=lire(),n=q=>Array.isArray(o[q])?o[q].length:0;return p?n(p):Object.keys(o).reduce((s,q)=>s+n(q),0)};
const mots=n=>n+(n>1?' letchis':' letchi');
const image='<img src="decor/letchi.webp" alt="" width="192" height="263">';
const page=(location.pathname.split('/').pop()||'').replace(/\.html$/,'');
const style=document.createElement('style');
style.textContent=`.l-total{display:inline-flex;align-items:center;gap:.4rem;font:700 1.15rem/1 'Kalam',cursive;color:#a3152a;white-space:nowrap}.l-total img{height:30px;width:auto}
header .l-total{float:right;min-height:44px}
#l-gain{position:fixed;left:50%;bottom:max(18px,env(safe-area-inset-bottom));z-index:50;transform:translate(-50%,160%);display:flex;align-items:center;gap:.7rem;width:max-content;max-width:calc(100vw - 24px);padding:.6rem 1.2rem;border:2px solid #d3202f;border-radius:16px;background:#fff;color:#1e2a4a;font:700 1.25rem/1.25 'Kalam',cursive;box-shadow:0 6px 22px rgba(30,42,74,.25);visibility:hidden;transition:transform .45s cubic-bezier(.2,1.4,.5,1),visibility 0s .45s;pointer-events:none}
#l-gain.la{transform:translate(-50%,0);visibility:visible;transition:transform .45s cubic-bezier(.2,1.4,.5,1)}#l-gain img{height:46px;width:auto}
@media (prefers-reduced-motion:reduce){#l-gain,#l-gain.la{transition:none}}@media print{#l-gain{display:none}}`;
document.head.append(style);
let total,boite,att=0;
function afficher(){if(total){const n=combien();total.hidden=!n;total.innerHTML=image+`<span>${mots(n)}</span>`}}
function gagner(section){
  const o=lire(),L=Array.isArray(o[page])?o[page]:[];if(L.includes(section))return;
  o[page]=[...L,section];try{localStorage.setItem(CLE,JSON.stringify(o))}catch{return}   /* rien n'est gardé : on ne promet rien */
  afficher();const n=combien();boite.innerHTML=image+`<span>${n===1?'Ton premier letchi !':'Un letchi de plus ! Tu en as '+n+'.'}</span>`;
  boite.classList.add('la');clearTimeout(att);att=setTimeout(()=>boite.classList.remove('la'),3800);
}
function guetter(){
  total=document.createElement('span');total.className='l-total';document.querySelector('header')?.append(total);
  boite=document.createElement('div');boite.id='l-gain';boite.setAttribute('role','status');document.body.append(boite);afficher();
  new MutationObserver(l=>{for(const m of l){const e=m.target.nodeType===1?m.target:m.target.parentElement,s=e?.closest('section');
    if(!s||!m.type)continue;
    const dit=m.type==='characterData'?[m.target]:[...m.addedNodes];
    if(dit.some(x=>/^\s*Bravo\b/.test(x.textContent))||(dit.length&&/^\s*Bravo\b/.test(e.textContent)))gagner(s.id||'s'+[...document.querySelectorAll('section')].indexOf(s))}
  }).observe(document.body,{childList:true,subtree:true,characterData:true});
}
return{combien,mots,image,guetter};
})();
if(!document.documentElement.hasAttribute('data-letchis'))LETCHIS.guetter();
