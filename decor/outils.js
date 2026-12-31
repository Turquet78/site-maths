/* outils communs à tortue.html et tournesol.html (Turquet, décembre 2026) */
const $=i=>document.getElementById(i),insec=t=>t.replace(/ ([?!:;»])(?=[\s<.,]|$)/g,'\u00a0$1').replace(/« /g,'«\u00a0'),mot=(e,t,c='')=>{e.innerHTML=insec(t);e.className='mot '+c};
const calme=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,vers=i=>$(i).scrollIntoView({behavior:calme()?'auto':'smooth'});
const pgcd=(a,b)=>b?pgcd(b,a%b):a,virg=x=>String(x).replace('.',','),INK='#1e2a4a';
/* {a|b} : une fraction empilée */
const M=t=>insec(t).replace(/\{([^{}|]*)\|([^{}|]*)\}/g,(_,a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`);
document.querySelectorAll('.m').forEach(e=>{e.innerHTML=M(e.innerHTML)});
const net=v=>virg(v.trim().replace(/[\s°]/g,''));
const juger=I=>{for(const i of I){const v=net(i.value);i.classList.remove('ok','bad');if(v){const j=v===i.dataset.v;i.classList.add(j?'ok':'bad');i.disabled=j}}
  return I.some(i=>i.classList.contains('bad'))?'faux':I.some(i=>!i.value.trim())?'vide':'bien'};
const lever=(I,m)=>I.forEach(i=>{i.addEventListener('input',()=>{i.classList.remove('bad');mot(m,'')})});
/* des questions qui s'ouvrent l'une après l'autre : un choix (c) ou un nombre (v) */
function etapes(boite,L,fin=()=>{},i=0){if(i===L.length){fin();return}const E=L[i],d=document.createElement('div');d.className='etape';boite.append(d);
  d.innerHTML=`<h3>${E.h}</h3><p>${M(E.q)}</p>`+(E.c?`<div class="bar choix">${E.c.map((c,k)=>`<button data-k="${k}">${M(c[0])}</button>`).join('')}</div>`:`<form class="bar"><input type="text" inputmode="decimal" autocomplete="off" data-v="${E.v}" aria-label="ta réponse"><button>Vérifier</button></form>`)+'<p class="mot" role="status"></p>';
  const q=d.querySelector('.mot'),suite=()=>etapes(boite,L,fin,i+1);
  if(E.v){const I=[d.querySelector('input')];lever(I,q);d.querySelector('form').onsubmit=e=>{e.preventDefault();const r=juger(I);if(r==='bien'){d.querySelector('button').remove();mot(q,M(E.oui),'bien');suite()}else mot(q,r==='faux'?M(E.non):'Complète la case.',r==='faux'?'faux':'')};return}
  d.querySelector('.choix').onclick=e=>{const k=e.target.closest('button');if(!k||k.disabled)return;const c=E.c[k.dataset.k];if(!c[1]){k.classList.add('bad');mot(q,M(c[2]),'faux');return}
    d.querySelectorAll('button').forEach(j=>{j.disabled=true;j.classList.remove('bad')});k.classList.add('ok');mot(q,M(c[2]),'bien');suite()}}
/* un réglage : une barre et ses boutons − et + */
document.querySelectorAll('.regl[data-id]').forEach(e=>{const{id,nom,min,max,pas,val,gros}=e.dataset,b=(d,t)=>`<button data-d="${d}" aria-label="${nom} : ${d}">${t}</button>`;
  e.innerHTML=`<label for="${id}">${nom} <output id="${id}v"></output></label><div>${b(-(gros||pas),'−')}${gros?b(-pas,'‹'):''}<input type="range" id="${id}" min="${min}" max="${max}" step="${pas}" value="${val}">${gros?b(pas,'›'):''}${b(gros||pas,'+')}</div>`;
  e.onclick=v=>{const k=v.target.closest('button');if(k){const r=$(id);r.value=+(+r.value+ +k.dataset.d).toFixed(2);r.dispatchEvent(new Event('input'))}}});
/* le dessin d'un canvas, partagé sur tablette, téléchargé ailleurs */
const garderImage=(C,nom,m)=>C.toBlob(async k=>{const F=new File([k],nom,{type:'image/png'});
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[F]})){try{await navigator.share({files:[F]})}catch{}return}
  const a=document.createElement('a');a.href=URL.createObjectURL(k);a.download=nom;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);mot(m,'Image enregistrée dans tes téléchargements.','bien')});
/* une animation : pas(u) pour u de 0 à 1, puis fin() ; rend une fonction qui l'arrête */
const animer=(ms,pas,fin)=>{if(calme()){fin();return()=>{}}let t0,id,stop=false;const f=t=>{if(stop)return;t0??=t;const u=(t-t0)/ms;if(u<1){pas(u);id=requestAnimationFrame(f)}else fin()};id=requestAnimationFrame(f);return()=>{stop=true;cancelAnimationFrame(id)}};
