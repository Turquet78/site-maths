/* =====================================================================
   Le fond de l'accueil : un récif de La Réunion, en 3D (Turquet, décembre 2026).
   Chargé et lancé par router() (index.html) sur l'accueil SEUL, arrêté en le quittant.
   - la scène est calculée une fois, par bandes (jamais d'image figée au départ), puis
     seule la lumière bouge ;
   - un appareil qui peine l'allège tout seul (ALLEGE, index.html) : moins de points, puis une
     image du récif (recif-large.webp, recif-haut.webp : la même scène, calculée d'avance) et
     moins de poissons. Changer la scène = refaire ces deux images ;
   - sans WebGL, le lagon DESSINÉ prend la place ;
   - « moins d'animations » : tout est immobile.
   ===================================================================== */
(()=>{
const FD=document.getElementById('fond'),T=2*Math.PI,f1=x=>x.toFixed(1),semis=a=>()=>(a=(a*16807)%2147483647)/2147483647;
const CALME=matchMedia('(prefers-reduced-motion:reduce)').matches;
const marge=()=>(document.querySelector('.levels')?.getBoundingClientRect().left)??100;
const plein=(c,x='')=>`<svg viewBox="0 0 ${innerWidth} ${innerHeight}">${x}${c}</svg>`;
const toile=()=>{const c=FD.querySelector('.bete'),g=c.getContext('2d'),q=Math.min(2,devicePixelRatio||1);c.width=innerWidth*q;c.height=innerHeight*q;g.setTransform(q,0,0,q,0,0);return g};
const TOILE=()=>'<canvas class="toile bete"></canvas>';
const genre=k=>{const c=document.documentElement.classList;c.toggle('recif',k==='recif');c.toggle('lagon',k==='lagon')};
/* Le doigt, commun aux fonds aimantés : sans lui, un aimant se promène tout seul */
function aimant(dessine){const W=innerWidth,H=innerHeight,g=toile(),D={x:W*.15,y:H*.6,ax:0,ay:0,main:false};let id=0,mx=0,my=0,fin=0,av=0;
  const tr=t=>{id=requestAnimationFrame(tr);if(t-av<(ALLEGE.niveau>1?30:15))return;av=t;if(D.main&&fin&&t>fin)D.main=false;const x=D.main?mx:W*(.5+.44*Math.cos(t/3400)),y=D.main?my:H*(.5+.34*Math.sin(t/2300)),k=D.main?.3:.05;D.x+=(x-D.x)*k;D.y+=(y-D.y)*k;dessine(g,W,H,D,t)};
  const v=e=>{mx=e.clientX;my=e.clientY;D.main=true;fin=performance.now()+(e.pointerType==='mouse'?6000:1500)};
  if(CALME){for(let i=0;i<60;i++)dessine(g,W,H,D,0)}else id=requestAnimationFrame(tr);addEventListener('pointermove',v);addEventListener('pointerdown',v);
  return()=>{cancelAnimationFrame(id);removeEventListener('pointermove',v);removeEventListener('pointerdown',v)}}
/* Le banc de poissons : chacun suit ses voisins, tous s'écartent du doigt */
function poissonsAnime(mer){const al=Math.random;let P=null,Z=[],zt=-1;const BU=[];return aimant((g,W,H,D,t)=>{if(t-zt>250||zt<0){zt=t;Z=[...document.querySelectorAll('.hero h1,.hero .sub,.cercles h2,.cercles .haut button,.cercles .bas label,.cercles .bas p')].map(e=>e.getBoundingClientRect()).filter(q=>q.bottom>0&&q.top<H)}
  if(!P)P=[...Array(Math.round(Math.min(130,W*H/8500)))].map((_,i)=>({x:al()*W,y:al()*H,u:(al()-.5)*3,v:(al()-.5)*2,k:.65+al()*.7,p:al()*T,c:['#ff8f73','#f2b84b','#4b9ed6','#3fae8c','#5b7fe0'][i%5]}));
  g.clearRect(0,0,W,H);for(const p of P){let n=0,cx=0,cy=0,cu=0,cv=0,ex=0,ey=0;for(const q of P){if(q===p)continue;const dx=q.x-p.x,dy=q.y-p.y,d=dx*dx+dy*dy;if(d<8100){n++;cx+=dx;cy+=dy;cu+=q.u;cv+=q.v;if(d<1700){ex-=dx/(d+20)*13;ey-=dy/(d+20)*13}}}
    if(n){p.u+=cx/n*.0011+(cu/n-p.u)*.05+ex*.06;p.v+=cy/n*.0011+(cv/n-p.v)*.05+ey*.06}
    const dx=p.x-D.x,dy=p.y-D.y,d=Math.hypot(dx,dy)||1;if(d<150){const f=(1-d/150)*1.1;p.u+=dx/d*f;p.v+=dy/d*f}
    for(const q of Z){const X=Math.max(q.left,Math.min(p.x,q.right)),Y=Math.max(q.top,Math.min(p.y,q.bottom));let a=p.x-X,b=p.y-Y,l=Math.hypot(a,b);if(l<46){if(!l){b=p.y<(q.top+q.bottom)/2?-1:1;a=0;l=1;p.v+=b*.9}else{const f=(1-l/46)*.8;p.u+=a/l*f;p.v+=b/l*f}}}
    p.v*=.995;const m=60;if(p.x<m)p.u+=.09;if(p.x>W-m)p.u-=.09;if(p.y<m+50)p.v+=.09;if(p.y>H-(mer?H*.2:m))p.v-=.09;
    const w=Math.hypot(p.u,p.v)||1,vm=Math.max(1.1,Math.min(d<170?6:2.2,w));const z=w+(vm-w)*.2;p.u*=z/w;p.v*=z/w;p.x+=p.u;p.y+=p.v;
    const s=Math.sin(t/90+p.p)*5;g.save();g.translate(p.x,p.y);g.rotate(Math.atan2(p.v,p.u));g.scale(p.k,p.k);g.globalAlpha=.85;g.fillStyle=p.c;g.beginPath();g.moveTo(17,0);g.quadraticCurveTo(4,-11,-13,0);g.lineTo(-25,-8+s);g.lineTo(-21,s*.6);g.lineTo(-25,8+s);g.lineTo(-13,0);g.quadraticCurveTo(4,11,17,0);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(9,-2.5,2.4,0,T);g.fill();g.fillStyle='#1e2a4a';g.beginPath();g.arc(9.6,-2.5,1.2,0,T);g.fill();g.restore()}})}
/* Le fond du lagon : sable, coraux, algues, rayons de soleil, une tortue ; les poissons sur la toile */
function ocean(){
  const W=innerWidth,H=innerHeight,m=marge(),k=Math.max(.6,Math.min(1.15,.55+m/260)),al=semis(58),S=H*.86;
  let ra='';for(let i=0;i<8;i++){const x=W*(-.05+i*.15)+al()*60,l=40+al()*90;ra+=`<path class="rayon" style="animation-delay:${f1(-al()*9)}s" d="M${f1(x)} -20h${f1(l)}l${f1(-H*.32+l*.9)} ${f1(H*.95)}h${f1(-l*2.4)}Z" fill="url(#ry)"/>`}
  const sable=(y,a,b,c)=>{let d=`M0 ${H}`;for(let x=0;x<=W+10;x+=10)d+=`L${x} ${f1(y-a*Math.sin(x*.0052+b)-a*.4*Math.sin(x*.013+b*2))}`;return `<path d="${d}V${H}Z" fill="${c}"/>`};
  let ri='';for(let i=0;i<26;i++){const x=al()*W,y=S+18+al()*(H-S-14),l=26+al()*60;ri+=`<path d="M${f1(x)} ${f1(y)}q${f1(l/4)} -7 ${f1(l/2)} 0t${f1(l/2)} 0" stroke="${al()<.5?'#fff6dc':'#d9bd87'}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".75"/>`}
  /* corail branchu : chaque branche se divise en deux */
  const br=(x,y,a,l,w)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;let d=`<path d="M${f1(x)} ${f1(y)}L${f1(X)} ${f1(Y)}" stroke-width="${f1(w)}"/>`;if(l>13)d+=br(X,Y,a-.28-al()*.25,l*(.7+al()*.1),w*.76)+br(X,Y,a+.28+al()*.25,l*(.7+al()*.1),w*.76);return d};
  const cor=(x,y,z,c)=>`<g stroke="${c}" stroke-linecap="round" transform="translate(${f1(x)} ${f1(y)}) scale(${f1(z*k)})">${br(0,6,-1.57,40,13)}${br(0,6,-2.2,27,9)}${br(0,6,-.95,27,9)}</g>`;
  const cerv=(x,y,z,c,c2)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${z*k})"><path d="M-46 8C-52-30-26-50 0-50S52-30 46 8Z" fill="${c}"/><path d="M-32-6q8-12 16-2t16-4 16 2 14-4M-26-24q8-10 16-2t14-4 18 4M-12-39q8-6 20 0" fill="none" stroke="${c2}" stroke-width="4" stroke-linecap="round"/></g>`;
  const even=(x,y,z,c)=>{let d='';for(let i=-6;i<=6;i++)d+=`M0 0Q${i*5} -40 ${f1(Math.sin(i*.21)*82)} ${f1(-Math.cos(i*.21)*88)}`;for(const q of[34,54,72])d+=`M${f1(-Math.sin(1.2)*q)} ${f1(-Math.cos(1.2)*q)}A${q} ${q} 0 0 1 ${f1(Math.sin(1.2)*q)} ${f1(-Math.cos(1.2)*q)}`;return `<g class="algue" style="animation-duration:7s"><path transform="translate(${f1(x)} ${f1(y)}) scale(${z*k})" d="${d}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/></g>`};
  const alg=(x,y,h,c)=>`<path class="algue" style="animation-delay:${f1(-al()*5)}s" d="M${f1(x-5)} ${f1(y)}C${f1(x-20)} ${f1(y-h*.35)} ${f1(x+16)} ${f1(y-h*.6)} ${f1(x)} ${f1(y-h)}C${f1(x+26)} ${f1(y-h*.6)} ${f1(x-6)} ${f1(y-h*.35)} ${f1(x+7)} ${f1(y)}Z" fill="${c}"/>`;
  const etoile=(x,y,z,c,a)=>`<path transform="translate(${f1(x)} ${f1(y)}) rotate(${a}) scale(${z*k})" d="${[...Array(10)].map((_,i)=>{const q=i%2?9:24,w=i*T/10;return(i?'L':'M')+f1(Math.sin(w)*q)+' '+f1(-Math.cos(w)*q*.8)}).join('')}Z" fill="${c}" stroke="${c}" stroke-width="7" stroke-linejoin="round"/>`;
  const cote=(o,s)=>{const X=u=>o+s*u*k,y=S+16;return alg(X(8),y,190*k,'#2f9c84')+alg(X(28),y+4,150*k,'#4fb58f')+cor(X(62),y+4,1.15,'#f2768a')+even(X(112),y+8,.95,'#a77fd6')+alg(X(138),y+6,110*k,'#2f9c84')+cerv(X(30),y+20,.8,'#f6b35c','#dd8f34')+cor(X(150),y+24,.62,'#ff9f6b')+etoile(X(88),y+44,.7,'#e8604c',s*18)};
  return plein(`<rect width="${W}" height="${H}" fill="url(#oc)"/>${ra}
   <path d="M0 ${S}V${H*.66}Q${W*.08} ${H*.6} ${W*.15} ${H*.7}T${W*.33} ${H*.76}T${W*.55} ${H*.73}T${W*.78} ${H*.71}T${W} ${H*.62}V${S+40}H0Z" fill="#5cb7c6" opacity=".45"/>
   <g class="tortue"><g transform="translate(0 ${H*.52}) scale(${.75*k})"><path d="M52-12C74-46 104-50 120-44C104-28 88-10 70 4Z" fill="#6d9a5a"/><path d="M-50-8L-86-22L-70 4Z" fill="#6d9a5a"/><path d="M62-2C74-16 100-14 104-2C104 10 84 16 62 12Z" fill="#7fae68"/><circle cx="91" cy="-4" r="3" fill="#1e2a4a"/><path d="M-66 6C-52-40 40-46 72 6C40 26-36 26-66 6Z" fill="#8a7a3f"/><path d="M-22-22L-6-28L14-28L28-20L16-6H-12ZM-12-6L-24 8M16-6L30 8M-22-22L-40-12M28-20L46-10" fill="none" stroke="#c9b86a" stroke-width="3.5" stroke-linejoin="round"/><path class="nageoire" d="M40 10C34 40 10 62-14 66C-8 44 6 22 20 10Z" fill="#7fae68"/></g></g>
   ${sable(S-6,10,2,'#e6cf9d')}${cor(W*.36,S+4,.7,'#f7a2b0')}${cerv(W*.62,S+10,.75,'#8fd0b4','#5fae90')}${alg(W*.5,S+6,70*k,'#4fb58f')}${sable(S+22,8,4.4,'#f3e2b8')}${ri}${cote(0,1)}${cote(W,-1)}${etoile(W*.45,S+58,.75,'#f0a03c',14)}`,
   '<defs><linearGradient id="oc" x2="0" y2="1"><stop stop-color="#e2f8f8"/><stop offset=".3" stop-color="#b5e8ec"/><stop offset=".65" stop-color="#82d0db"/><stop offset="1" stop-color="#5bb5c9"/></linearGradient><linearGradient id="ry" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>')+'<div class="bulles">'+[...Array(16)].map((_,i)=>`<i style="left:${f1(al()*100)}%;width:${f1(6+al()*13)}px;animation-duration:${f1(9+al()*9)}s;animation-delay:${f1(-al()*18)}s"></i>`).join('')+'</div>'+TOILE()}
/* Le récif réaliste. La scène 3D est calculée UNE fois (couleur et distance) ; à chaque image on n'ajoute
   que la lumière qui bouge : reflets sur le fond, rayons, surface, eau qui bleuit avec la distance. */
const RECIF_V='attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}';
const RECIF_C=`precision highp float;varying vec2 v;uniform float asp;
vec3 dirr(){return normalize(vec3(v.x*asp*.8,v.y*.8+.17,1.));}const vec3 ro=vec3(0.,1.35,0.);
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`;
const RECIF_1=RECIF_C+`uniform float quoi;
float massif(vec2 p){float b=.52*asp*(.55+p.y*.42)+1.*(ns(p*.7+3.)-.5);float m=smoothstep(b,b+1.1,abs(p.x))*smoothstep(1.9,3.4,p.y);
 m=max(m,.75*smoothstep(.62,.8,ns(p*.33+vec2(7.1,2.)))*smoothstep(5.,7.5,p.y));return m;}
/* des coraux en boule : hauteur, numéro, bord */
vec3 boules(vec2 p,float c){vec2 g=floor(p/c);vec3 r=vec3(0.);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 q=g+vec2(float(i),float(j));float k=hs(q+c*17.),R=c*(.28+.4*k);vec2 o=(q+vec2(.2+.6*hs(q+5.3),.2+.6*hs(q+9.7)))*c;float d=length((p-o)*vec2(1.,.92));float h=sqrt(max(0.,R*R-d*d))*(.75+.7*hs(q+2.2));if(h>r.x)r=vec3(h,k+.013,d/R);}return r;}
float ht(vec2 p,out vec3 bo,out float m){m=massif(p);float h=.16*fb(p*.55);bo=vec3(0.);if(m>.01){float f=fb(p*.9+4.);h+=m*(.15+1.25*f)+m*.10*fb(p*6.);vec2 q=p+.05*vec2(fb(p*9.),fb(p*9.+5.));vec3 a=boules(q,.62),b=boules(q+3.7,.27);a.x*=.8*smoothstep(.35,.6,ns(p*1.7));bo=a.x>b.x?a:vec3(b.xy+vec2(0.,1.),b.z);h+=max(a.x,b.x)*m;}return h;}
float hh(vec2 p){vec3 b;float m;return ht(p,b,m);}
void main(){vec3 rd=dirr();float t=.6,ok=0.;for(int i=0;i<170;i++){vec3 p=ro+rd*t;float d=p.y-hh(p.xz);if(d<.0025*t){ok=1.;break;}if(t>26.||p.y>4.2)break;t+=max(.006,d*.33);}
 if(quoi>.5){float z=ok>.5?t/28.:1.;gl_FragColor=vec4(floor(z*255.)/255.,fract(z*255.),ok,1.);return;}
 if(ok<.5){gl_FragColor=vec4(0.,0.,0.,1.);return;}
 vec3 p=ro+rd*t,bo;float m;float h=ht(p.xz,bo,m);vec2 e=vec2(.006+.002*t,0.);vec3 n=normalize(vec3(hh(p.xz-e.xy)-hh(p.xz+e.xy),2.*e.x,hh(p.xz-e.yx)-hh(p.xz+e.yx)));
 float w=fb(p.xz*1.3);/* rides du sable */float r=sin(p.z*17.+p.x*3.+w*13.);vec3 ns1=normalize(n+vec3(.05,0.,.26)*cos(p.z*17.+p.x*3.+w*13.)*(1.-smoothstep(.02,.3,m))*exp(-t*.12));
 vec3 sa=mix(vec3(.80,.71,.53),vec3(.95,.89,.74),fb(p.xz*3.))*(.9+.1*r)*(.88+.24*hs(floor(p.xz*170.)));
 vec3 ro1=mix(vec3(.20,.19,.15),vec3(.47,.42,.33),fb(p.xz*9.));float id=fract(bo.y*7.31);
 vec3 co=id<.2?vec3(.86,.42,.50):id<.42?vec3(.92,.58,.28):id<.56?vec3(.58,.56,.28):id<.7?vec3(.62,.44,.70):id<.9?vec3(.90,.78,.52):vec3(.74,.36,.24);
 float g=fb(p.xz*20.+bo.y*9.);float me=fract(bo.y)<.35?.35+.65*smoothstep(-.7,.6,sin(g*52.)):.3+.95*smoothstep(.2,.8,ns(p.xz*62.+p.y*30.));me=mix(.75,me,exp(-t*.10));
 co*=(.55+.55*me)*(.75+.6*fb(p.xz*5.));co=mix(co,co*.35,smoothstep(.72,1.,bo.z));
 vec3 ree=mix(ro1,co,smoothstep(.015,.07,bo.x));vec3 al=mix(sa,ree,smoothstep(.10,.34,m+.12*(fb(p.xz*6.)-.5)));
 vec3 so=normalize(vec3(-.25,1.,-.35));float di=max(0.,dot(ns1,so));float om=1.;for(int i=1;i<6;i++){float k=float(i)*.11;vec3 q=p+so*k;om-=.2*smoothstep(0.,.16,hh(q.xz)-q.y+.02);}
 vec3 c=al*(vec3(.26,.36,.40)*(.55+.45*n.y)+vec3(1.06,1.,.88)*di*max(.25,om));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.75)),1.);}`;
const RECIF_2=RECIF_C+`uniform float T;uniform sampler2D A,B;
float ca(vec2 u,float t){vec2 p=mod(u*6.2832,6.2832)-250.,i=p;float c=1.;for(int n=0;n<4;n++){float k=t*(1.-3.5/float(n+1));i=p+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x));c+=1./length(vec2(p.x/(sin(i.x+k)/.005),p.y/(cos(i.y+k)/.005)));}c/=4.;c=1.17-pow(c,1.4);return min(1.6,pow(abs(c),8.));}
void main(){vec3 rd=dirr();vec2 s=v*.5+.5;vec4 b=texture2D(B,s);float t=(b.r*255.+b.g)/255.*28.;
 float h=clamp(rd.y*1.5+.18,0.,1.);vec3 eau=mix(vec3(.22,.64,.73),vec3(.42,.83,.88),smoothstep(0.,.55,h));eau=mix(eau,vec3(.58,.90,.93),smoothstep(.5,1.2,h));
 eau+=vec3(.10,.17,.15)*exp(-3.*length((v-vec2(-.25,1.15))*vec2(.8*asp/1.4,1.)));vec3 c=eau;
 if(b.b>.5){vec3 p=ro+rd*t;c=pow(texture2D(A,s).rgb,vec3(1.33));vec2 q=(p.xz+p.y*vec2(.25,.35))*.17;float k=ca(q,T*.55+20.)+ca(q*.61+.4,T*.4+7.)*.6;c*=.78+2.1*k*exp(-t*.09);
  c*=exp(-t*vec3(.052,.014,.010));c=mix(eau,c,exp(-t*.076));}
 else if(rd.y>.12){/* la surface, vue d'en dessous */float d=2.6/rd.y;vec2 q=rd.xz*d*.075;float k=ca(q,T*.5+3.);c+=vec3(.55,.6,.55)*k*smoothstep(.16,.8,rd.y)*.55;}
 /* rayons */vec2 o=v-vec2(-.35,1.9);float an=atan(o.x*max(.75,asp*.75),-o.y);float ra=ns(vec2(an*11.+T*.10,T*.13))*ns(vec2(an*23.-T*.16,3.+T*.09));c+=vec3(.52,.72,.68)*pow(ra,1.5)*smoothstep(-1.05,.9,v.y)*.72;
 /* particules */vec2 g=vec2(v.x*asp,v.y)*17.+vec2(T*.12,-T*.07);vec2 i=floor(g);float z=hs(i);c+=vec3(.5,.6,.6)*smoothstep(.075,0.,length(fract(g)-.2-.6*vec2(hs(i+3.),hs(i+8.))))*step(.72,z)*.5*(.6+.4*sin(T+z*40.));
 c=c/(1.+c*.16)*1.12;gl_FragColor=vec4(pow(max(c,0.),vec3(.90)),1.);}`;
/* Les poissons : trois espèces peintes une fois, puis ondulées en tranches */
const SPR={};
function peindre(esp,loin){
  const k=esp+loin;if(SPR[k])return SPR[k];const c=document.createElement('canvas');c.width=200;c.height=120;const g=c.getContext('2d');g.translate(100,60);
  const E={fus:{h:21,L:70,cols:['#1f5f8c','#4e9fc4','#dfeef2','#f4f7f4'],nag:'#c9b04a'},chi:{h:39,L:58,cols:['#0b2a86','#1746c8','#2a6bea','#173fae'],nag:'#0c1f5c'},pap:{h:43,L:52,cols:['#e2a800','#ffd21f','#fff0a0','#fff9dc'],nag:'#f2bb0c'}}[esp],{h,L}=E;
  const corps=()=>{g.beginPath();g.moveTo(L,2);g.bezierCurveTo(L*.72,-h*.72,L*.18,-h*1.12,-L*.32,-h*.62);g.bezierCurveTo(-L*.6,-h*.3,-L*.74,-h*.15,-L*.86,-h*.13);g.lineTo(-L*.86,h*.13);g.bezierCurveTo(-L*.7,h*.2,-L*.5,h*.42,-L*.24,h*.68);g.bezierCurveTo(L*.2,h*1.06,L*.74,h*.62,L,2);g.closePath()};
  /* queue et nageoires, translucides et rayées */
  const na=(d,co)=>{g.save();g.globalAlpha=.86;g.fillStyle=co;const p=new Path2D(d);g.fill(p);g.clip(p);g.globalAlpha=.28;g.strokeStyle='#1b2a3a';g.lineWidth=.8;for(let i=-60;i<60;i+=4){g.beginPath();g.moveTo(-L*.7,i*.15);g.lineTo(-L*1.5,i);g.stroke()}g.restore()};
  na(`M${-L*.8} ${-h*.14}Q${-L} ${-h*.4} ${-L*1.32} ${-h*(esp==='fus'?1:.72)}Q${-L*1.12} 0 ${-L*1.32} ${h*(esp==='fus'?1:.72)}Q${-L} ${h*.4} ${-L*.8} ${h*.14}Z`,esp==='chi'?'#ffcf1f':E.nag);
  na(`M${L*.38} ${-h*.86}Q${-L*.1} ${-h*1.42} ${-L*.55} ${-h*.95}L${-L*.6} ${-h*.3}Z`,E.nag);na(`M${L*.05} ${h*.86}Q${-L*.25} ${h*1.32} ${-L*.56} ${h*.88}L${-L*.58} ${h*.3}Z`,E.nag);
  g.save();corps();g.clip();const d=g.createLinearGradient(0,-h,0,h);E.cols.forEach((q,i)=>d.addColorStop([0,.3,.66,1][i],q));g.fillStyle=d;g.fillRect(-100,-60,200,120);
  if(esp==='chi'){g.fillStyle='#070d22';g.beginPath();g.moveTo(L*.62,-h*.5);g.bezierCurveTo(L*.1,-h*1.2,-L*.5,-h*.8,-L*.9,-h*.1);g.lineTo(-L*.9,h*.1);g.bezierCurveTo(-L*.3,h*.5,L*.05,h*.42,L*.1,-h*.02);g.bezierCurveTo(0,h*.1,-L*.3,h*.02,-L*.28,-h*.2);g.bezierCurveTo(-L*.1,-h*.62,L*.3,-h*.6,L*.62,-h*.5);g.fill()}
  if(esp==='pap'){g.fillStyle='rgba(20,18,20,.92)';g.beginPath();g.moveTo(L*.74,-h);g.quadraticCurveTo(L*.52,0,L*.68,h);g.lineTo(L*.46,h);g.quadraticCurveTo(L*.4,0,L*.5,-h);g.fill();g.strokeStyle='rgba(180,110,10,.35)';g.lineWidth=1.6;for(let i=-7;i<6;i++){g.beginPath();g.moveTo(i*9-22,h);g.lineTo(i*9+26,-h);g.stroke()}}
  if(esp==='fus'){g.fillStyle='rgba(247,205,60,.9)';g.beginPath();g.moveTo(L*.8,-h*.28);g.quadraticCurveTo(0,-h*.62,-L,-h*.1);g.lineTo(-L,h*.06);g.quadraticCurveTo(0,-h*.3,L*.8,-h*.12);g.fill()}
  /* écailles, dos à l'ombre, reflet */
  g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=.8;for(let y=-h;y<h;y+=5)for(let x=-L*.8;x<L*.5;x+=6){g.beginPath();g.arc(x+(y/5%2?3:0),y,3.2,-1.2,1.2);g.stroke()}
  const o=g.createLinearGradient(0,-h,0,h);o.addColorStop(0,'rgba(0,14,34,.35)');o.addColorStop(.28,'rgba(255,255,255,.24)');o.addColorStop(.55,'rgba(255,255,255,0)');o.addColorStop(1,'rgba(0,26,50,.42)');g.fillStyle=o;g.fillRect(-100,-60,200,120);
  g.strokeStyle='rgba(10,20,40,.4)';g.lineWidth=1.5;g.beginPath();g.arc(L*.34,2,h*.52,-.9,.95);g.stroke();g.restore();
  g.save();g.globalAlpha=.7;g.fillStyle=E.nag;g.beginPath();g.moveTo(L*.3,h*.12);g.quadraticCurveTo(L*.02,h*.02,-L*.06,h*.46);g.quadraticCurveTo(L*.18,h*.56,L*.3,h*.12);g.fill();g.restore();
  const X=L*.66,Y=-h*.1;g.fillStyle=esp==='fus'?'#e9e4c8':'#f4e9b8';g.beginPath();g.arc(X,Y,5.2,0,T);g.fill();g.fillStyle='#0a0d14';g.beginPath();g.arc(X+.5,Y,3.4,0,T);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(X+1.6,Y-1.5,1.1,0,T);g.fill();
  g.globalCompositeOperation='source-atop';g.fillStyle=`rgba(40,140,170,${[.1,.36,.62][loin]})`;g.fillRect(-100,-60,200,120);return SPR[k]=c}
function bancReel(){const al=Math.random;let P=null,Z=[],zt=-1;return aimant((g,W,H,D,t)=>{
  if(t-zt>250||zt<0){zt=t;Z=[...document.querySelectorAll('.hero h1,.hero .sub,.cercles h2,.cercles .haut button,.cercles .bas label,.cercles .bas p')].map(e=>e.getBoundingClientRect()).filter(q=>q.bottom>0&&q.top<H)}
  if(!P){const n=Math.round(Math.min(64,W*H/15500)*(ALLEGE.niveau>1?.4:1));P=[...Array(n)].map((_,i)=>{const e=i<n*.72?'fus':i<n*.88?'chi':'pap',z=al();return{e,x:al()*W,y:H*(.1+al()*.6),u:(al()<.5?-1:1)*(.8+al()),v:0,z,k:(e==='fus'?.2:.24)+z*.26,f:al()*T,d:1}}).sort((a,b)=>a.z-b.z)}
  g.clearRect(0,0,W,H);for(const p of P){let n=0,cx=0,cy=0,cu=0,cv=0,ex=0,ey=0;for(const q of P){if(q===p)continue;const dx=q.x-p.x,dy=q.y-p.y,d=dx*dx+dy*dy;if(d<3600){ex-=dx/(d+30)*14;ey-=dy/(d+30)*14}if(q.e===p.e&&d<22500){n++;cx+=dx;cy+=dy;cu+=q.u;cv+=q.v}}
    const c=p.e==='fus'?1:.25;if(n){p.u+=(cx/n*.0007+(cu/n-p.u)*.03)*c;p.v+=(cy/n*.0007+(cv/n-p.v)*.03)*c}p.u+=ex*.03;p.v+=ey*.03;
    const dx=p.x-D.x,dy=p.y-D.y,d=Math.hypot(dx,dy)||1;let peur=0;if(D.main&&d<170){peur=1-d/170;p.u+=dx/d*peur*1.1;p.v+=dy/d*peur*.8}
    for(const q of Z){const X=Math.max(q.left,Math.min(p.x,q.right)),Y=Math.max(q.top,Math.min(p.y,q.bottom)),a=p.x-X,b=p.y-Y,l=Math.hypot(a,b);if(l<44){if(!l)p.v+=p.y<(q.top+q.bottom)/2?-.5:.5;else p.v+=b/l*(1-l/44)*.6}}
    p.v=p.v*.96+Math.sin(t/1900+p.f)*.006;if(p.x<-60)p.u+=.12;if(p.x>W+60)p.u-=.12;if(p.y<80+p.z*90)p.v+=.05;if(p.y>H*.8)p.v-=.07;
    const w=Math.hypot(p.u,p.v)||1,vm=Math.max(.55,Math.min(peur?5:(p.e==='fus'?1.5:.85)*(.6+p.z*.6),w)),z=w+(vm-w)*.15;p.u*=z/w;p.v*=z/w;p.x+=p.u;p.y+=p.v;
    p.d+=(Math.sign(p.u||1)-p.d)*.1;const sp=peindre(p.e,p.z>.62?0:p.z>.3?1:2),A=Math.max(-.5,Math.min(.5,Math.atan2(p.v,Math.abs(p.u)+.4)));
    p.f+=.06+z*.075;g.save();g.translate(p.x,p.y);g.scale(p.k*(Math.abs(p.d)<.15?.15*Math.sign(p.d||1):p.d),p.k);g.rotate(A);const pas=ALLEGE.niveau>1?4:1;for(let i=0;i<40;i+=pas){const q=1-i/40,l=Math.min(5*pas+2,200-i*5);g.drawImage(sp,i*5,0,l,120,i*5-100,-60+Math.sin(p.f+i*.105)*q*q*11,l,120)}g.restore()}})}

/* Le lagon dessiné, pour un appareil sans 3D */
function lagon(){genre('lagon');FD.innerHTML=ocean();return poissonsAnime(true)}
const image=(debout=innerHeight>innerWidth)=>`decor/recif-${debout?'haut':'large'}.webp`;
/* Le récif en image, pour un appareil lent ; si elle manque, le bleu du lagon */
function recifImage(){
  genre('recif');FD.innerHTML='<img class="toile mer" alt="">'+TOILE();
  const i=FD.querySelector('.mer');i.style.objectFit='cover';i.onload=()=>i.classList.add('prete');i.src=image();
  return bancReel()}
/* La visite d'avant a-t-elle figé ? Range la réponse de celle-ci ; après deux de suite, on repart de zéro */
function figeeAvant(oui){try{const a=!!localStorage.getItem('recifFige');if(oui&&!a)localStorage.setItem('recifFige','1');else localStorage.removeItem('recifFige');return a}catch(e){return false}}
function recif(){
  if(ALLEGE.niveau>1)return recifImage();
  genre('recif');FD.innerHTML='<canvas class="toile mer"></canvas>'+TOILE();
  const cv=FD.querySelector('.mer'),G=cv.getContext('webgl',{antialias:false,alpha:false});if(!G)return lagon();
  const W=innerWidth,H=innerHeight,e=Math.min(1.25,devicePixelRatio||1,1500/Math.max(W,H))*(ALLEGE.niveau?.6:1),w=cv.width=Math.round(W*e),h=cv.height=Math.round(H*e);
  /* les deux programmes se préparent en arrière-plan (KHR_parallel_shader_compile) : demander leur état trop tôt figerait la page */
  const para=G.getExtension('KHR_parallel_shader_compile'),prog=f=>{const p=G.createProgram();for(const [ty,s] of [[G.VERTEX_SHADER,RECIF_V],[G.FRAGMENT_SHADER,f]]){const o=G.createShader(ty);G.shaderSource(o,s);G.compileShader(o);G.attachShader(p,o)}G.bindAttribLocation(p,0,'a');G.linkProgram(p);return p},
   pret=p=>{if(!G.getProgramParameter(p,G.LINK_STATUS))throw Error(G.getProgramInfoLog(p)||'recif');G.useProgram(p);G.uniform1f(G.getUniformLocation(p,'asp'),W/H)};
  const p1=prog(RECIF_1),p2=prog(RECIF_2);
  G.bindBuffer(G.ARRAY_BUFFER,G.createBuffer());G.bufferData(G.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),G.STATIC_DRAW);G.enableVertexAttribArray(0);G.vertexAttribPointer(0,2,G.FLOAT,false,0,0);G.viewport(0,0,w,h);
  const cibles=[0,1].map(q=>{const t=G.createTexture(),b=G.createFramebuffer();G.activeTexture(G.TEXTURE0+q);G.bindTexture(G.TEXTURE_2D,t);G.texImage2D(G.TEXTURE_2D,0,G.RGBA,w,h,0,G.RGBA,G.UNSIGNED_BYTE,null);
    for(const [k,v] of [[G.TEXTURE_MIN_FILTER,G.NEAREST],[G.TEXTURE_MAG_FILTER,G.NEAREST],[G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE],[G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE]])G.texParameteri(G.TEXTURE_2D,k,v);
    G.bindFramebuffer(G.FRAMEBUFFER,b);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,t,0);return b});
  const N=24;let uQ,uT,id=0,etape=0,av=0,der=0,som=0,nb=0,fini=false;const fin=bancReel();
  const eau=t=>{G.uniform1f(uT,t);G.drawArrays(G.TRIANGLES,0,3)};
  const bande=()=>{const q=etape/N|0,y=Math.floor((etape%N)*h/N);G.useProgram(p1);G.uniform1f(uQ,q);G.bindFramebuffer(G.FRAMEBUFFER,cibles[q]);G.enable(G.SCISSOR_TEST);G.scissor(0,y,w,Math.ceil(h/N)+1);G.drawArrays(G.TRIANGLES,0,3);
    if(++etape===2*N){G.disable(G.SCISSOR_TEST);G.bindFramebuffer(G.FRAMEBUFFER,null);G.useProgram(p2);G.uniform1i(G.getUniformLocation(p2,'A'),0);G.uniform1i(G.getUniformLocation(p2,'B'),1);eau(9);cv.classList.add('prete');if(!fige)figeeAvant(false)}};
  /* la page figée plus de 0,7 s par la préparation, deux visites de suite : la prochaine prendra
     l'image. Une seule fois ne prouve rien : au premier chargement, tout arrive ensemble */
  let vue=0,fige=false;const guet=t=>{if(vue&&t-vue>700&&!fige){fige=true;if(figeeAvant(true))ALLEGE.ranger(2)}vue=t},cachee=()=>{vue=der=0;som=nb=0};
  document.addEventListener('visibilitychange',cachee);
  const attendre=t=>{if(fini)return;guet(t);
    if(para&&!G.isContextLost()&&![p1,p2].every(p=>G.getProgramParameter(p,para.COMPLETION_STATUS_KHR))){id=requestAnimationFrame(attendre);return}
    if(G.isContextLost())return;   /* l'évènement « contexte perdu » relance */
    try{pret(p1);pret(p2)}catch(x){console.error(x);fermer();arret=lagon();return}
    uQ=G.getUniformLocation(p1,'quoi');uT=G.getUniformLocation(p2,'T');id=requestAnimationFrame(tr)};
  const tr=t=>{if(fini)return;id=requestAnimationFrame(tr);if(etape<2*N){guet(t);bande();der=0;return}
    if(CALME){cancelAnimationFrame(id);return}
    /* trop lent ? on allège (les pauses d'un onglet caché ne comptent pas ;
       une image très en retard compte pour 0,25 s : un seul à-coup ne condamne pas l'appareil) */
    if(der&&++nb>8){som+=Math.min(250,t-der);if(som>2000){const m=som/(nb-8);if(m>42){ALLEGE.niveau=fige||m>90?2:ALLEGE.niveau+1;ALLEGE.ranger(ALLEGE.niveau);relancer();return}som=0;nb=8}}der=t;
    if(t-av<30)return;av=t;eau(9+t/1000)};
  id=requestAnimationFrame(attendre);
  cv.addEventListener('webglcontextlost',x=>{x.preventDefault();if(!fini)setTimeout(()=>{if(!fini){pertes++;relancer()}},400)});
  return()=>{fini=true;document.removeEventListener('visibilitychange',cachee);cancelAnimationFrame(id);fin();G.getExtension('WEBGL_lose_context')?.loseContext()}}
let arret=null,pertes=0,large=0;
function fermer(){if(arret)arret();arret=null;FD.innerHTML='';FD.style.background='';genre('')}
function relancer(){fermer();large=innerWidth;arret=pertes>2?lagon():recif()}
/* seule la LARGEUR compte : la barre d'adresse d'une tablette qui se replie ne refait pas la scène */
let att=0;addEventListener('resize',()=>{if(!arret||innerWidth===large)return;clearTimeout(att);att=setTimeout(()=>{if(!arret)return;relancer();
  /* une tablette qu'on tourne : la même scène, en image, tient la place pendant le calcul — sans elle,
     les coraux disparaissaient une seconde (Turquet, décembre 2026) */
  FD.style.background=`url("${image()}") center/cover`},250)});
/* au doigt, l'image de l'autre sens est prête avant qu'on tourne */
const avance=new Image();if(matchMedia('(pointer:coarse)').matches)setTimeout(()=>{if(arret)avance.src=image(innerHeight<=innerWidth)},4000);
window.RECIF={ouvrir(){if(!arret)try{relancer()}catch(e){console.error(e);fermer()}},fermer};
})();
