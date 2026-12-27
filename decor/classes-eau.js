/* =====================================================================
   Les trois classes de l'accueil sont SOUS L'EAU ; celle qu'on survole en ressort
   (Turquet, décembre 2026). Chargé par router() (index.html) sur l'accueil SEUL.
   - la carte entière (cadre, photo, nom, symbole) est recopiée sur une toile, qu'un
     nuanceur WebGL fait onduler ; dessous, le vrai lien reste en place et se clique ;
   - au survol, l'eau s'ouvre du centre vers les bords ; quand la souris s'en va, elle
     rentre par les bords, se referme au centre et une onde en repart ;
   - sans WebGL, les cartes ordinaires ; « moins d'animations » : l'eau est immobile.
   ===================================================================== */
(()=>{
const VERT='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FRAG=`precision highp float;
uniform vec2 S;uniform float t,v,d,age,z,ouv,fil,clos;uniform vec2 P;uniform sampler2D I;
/* S taille de la toile, v eau 0..1, z enfoncement 0..1, ouv l'ouverture de l'eau 0..1 (elle s'ouvre du centre à la sortie, rentre par les bords à l'entrée), fil la force du bourrelet, clos secondes depuis que l'eau s'est refermée, age secondes depuis le passage de la surface, P pointeur */
float caust(vec2 p){vec2 i=p;float c=1.;for(int k=0;k<4;k++){float T=t*.7*(1.-3.5/float(k+1));
 i=p+vec2(cos(T-i.x)+sin(T+i.y),sin(T-i.y)+cos(T+i.x));c+=1./length(vec2(p.x/(sin(i.x+T)/.005),p.y/(cos(i.y+T)/.005)));}
 c/=4.;c=1.17-pow(c,1.4);return min(pow(abs(c),8.),1.3);}
float boite(vec2 q){vec2 c=abs(q)-(S*.5-64.)+18.;return length(max(c,0.))+min(max(c.x,c.y),0.)-18.;}
void main(){
 vec2 p=vec2(gl_FragCoord.x,S.y*d-gl_FragCoord.y)/d,q=p-S*.5;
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
 vec2 o=vec2(sin(p.y*.042+t*1.9)+.5*sin(p.y*.1-t*2.6),sin(p.x*.036+t*1.6)+.4*sin(p.x*.09+t*2.3))*2.9*v;
 o+=g/(r+1.)*sin(r*.13-t*6.)*3.*exp(-r*.018)*v;
 o+=normalize(q+.01)*onde*7.;
 o-=q/(rc+6.)*ride*8.;
 o-=normalize(q+.01)*crete*sign(f)*(1.-exp(-abs(f)*.2))*13.;
 vec2 u=(q/(1.-.065*z)+o)/S+.5;
 vec4 c=texture2D(I,u);
 float e=.0016*v;c.r=texture2D(I,u+vec2(e,0.)).r;c.b=texture2D(I,u-vec2(e,0.)).b;
 float h=clamp(p.y/S.y,0.,1.);
 vec3 eau=mix(vec3(.24,.68,.77),vec3(.08,.43,.56),h);
 vec3 col=c.rgb*mix(vec3(1.),vec3(.66,.93,1.),v);
 /* le voile d'eau couvre moins les tons sombres : le nom de la classe reste lisible */
 float clair=smoothstep(.12,.75,dot(c.rgb,vec3(.3,.59,.11)));
 col=mix(col*mix(1.,mix(.72,1.,clair),v),eau*c.a,mix(.1,.36,clair)*v);
 col+=vec3(.72,1.,.95)*caust(mod((p+o)*.02,6.2831)-250.)*.5*v*c.a;
 /* la surface, vue de dessus : crêtes claires, creux sombres, éteintes avant le bord de la toile */
 vec2 m=min(p,S-p);float bord=smoothstep(0.,26.,min(m.x,m.y));
 float l=max(onde,0.)*.75*bord,s=max(-onde,0.)*.28*bord;
 float eclat=exp(-(f+3.)*(f+3.)*.09)*marche,ventre=exp(-(f-9.)*(f-9.)*.012)*marche;
 l+=(eclat*.95+ventre*.22+max(suite,0.)*.5)*bord;s+=(exp(-(f+13.)*(f+13.)*.02)*marche*.3+max(-suite,0.)*.2)*bord;l+=max(ride,0.)*.75*bord;s+=max(-ride,0.)*.34*bord;l=min(l,1.);
 float A=c.a;col=col*(1.-s)+vec3(.9,1.,1.)*l*(1.-.4*A);A=min(1.,A+(l+s)*(1.-A));
 gl_FragColor=vec4(min(col,vec3(A)),A);}`;
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches,M=64;
function equiper(a){
  if(a.dataset.eau)return;a.dataset.eau=1;
  const img=a.querySelector('img'),h2=a.querySelector('h2'),boite=document.createElement('span');boite.className='eau';boite.setAttribute('aria-hidden','true');a.appendChild(boite);
  let gl=null,U={},c=null,taille='',vise=1,v=1,z=1,ouv=0,fil=1,vit=.85,ferme=-1e9,id=0,av=0,choc=-1e9,vu=true,lent=0,allege=0,P=[-999,-999];
  /* la carte telle qu'elle est à l'écran, recopiée sur une toile */
  function copie(d){
    const W=boite.clientWidth,H=boite.clientHeight,k=document.createElement('canvas');k.width=Math.round(W*d);k.height=Math.round(H*d);
    const g=k.getContext('2d'),s=getComputedStyle(a),w=n=>s.getPropertyValue(n).trim(),R=(a.style.setProperty('transform','none','important'),boite.getBoundingClientRect());g.scale(d,d);
    const rr=(x,y,l,h,r)=>{g.beginPath();g.roundRect(x,y,l,h,r)};
    g.fillStyle=w('--bord');rr(M,M,W-2*M,H-2*M,18);g.fill();g.fillStyle=w('--fond');rr(M+3,M+3,W-2*M-6,H-2*M-6,15);g.fill();
    const ou=e=>{const q=e.getBoundingClientRect();return[q.left-R.left,q.top-R.top,q.width,q.height]};
    const i=ou(img);g.save();rr(...i,10);g.clip();g.drawImage(img,...i);g.restore();
    const sh=getComputedStyle(h2);g.fillStyle=g.strokeStyle=w('--c');g.font=`700 ${sh.fontSize} Kalam`;
    const rg=document.createRange();rg.selectNodeContents(h2.firstChild);const z=rg.getBoundingClientRect(),mt=g.measureText('x');
    const asc=mt.fontBoundingBoxAscent,desc=mt.fontBoundingBoxDescent;
    g.fillText(h2.firstChild.data,z.left-R.left,z.top-R.top+(z.height-asc-desc)/2+asc);
    const y=h2.querySelector('svg');if(y){const q=ou(y),vb=y.viewBox.baseVal;g.save();g.translate(q[0],q[1]);g.scale(q[2]/vb.width,q[3]/vb.height);g.lineCap=g.lineJoin='round';
      y.querySelectorAll('path').forEach(e=>{g.lineWidth=+e.getAttribute('stroke-width');g.stroke(new Path2D(e.getAttribute('d')))});
      y.querySelectorAll('text').forEach(e=>{g.font=`400 ${e.getAttribute('font-size')}px Kalam`;g.textAlign=e.getAttribute('text-anchor')==='end'?'right':'left';g.fillText(e.textContent,+e.getAttribute('x'),+e.getAttribute('y'))});g.restore()}
    a.style.removeProperty('transform');return k;
  }
  function ouvrir(){
    c=document.createElement('canvas');const g=gl=c.getContext('webgl',{premultipliedAlpha:true,antialias:false});
    if(!g)return false;
    const pr=g.createProgram();
    for(const[ty,sr]of[[g.VERTEX_SHADER,VERT],[g.FRAGMENT_SHADER,FRAG]]){const s=g.createShader(ty);g.shaderSource(s,sr);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS))return false;g.attachShader(pr,s)}
    g.bindAttribLocation(pr,0,'a');g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))return false;g.useProgram(pr);
    g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
    g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
    for(const k of['S','t','v','d','P','age','z','ouv','fil','clos'])U[k]=g.getUniformLocation(pr,k);
    g.bindTexture(g.TEXTURE_2D,g.createTexture());g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
    for(const[k,w]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,w);
    c.addEventListener('webglcontextlost',finir);boite.appendChild(c);a.classList.add('eau-ok');return true;
  }
  function finir(){cancelAnimationFrame(id);id=0;oeil.disconnect();gl=null;a.classList.remove('eau-ok','dessous');boite.remove()}
  function trace(t){
    id=0;if(!a.isConnected){const g=gl;finir();g.getExtension('WEBGL_lose_context')?.loseContext();return}   /* l'accueil a été quitté */
    if(!vu)return;                                       /* hors de l'écran : rien ne se calcule */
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
    const g=gl,W=boite.clientWidth,H=boite.clientHeight,d=allege?1:Math.min(2,devicePixelRatio||1),age=calme||!vise?9:(t-choc)/1000;
    if(taille!==W+'/'+H+'/'+d){taille=W+'/'+H+'/'+d;c.width=Math.round(W*d);c.height=Math.round(H*d);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,copie(d))}
    const fini=!vise&&v<=0;
    a.classList.toggle('dessous',!fini);
    g.viewport(0,0,c.width,c.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);
    if(fini)return;
    g.uniform2f(U.S,W,H);g.uniform1f(U.t,calme?3:t/1000%600);g.uniform1f(U.v,v*v*(3-2*v));g.uniform1f(U.z,z*z*(3-2*z));g.uniform1f(U.fil,fil);g.uniform1f(U.clos,calme?9:Math.min(9,(t-ferme)/1000));g.uniform1f(U.ouv,1-Math.pow(1-ouv,1.35));g.uniform1f(U.d,d);g.uniform1f(U.age,age);g.uniform2f(U.P,P[0],P[1]);
    g.drawArrays(g.TRIANGLES,0,3);
    if(!calme&&!(repos&&allege>1))id=requestAnimationFrame(trace);
  }
  const lance=()=>{if(gl&&!id){av=performance.now();id=requestAnimationFrame(trace)}};
  const plonge=o=>{o=o?1:0;if(vise===o)return;vise=o;choc=performance.now();lance()};
  const oeil=new IntersectionObserver(l=>{vu=l[l.length-1].isIntersecting;if(vu)lance()});
  /* dès que la photo et l'écriture sont là, la carte est sous l'eau */
  Promise.all([img.complete?0:new Promise(r=>{img.onload=img.onerror=r}),Promise.race([Promise.all([document.fonts.load('700 28px Kalam','Seconde'),document.fonts.load('400 28px Kalam','f′(x)')]),new Promise(r=>setTimeout(r,2500))]).catch(()=>{})])
    .then(()=>{if(!a.isConnected)return;if(!ouvrir()){gl=null;boite.remove();return}
      addEventListener('resize',function suite(){if(!gl){removeEventListener('resize',suite);return}lance()});oeil.observe(a);lance()});
  a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')plonge(0)});
  a.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){P=[-999,-999];plonge(1)}});
  a.addEventListener('pointermove',e=>{const r=boite.getBoundingClientRect();P=[e.clientX-r.left,e.clientY-r.top]});
  a.addEventListener('focus',()=>{if(a.matches(':focus-visible'))plonge(0)});
  a.addEventListener('blur',()=>plonge(1));
  /* au doigt, la carte ressort pendant que la page s'ouvre ; au retour en arrière, elle est sous l'eau */
  a.addEventListener('click',()=>plonge(0));
  addEventListener('pageshow',function retour(e){if(!a.isConnected){removeEventListener('pageshow',retour);return}if(e.persisted&&!a.matches(':hover'))plonge(1)});
}
window.CLASSES_EAU={ouvrir(racine){racine.querySelectorAll('a.classe').forEach(equiper)}};
})();
