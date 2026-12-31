/* coloriages.html (Turquet, décembre 2026) : compter les coloriages d'un graphe, le polynôme chromatique, et le théorème de June Huh. */
{
const $=i=>document.getElementById(i),mot=(e,t,c='')=>{e.innerHTML=t;e.className='mot '+c};
const NOM=['blanc','bleu','jaune','rouge'],txt=(x,y,t)=>`<text class="et" x="${x}" y="${y}">${t}</text>`;
/* un point se touche ou s'active au clavier ; la zone sensible est plus large que le dessin */
const activer=(F,f)=>{const g=e=>{const c=e.target.closest('[data-i]');return c?+c.dataset.i:-1};F.addEventListener('click',e=>{const i=g(e);if(i>=0)f(i)});F.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const i=g(e);if(i<0)return;e.preventDefault();f(i);F.querySelector(`[data-i="${i}"]`).focus()})};
/* ---- question 1 */
const T=[[110,24],[45,126],[175,126]],L=[[0,1],[1,2],[0,2]];let K,V;const km=$('k-mot');
function kvoir(mal=[]){$('k-fig').innerHTML=L.map(([a,b],n)=>`<path class="lien${mal.includes(n)?' mal':''}" d="M${T[a]}L${T[b]}"/>`).join('')+T.map(([x,y],i)=>`<g data-i="${i}" tabindex="0" role="button" aria-label="Point ${'ABC'[i]}, ${NOM[K[i]]}"><circle cx="${x}" cy="${y}" r="24" fill="transparent"/><circle class="pt${K[i]?' c'+K[i]:''}" cx="${x}" cy="${y}" r="16"/>${txt(x,y,'ABC'[i])}</g>`).join('');$('k-nb').textContent=V.length;
  $('k-liste').innerHTML=V.map(v=>`<svg viewBox="30 5 160 140" aria-hidden="true">${L.map(([a,b])=>`<path class="lien" d="M${T[a]}L${T[b]}"/>`).join('')}${T.map(([x,y],i)=>`<circle class="pt c${v[i]}" cx="${x}" cy="${y}" r="18"/>`).join('')}</svg>`).join('');$('k-fin').hidden=V.length<6;$('k-ok').disabled=$('k-aide').disabled=V.length>5}
const kneuf=()=>{K=[0,0,0];V=[];mot(km,'');kvoir()};
activer($('k-fig'),i=>{K[i]=K[i]%3+1;mot(km,'');kvoir()});
$('k-ok').onclick=()=>{if(K.includes(0)){mot(km,'Colorie d’abord les trois points.');return}const mal=L.map(([a,b],n)=>K[a]===K[b]?n:-1).filter(n=>n>=0);if(mal.length){mot(km,'Non. Deux points reliés ont la même couleur.','faux');kvoir(mal);return}
  if(V.some(v=>v.join()===K.join())){mot(km,'Tu l’as déjà trouvé. Change les couleurs.');return}V.push([...K]);mot(km,V.length>5?'Bravo ! Tu les as tous trouvés.':'Bien ! Cherches-en un autre.','bien');kvoir()};
$('k-aide').onclick=()=>mot(km,'Garde la même couleur pour A, et échange celles de B et de C. Puis change la couleur de A.');$('k-zero').onclick=kneuf;kneuf();
/* ---- question 2 */
{const f=$('n2-form'),m=$('n2-mot'),I=[...f.querySelectorAll('input')];for(const i of I)i.oninput=()=>{i.classList.remove('bad');mot(m,'')};
f.onsubmit=e=>{e.preventDefault();let faux=0,vide=0;for(const i of I){if(i.disabled)continue;const v=i.value.trim();if(!v){vide++;continue}const ok=/^\d+$/.test(v)&&+v===+i.dataset.v;i.classList.toggle('ok',ok);i.classList.toggle('bad',!ok);i.disabled=ok;if(!ok)faux++}
  if(faux)mot(m,'Regarde les cases rouges et recommence.','faux');else if(vide)mot(m,'Il reste des cases à compléter.');else{mot(m,'Bravo ! Tout est juste.','bien');$('n2-fin').hidden=false;$('n2-aide').disabled=f.querySelector('.plein').disabled=true}};
$('n2-aide').onclick=()=>mot(m,'Chaîne avec 3 couleurs : 3 choix, puis 2, puis encore 2. Le dernier point ne touche que celui du milieu.')}
/* ---- question 3 : démonstration par étapes */
const x=s=>`<span class="m">${s.replace(/ /g,'\u00a0').replace(/\^(\d)/g,'<sup>$1</sup>').replace(/(<[^>]*>)|([a-z]|P)/g,(t,b,l)=>b||`<i class="x">${l}</i>`)}</span>`;
function etapes(p,Q,avant){let i=0;const m=$(p+'-mot'),C=$(p+'-choix'),poser=()=>{avant(i);$(p+'-q').innerHTML=`<h3>Étape ${i+1}</h3><p>${Q[i][0].replace(/ \?/g,'\u00a0?')}</p>`;C.innerHTML=Q[i].slice(1).map((c,n)=>`<button data-n="${n+1}">${c[0]}</button>`).join('')};
  C.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const c=Q[i][b.dataset.n];if(!c[1]){b.classList.add('bad');mot(m,'Non. '+c[2],'faux');return}
    mot(m,'Juste ! '+c[2],'bien');if(++i<Q.length){poser();C.firstChild.focus({preventScroll:true})}else{b.classList.add('ok');C.querySelectorAll('button').forEach(z=>z.disabled=true);avant(i);$(p+'-fin').hidden=false}};poser()}
const pt=(a,b,n,c='')=>`<circle class="pt ${c}" cx="${a}" cy="${b}" r="13"/>${txt(a,b,n)}`,li=(d,c='')=>`<path class="lien ${c}" d="${d}"/>`;
const A=[30,24],B=[30,106],Cc=[120,106],D=[120,24];
etapes('s3',[['On enlève le lien entre A et D. Il reste une chaîne. Combien a-t-elle de coloriages ?',[x('x^4'),0,'Deux points reliés n’ont pas la même couleur.'],[x('x(x − 1)^3'),1,`${x('x')} choix pour A, puis ${x('x − 1')} pour chacun des trois autres.`],[x('x(x − 1)(x − 2)(x − 3)'),0,'C’est quand les quatre points sont tous reliés entre eux.']],
 ['On remet le lien. Quels coloriages de la chaîne faut-il enlever ?',['Ceux où A et D ont la même couleur',1,'Ce sont les seuls interdits par le nouveau lien.'],['Ceux où A et D ont des couleurs différentes',0,'Ceux-là vont très bien avec le lien.'],['Ceux où A et C ont la même couleur',0,'A et C ne sont pas reliés.']],
 ['Si A et D ont la même couleur, on peut les coller en un seul point. Quel graphe obtient-on ?',['Une chaîne de 3 points',0,'Le point collé est relié à B et à C, et B est relié à C.'],['Un carré',0,'Il ne reste que 3 points.'],['Un triangle',1,`Il a ${x('x(x − 1)(x − 2)')} coloriages.`]],
 [`On calcule ${x('x(x − 1)^3 − x(x − 1)(x − 2)')}. Que trouve-t-on en développant ?`,[x('x^4 − 4x^3 + 6x^2 − 3x'),1,'Avec 3 couleurs, cela donne 18 coloriages.'],[x('x^4 − 3x^3 + 3x^2 − x'),0,'C’est seulement la chaîne. Enlève le triangle.'],[x('x^4 − 2x^3 + x'),0,'Attention : il faut enlever le triangle, pas l’ajouter.']]],
 i=>{$('s3-fig').innerHTML=i===3?li('M75 24L30 106H120Z')+pt(75,24,'AD','c1')+pt(...B,'B')+pt(...Cc,'C'):li(`M${A}L${B}L${Cc}L${D}`)+li(`M${A}L${D}`,i<3?'non':'')+pt(...A,'A',i===1||i===2?'c1':'')+pt(...B,'B')+pt(...Cc,'C')+pt(...D,'D',i===1||i===2?'c1':'')});
/* ---- question 4 : le polynôme se calcule en enlevant un lien puis en collant ses points */
const H=[0,1,2,3,4,5].map(k=>[100+72*Math.sin(k*Math.PI/3),90-72*Math.cos(k*Math.PI/3)]);let E,pris;
function poly(n,L){if(!L.length){const p=Array(n+1).fill(0);p[n]=1;return p}const[[a,b],...R]=L,c=new Map();for(let[u,v]of R){if(u===b)u=a;if(v===b)v=a;if(u!==v)c.set(Math.min(u,v)+'-'+Math.max(u,v),[Math.min(u,v),Math.max(u,v)])}const p=poly(n,R);poly(n-1,[...c.values()]).forEach((v,i)=>p[i]-=v);return p}
function jvoir(){$('j2-fig').innerHTML=E.map(([a,b])=>`<path class="lien" d="M${H[a]}L${H[b]}"/>`).join('')+H.map(([u,v],i)=>`<g data-i="${i}" tabindex="0" role="button" aria-label="Point ${i+1}"><circle cx="${u}" cy="${v}" r="18" fill="transparent"/><circle class="pt${pris===i?' choisi':''}" cx="${u}" cy="${v}" r="10"/></g>`).join('');
  const p=poly(6,E),c=p.slice(1).reverse(),M=Math.max(...c.map(Math.abs));while(c.length>1&&!c[c.length-1])c.pop();
  $('j2-bat').innerHTML='<path d="M10 132H220" stroke="#1e2a4a"/>'+c.map((v,i)=>{const h=Math.abs(v)/M*105;return`<rect class="bat" x="${16+i*34}" y="${132-h}" width="26" height="${h}"/>${txt(29+i*34,123-h,Math.abs(v))}`}).join('');
  $('j2-pol').innerHTML=x('P(x) = ')+c.map((v,i)=>{const d=6-i,a=Math.abs(v);return`<span class="m">${i?(v<0?'− ':'+ '):''}</span>`+x((a>1?a:'')+'x'+(d>1?'^'+d:''))}).join(' ')}
const jneuf=()=>{E=[];pris=-1;mot($('j2-mot'),'');jvoir()};
activer($('j2-fig'),i=>{if(pris<0)pris=i;else if(pris===i)pris=-1;else{const a=Math.min(i,pris),b=Math.max(i,pris),n=E.findIndex(l=>l[0]===a&&l[1]===b);if(n<0)E.push([a,b]);else E.splice(n,1);pris=-1}mot($('j2-mot'),pris<0?'':'Touche un deuxième point.');jvoir()});
$('j2-tout').onclick=()=>{E=[];for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)E.push([a,b]);pris=-1;mot($('j2-mot'),'');jvoir()};$('j2-zero').onclick=jneuf;$('j2-rep').onclick=()=>{$('j2-fin').hidden=false};jneuf();
}
