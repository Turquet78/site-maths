/* =====================================================================
   Les trois classes de l'accueil, la figure du sinus, l'énigme du jour, le cadre des algues
   et « Ma façon d'enseigner » sont SOUS L'EAU ; ce qu'on survole en ressort
   (Turquet, décembre 2026). Chargé par router() (index.html) sur l'accueil SEUL.
   - le bloc entier (cadre, photo, textes, dessins) est recopié sur une toile, qu'un
     nuanceur WebGL fait onduler ; dessous, les vrais éléments restent en place et se
     cliquent. La figure du sinus tourne : elle se recopie à chaque image ;
   - l'énigme OUVERTE reste hors de l'eau, même quand la souris s'en va ; refermée, elle y rentre ;
   - au survol, l'eau s'ouvre du centre vers les bords ; quand la souris s'en va, elle
     rentre par les bords, se referme au centre et une onde en repart ;
   - à la souris, la toile s'agrandit de LARGE px le temps d'une onde : les vagues s'éteignent d'elles-mêmes
     au lieu d'être coupées par un cadre (Turquet, décembre 2026). Au repos, et au doigt, rien ne change ;
   - un navigateur ne garde qu'environ 16 toiles 3D et coupe les autres sans prévenir : un bloc n'en a
     une que près de l'écran (approche, lacher) ; elle passe d'un bloc à l'autre (libres), 13 au plus ;
   - sans WebGL, les cartes ordinaires ; « moins d'animations » : l'eau est immobile.
   ===================================================================== */
(()=>{
const VERT='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FRAG=`precision highp float;
uniform vec2 S;uniform float t,v,d,age,z,ouv,fil,clos,X;uniform vec2 P;uniform sampler2D I;
/* S taille du bloc et de ses 64 px, X ce que la toile a de plus de chaque côté pendant une onde, v eau 0..1, z enfoncement 0..1, ouv l'ouverture de l'eau 0..1 (elle s'ouvre du centre à la sortie, rentre par les bords à l'entrée), fil la force du bourrelet, clos secondes depuis que l'eau s'est refermée, age secondes depuis le passage de la surface, P pointeur */
float caust(vec2 p){vec2 i=p;float c=1.;for(int k=0;k<4;k++){float T=t*.7*(1.-3.5/float(k+1));
 i=p+vec2(cos(T-i.x)+sin(T+i.y),sin(T-i.y)+cos(T+i.x));c+=1./length(vec2(p.x/(sin(i.x+T)/.005),p.y/(cos(i.y+T)/.005)));}
 c/=4.;c=1.17-pow(c,1.4);return min(pow(abs(c),8.),1.3);}
float boite(vec2 q){vec2 c=abs(q)-(S*.5-64.)+18.;return length(max(c,0.))+min(max(c.x,c.y),0.)-18.;}
void main(){
 vec2 p=vec2(gl_FragCoord.x,(S.y+2.*X)*d-gl_FragCoord.y)/d-X,q=p-S*.5;
 float b=boite(q);
 /* l'onde que fait la carte en passant : elle part du bord, vers l'extérieur et vers l'intérieur */
 float x=abs(b)-age*62.,onde=sin(x*.32)*exp(-x*x*.0035)*exp(-age*1.5)*step(0.,age);
 /* la sortie : l'eau s'ouvre au centre ; f<0 déjà à l'air, f>0 encore sous l'eau, f=0 le bourrelet d'eau repoussée */
 vec2 dm=S*.5-64.;float mi=min(dm.x,dm.y),an=atan(q.y,q.x),marche=smoothstep(0.,.08,ouv)*fil;
 /* le contour : un rectangle arrondi au bord de la carte, qui devient un ovale lisse en approchant du centre */
 vec2 w=abs(q)/dm+1e-4;float lw=length(w),pu=mix(2.,5.,smoothstep(.25,1.,lw)),L=pow(pow(w.x,pu)+pow(w.y,pu),1./pu);
 float dist=mix((L-1.)*mi,b,smoothstep(-6.,18.,b));
 dist+=(sin(an*3.+t*1.6)+.6*sin(an*5.-t*2.1))*3.*smoothstep(.3,1.,lw);
 float f=dist-mix(-mi-14.,92.,ouv);
 float v=v*mix(1.,smoothstep(-5.,5.,f),step(.0001,ouv));
 float crete=exp(-f*f*.009)*marche,suite=(f<0.?sin(f*.21)*exp(f*.028):0.)*marche*smoothstep(-6.,8.,b);
 /* l'eau s'est refermée : une onde légère part du centre vers l'extérieur */
 float rc=length(q),xc=rc-clos*225.,force=exp(-clos*.75)*step(0.,clos)*(1.-smoothstep(1.5,2.2,clos));
 float ride=(xc<0.?cos(xc*.17)*exp(xc*.03):exp(-xc*xc*.006))*force;
 vec2 g=p-P;float r=length(g);
 vec2 o=vec2(sin(p.y*.042+t*1.9)+.5*sin(p.y*.1-t*2.6),sin(p.x*.036+t*1.6)+.4*sin(p.x*.09+t*2.3))*1.15*v;
 o+=g/(r+1.)*sin(r*.13-t*6.)*1.5*exp(-r*.018)*v;
 o+=normalize(q+.01)*onde*7.;
 o-=q/(rc+6.)*ride*8.;
 o-=normalize(q+.01)*crete*sign(f)*(1.-exp(-abs(f)*.2))*13.;
 vec2 u=(q/(1.-.065*z)+o)/S+.5;
 vec4 c=texture2D(I,u);
 float e=.0007*v;c.r=texture2D(I,u+vec2(e,0.)).r;c.b=texture2D(I,u-vec2(e,0.)).b;
 float h=clamp(p.y/S.y,0.,1.);
 vec3 eau=mix(vec3(.55,.90,.94),vec3(.36,.78,.86),h);
 vec3 col=c.rgb*mix(vec3(1.),vec3(.86,.98,1.),v);
 /* le voile d'eau couvre moins les tons sombres : le nom de la classe reste lisible */
 float clair=smoothstep(.12,.75,dot(c.rgb,vec3(.3,.59,.11)));
 col=mix(col*mix(1.,mix(.86,1.,clair),v),eau*c.a,mix(.07,.32,clair)*v);
 if(c.a>0.)col+=vec3(.72,1.,.95)*caust(mod((p+o)*.02,6.2831)-250.)*.5*v*c.a;
 /* la surface, vue de dessus : crêtes claires, creux sombres, éteintes avant le bord de la toile */
 float bord=1.-smoothstep(38.,62.+X,b);
 float l=max(onde,0.)*.75*bord,s=max(-onde,0.)*.28*bord;
 float eclat=exp(-(f+3.)*(f+3.)*.09)*marche,ventre=exp(-(f-9.)*(f-9.)*.012)*marche;
 l+=(eclat*.95+ventre*.22+max(suite,0.)*.5)*bord;s+=(exp(-(f+13.)*(f+13.)*.02)*marche*.3+max(-suite,0.)*.2)*bord;l+=max(ride,0.)*.75*bord;s+=max(-ride,0.)*.34*bord;l=min(l,1.);
 float A=c.a;col=col*(1.-s)+vec3(.9,1.,1.)*l*(1.-.4*A);A=min(1.,A+(l+s)*(1.-A));
 gl_FragColor=vec4(min(col,vec3(A)),A);}`;
/* les toiles 3D que plus aucun bloc n'occupe, prêtes à resservir, et le nombre de celles qui vivent */
const libres=[],PLAFOND=13;let vivantes=0;
const jeter=t=>{t.g.getExtension('WEBGL_lose_context')?.loseContext()};
/* les blocs plongent l'un après l'autre : la page répond entre deux */
let tour=Promise.resolve();const image=()=>new Promise(requestAnimationFrame);
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches,M=64,LARGE=calme||!matchMedia('(hover:hover) and (pointer:fine)').matches?0:220;
/* Recopie un élément de la page, et tout ce qu'il contient, sur la toile g (déjà à l'échelle d) ;
   R est le coin haut gauche de la toile dans la fenêtre. Ne sait faire que ce que l'accueil montre. */
function recopier(g,racine,R,d){
  const visible=c=>c&&c!=='transparent'&&c!=='none'&&!/,\s*0\)$/.test(c);
  const encre=(c,s)=>c==='currentcolor'?s.color:c;
  const police=s=>`${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
  const mots=(n,s)=>{const k=document.createRange();g.fillStyle=s.color;g.font=police(s);g.textAlign='left';const m=g.measureText('x'),h=m.fontBoundingBoxAscent+m.fontBoundingBoxDescent;
    /* lettres espacées : une par une, à la place que la page leur donne */
    for(const w of n.data.matchAll(parseFloat(s.letterSpacing)?/\S/g:/\S+/g)){k.setStart(n,w.index);k.setEnd(n,w.index+w[0].length);const q=k.getBoundingClientRect();if(q.width)g.fillText(s.textTransform==='uppercase'?w[0].toUpperCase():w[0],q.left-R.left,q.top-R.top+(q.height-h)/2+m.fontBoundingBoxAscent)}};
  function trait(e,s,o){
    const m=e.getScreenCTM();if(!m)return;const N=k=>e[k].baseVal.value,t=e.tagName;let p=null;
    if(t==='path')p=new Path2D(e.getAttribute('d')||'');
    else if(t==='circle'){p=new Path2D();p.arc(N('cx'),N('cy'),N('r'),0,7)}
    else if(t==='ellipse'){p=new Path2D();p.ellipse(N('cx'),N('cy'),N('rx'),N('ry'),0,0,7)}
    else if(t==='line'){p=new Path2D();p.moveTo(N('x1'),N('y1'));p.lineTo(N('x2'),N('y2'))}
    else if(t==='rect'){p=new Path2D();p.rect(N('x'),N('y'),N('width'),N('height'))}
    else if(t!=='text')return;
    g.save();g.setTransform(d*m.a,d*m.b,d*m.c,d*m.d,d*(m.e-R.left),d*(m.f-R.top));
    const F=visible(s.fill),S=visible(s.stroke)&&parseFloat(s.strokeWidth)>0;
    g.fillStyle=encre(s.fill,s);g.strokeStyle=encre(s.stroke,s);g.lineWidth=parseFloat(s.strokeWidth);g.lineCap=s.strokeLinecap;g.lineJoin=s.strokeLinejoin;
    if(s.strokeDasharray!=='none'){g.setLineDash(s.strokeDasharray.split(/[ ,]+/).map(parseFloat));g.lineDashOffset=parseFloat(s.strokeDashoffset)||0}
    let remplir,tracer;
    if(p){remplir=()=>g.fill(p);tracer=()=>g.stroke(p)}
    else{g.font=police(s);g.textAlign={middle:'center',end:'right'}[s.textAnchor]||'left';const x=+e.getAttribute('x')||0,y=+e.getAttribute('y')||0;remplir=()=>g.fillText(e.textContent,x,y);tracer=()=>g.strokeText(e.textContent,x,y)}
    const f=()=>{if(F){g.globalAlpha=o*s.fillOpacity;remplir()}},c=()=>{if(S){g.globalAlpha=o*s.strokeOpacity;tracer()}};
    if(/^stroke/.test(s.paintOrder)){c();f()}else{f();c()}
    g.restore();
  }
  function cadre(e,s,q){
    const x=q.left-R.left,y=q.top-R.top,b=parseFloat(s.borderTopWidth)||0,r=Math.min(parseFloat(s.borderTopLeftRadius)||0,q.height/2);
    if(visible(s.backgroundColor)){g.fillStyle=s.backgroundColor;g.beginPath();g.roundRect(x+b/2,y+b/2,q.width-b,q.height-b,Math.max(0,r-b/2));g.fill()}
    if(b&&visible(s.borderTopColor)&&parseFloat(s.borderLeftWidth)){g.strokeStyle=s.borderTopColor;g.lineWidth=b;g.beginPath();g.roundRect(x+b/2,y+b/2,q.width-b,q.height-b,Math.max(0,r-b/2));g.stroke()}
    else for(const[k,Y]of[['Top',y],['Bottom',y+q.height]]){const l=parseFloat(s[`border${k}Width`]);if(l){g.fillStyle=s[`border${k}Color`];g.fillRect(x,k==='Top'?Y:Y-l,q.width,l)}}
  }
  function pas(e,o,s=getComputedStyle(e)){
    if(s.display==='none')return;if(e!==racine)o*=s.opacity;   /* l'opacité du bloc entier s'applique déjà à la toile */
    if(o<=.003)return;
    const vu=s.visibility==='visible';g.globalAlpha=o;
    if(e instanceof SVGElement){if(vu)trait(e,s,o);if(e.tagName!=='text')for(const f of e.children)pas(f,o);return}
    const q=e.getBoundingClientRect();
    if(vu)cadre(e,s,q);
    if(e.tagName==='IMG'){g.save();g.beginPath();g.roundRect(q.left-R.left,q.top-R.top,q.width,q.height,parseFloat(s.borderTopLeftRadius)||0);g.clip();g.drawImage(e,q.left-R.left,q.top-R.top,q.width,q.height);g.restore();return}
    if(e.tagName==='INPUT'){g.fillStyle=s.color;g.font=police(s);g.textBaseline='middle';g.fillText(e.value,q.left-R.left+parseFloat(s.paddingLeft)+2,q.top-R.top+q.height/2);g.textBaseline='alphabetic';return}
    for(const f of e.childNodes)if(f.nodeType===3){if(vu&&f.data.trim()){g.globalAlpha=o;mots(f,s)}}else if(f.nodeType===1&&!f.classList.contains('eau'))pas(f,o);
  }
  return pas(racine,1);
}
/* vif : 0, le bloc ne change pas (les classes) ; .5, un simple cadre, qu'un toucher sort de l'eau
   jusqu'à ce qu'on touche ailleurs (ses liens s'ouvrent toujours) ; 1, il change quand on s'en sert (l'énigme) ;
   2, il bouge tout le temps (le sinus) */
function equiper(a,vif){
  if(a.dataset.eau)return;a.dataset.eau=1;
  const boite=document.createElement('span'),fin=new AbortController(),ecoute={signal:fin.signal};boite.className='eau';boite.setAttribute('aria-hidden','true');
  boite.style.inset=-(M+(parseFloat(getComputedStyle(a).borderTopWidth)||0))+'px';a.appendChild(boite);
  const photo=a.querySelector('img');
  let toile=null,gl=null,U={},c=null,k=null,taille='',marge=0,vise=1,v=1,z=1,ouv=0,fil=1,vit=.85,ferme=-1e9,id=0,av=0,choc=-1e9,vu=true,lent=0,pres=false,prepare=false,pertes=0,allege=ALLEGE.niveau>1?2:0,P=[-999,-999];
  /* le bloc tel qu'il est à l'écran ; .dessous, qui le cache, est ôté le temps de lire son cadre */
  function copie(d){
    const W=Math.round(boite.clientWidth*d),H=Math.round(boite.clientHeight*d);k=k||document.createElement('canvas');if(k.width!==W||k.height!==H){k.width=W;k.height=H}
    const g=k.getContext('2d'),cache=a.classList.contains('dessous');
    g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.scale(d,d);
    if(cache)a.classList.remove('dessous');
    recopier(g,a,boite.getBoundingClientRect(),d);
    if(cache)a.classList.add('dessous');
    return k;
  }
  /* une toile prête à dessiner ; null : pas de 3D ici ; false : pas maintenant */
  async function fabriquer(){
    if(vivantes>=PLAFOND)return false;
    const c=document.createElement('canvas'),g=c.getContext('webgl',{premultipliedAlpha:true,antialias:false}),U={},t={c,g,U,perdue:null,morte:false};
    if(!g)return null;
    vivantes++;c.addEventListener('webglcontextlost',()=>{if(t.morte)return;t.morte=true;vivantes--;const n=libres.indexOf(t);if(n>=0)libres.splice(n,1);t.perdue?.()});
    const pr=g.createProgram();
    for(const[ty,sr]of[[g.VERTEX_SHADER,VERT],[g.FRAGMENT_SHADER,FRAG]]){const s=g.createShader(ty);g.shaderSource(s,sr);g.compileShader(s);g.attachShader(pr,s)}
    g.bindAttribLocation(pr,0,'a');g.linkProgram(pr);
    /* préparé en arrière-plan quand le navigateur le permet : demander l'état trop tôt figerait la page */
    const para=g.getExtension('KHR_parallel_shader_compile');
    while(para&&a.isConnected&&!g.isContextLost()&&!g.getProgramParameter(pr,para.COMPLETION_STATUS_KHR))await image();
    if(!a.isConnected||!g.getProgramParameter(pr,g.LINK_STATUS)){jeter(t);return false}g.useProgram(pr);
    g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
    g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
    for(const k of['S','t','v','d','P','age','z','ouv','fil','clos','X'])U[k]=g.getUniformLocation(pr,k);
    g.bindTexture(g.TEXTURE_2D,g.createTexture());g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
    for(const[k,w]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,w);
    return t;
  }
  async function ouvrir(){
    const t=libres.pop()||await fabriquer();if(!t)return t;
    toile=t;c=t.c;U=t.U;gl=t.g;c.style.cssText='';gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    t.perdue=()=>{lacher();if(++pertes<9)setTimeout(approche,600)};
    boite.replaceChildren(c);a.classList.add('eau-ok');return true;
  }
  /* rend la toile 3D : le bloc redevient un cadre ordinaire, hors de l'écran */
  function lacher(){const t=toile;toile=gl=null;cancelAnimationFrame(id);id=0;taille='';marge=0;a.classList.remove('dessous');boite.replaceChildren();if(t){t.perdue=null;if(!t.morte)libres.push(t)}}
  function finir(){fin.abort();lacher();oeil.disconnect();loin.disconnect();a.classList.remove('eau-ok');boite.remove();
    if(!document.querySelector('.eau'))libres.splice(0).forEach(jeter)}   /* l'accueil a été quitté */
  /* près de l'écran, le bloc prend une toile 3D ; les blocs plongent l'un après l'autre */
  function approche(){
    if(!pres||gl||prepare||fin.signal.aborted)return;prepare=true;
    tour=tour.then(()=>pres&&a.isConnected?ouvrir():false).catch(()=>false).then(ok=>image().then(()=>{
      prepare=false;if(ok===null||!a.isConnected)return finir();
      if(!ok){if(pres)setTimeout(approche,600);return}
      if(!pres)return lacher();
      lance();
      if(photo)for(const s of[1000,4000])setTimeout(()=>{taille='';lance()},s)}))}   /* Safari peut rendre une photo vide à la première copie */
  function trace(t){
    id=0;if(!a.isConnected){finir();return}   /* l'accueil a été quitté */
    if(!vu&&taille)return;                                       /* hors de l'écran : rien ne se calcule */
    const repos=vise&&ouv===0&&z>=1&&t-choc>3500;   /* au repos sous l'eau : 30 images par seconde suffisent */
    if(repos&&t-av<30){id=requestAnimationFrame(trace);return}
    /* un appareil qui peine l'allège tout seul : moins de points, puis l'eau immobile au repos */
    if(repos){lent=t-av>75?lent+1:Math.max(0,lent-.25);if(lent>12&&allege<2){allege++;lent=0}}
    const dt=Math.min(50,t-av)/1000;av=t;
    const vers=(x,b,k)=>x+Math.sign(b-x)*Math.min(Math.abs(b-x),dt*k);
    if(calme){v=z=vise;ouv=0}
    else{
      /* le bord de l'eau : ouv 0 = tout est mouillé, 1 = l'eau est repoussée au-delà du cadre */
      const mi=Math.min(boite.clientWidth,boite.clientHeight)/2-M,cadre=1-Math.pow(1-(mi+26)/(mi+106),1/1.35);
      if(vise&&v<=0){v=1;fil=0;ouv=cadre;vit=cadre/.8}
      else if(!vise&&ouv===0){fil=0;vit=.85}
      fil=vers(fil,1,7);z=vers(z,vise,1.5);
      const avant=ouv;ouv=vers(ouv,vise?0:1,vit);
      /* l'onde part quand le trou n'a plus que 12 px de rayon : elle prolonge l'eau qui arrive */
      const presque=1-Math.pow(1-26/(mi+106),1/1.35);if(vise&&avant>presque&&ouv<=presque)ferme=t;
      if(!vise&&ouv>=1)v=ouv=0;                            /* plus d'eau */
    }
    const g=gl,W=boite.clientWidth,H=boite.clientHeight,d=allege?1:Math.min(vif?1.5:2,devicePixelRatio||1),age=calme||!vise?9:(t-choc)/1000;
    const fini=!vise&&v<=0,neuf=taille!==W+'/'+H+'/'+d;
    /* la toile n'est grande que le temps d'une onde : au repos, elle ne coûte rien de plus */
    const X=LARGE&&!allege&&!fini&&(ouv>0||t-choc<3500||t-ferme<2300)?LARGE:0,large=Math.round((W+2*X)*d),haut=Math.round((H+2*X)*d);
    if(X!==marge){marge=X;c.style.cssText=X?`width:${W+2*X}px;height:${H+2*X}px;margin:${-X}px`:''}
    if(c.width!==large||c.height!==haut){c.width=large;c.height=haut}
    if(neuf)taille=W+'/'+H+'/'+d;
    if(!fini&&(neuf||vif>1||(vif&&!repos)))g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,copie(d));
    else if(neuf)taille='';
    a.classList.toggle('dessous',!fini);
    g.viewport(0,0,c.width,c.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);
    if(fini)return;
    g.uniform2f(U.S,W,H);g.uniform1f(U.X,X);g.uniform1f(U.t,calme?3:t/1000%600);g.uniform1f(U.v,v*v*(3-2*v));g.uniform1f(U.z,z*z*(3-2*z));g.uniform1f(U.fil,fil);g.uniform1f(U.clos,calme?9:Math.min(9,(t-ferme)/1000));g.uniform1f(U.ouv,1-Math.pow(1-ouv,1.35));g.uniform1f(U.d,d);g.uniform1f(U.age,age);g.uniform2f(U.P,P[0],P[1]);
    g.drawArrays(g.TRIANGLES,0,3);
    if(!calme&&!(repos&&allege>1))id=requestAnimationFrame(trace);
  }
  const lance=()=>{if(gl&&!id){av=performance.now();id=requestAnimationFrame(trace)}};
  const plonge=o=>{o=o?1:0;if(vise===o)return;vise=o;choc=performance.now();taille='';lance()};   /* le bloc se recopie à chaque passage : une photo manquée au départ revient */
  const oeil=new IntersectionObserver(l=>{vu=l[l.length-1].isIntersecting;if(vu)lance()});
  let depart=0;
  const loin=new IntersectionObserver(l=>{pres=l[l.length-1].isIntersecting;clearTimeout(depart);
    if(!a.isConnected)finir();else if(pres)approche();else depart=setTimeout(()=>{if(gl)lacher()},250)},{rootMargin:'200px 0px'});
  /* dès que la photo et l'écriture sont là, la carte est sous l'eau */
  Promise.all([photo?photo.decode().catch(()=>{}):0,Promise.race([Promise.all(['700 28px Kalam','400 28px Kalam','400 18px "Patrick Hand"'].map(p=>document.fonts.load(p,'Seconde f′(x) θ'))),new Promise(r=>setTimeout(r,2500))]).catch(()=>{})])
    .then(()=>{if(!a.isConnected)return finir();addEventListener('resize',lance,ecoute);oeil.observe(a);loin.observe(a)});
  /* hors de l'eau : sous la souris, touché du doigt, atteint au clavier, ou ouvert (l'énigme) */
  let souris=false,doigt=false,clavier=false;
  const juger=()=>plonge(!(souris||doigt||clavier||a.querySelector('.en-tete[aria-expanded=true]')));
  const sur=(n,f,o=a)=>o.addEventListener(n,f,ecoute);
  sur('pointerenter',e=>{if(e.pointerType==='mouse'){souris=true;juger()}});
  sur('pointerleave',e=>{if(e.pointerType==='mouse'){P=[-999,-999];souris=false;juger()}});
  sur('pointermove',e=>{const r=boite.getBoundingClientRect();P=[e.clientX-r.left,e.clientY-r.top]});
  sur('focusin',e=>{clavier=e.target.matches(':focus-visible');juger()});
  sur('focusout',()=>{clavier=false;juger()});
  /* au doigt : chaque toucher d'une classe la fait sortir de l'eau ou y rentrer, sans ouvrir sa page ;
     son bouton « Entrer » l'ouvre à tout moment, sous l'eau ou non (Turquet, décembre 2026).
     La figure reste dehors jusqu'à ce qu'on touche ailleurs ; l'énigme, tant qu'elle est ouverte. */
  let tactile=false;
  sur('pointerdown',e=>{tactile=e.pointerType!=='mouse';if(tactile&&vif>1){doigt=true;juger()}});
  sur('click',e=>{
    /* e.detail vaut 0 au clavier : la touche Entrée ouvre toujours la classe */
    if(!vif&&gl&&tactile&&e.detail&&!e.target.closest('.entrer')){e.preventDefault();doigt=!!vise;souris=clavier=false;juger();return}
    /* l'énigme : ouverte, elle est dehors ; on la referme, elle rentre aussitôt sous l'eau */
    if(vif===1){doigt=false;if(e.detail&&e.target.closest('.en-tete[aria-expanded=false]'))souris=clavier=false;juger();return}
    if(tactile||!vif)doigt=true;juger()});
  sur('pointerdown',e=>{if(!a.isConnected)return finir();if(doigt&&!a.contains(e.target)){doigt=false;juger()}},document);
  /* au retour en arrière, la classe est de nouveau sous l'eau */
  sur('pageshow',e=>{if(e.persisted){doigt=false;souris=a.matches(':hover');juger()}},window);
}
window.CLASSES_EAU={ouvrir(racine){
  racine.querySelectorAll('a.classe').forEach(a=>equiper(a,0));
  if(ALLEGE.niveau>1)return;   /* appareil lent : les classes seules, l'eau immobile ; la figure et les cadres restent au sec */
  const f=racine.querySelector('.figures'),e=racine.querySelector('.enigme:not([hidden])');   /* l'énigme arrive par son propre fichier */
  if(f)equiper(f,2);if(e)equiper(e,1);
  racine.querySelectorAll('.algues>div,.valeurs').forEach(c=>equiper(c,.5));
}};
})();
