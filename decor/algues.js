/* =====================================================================
   Les algues de l'accueil, sous le dessin par des cercles (Turquet, décembre 2026).
   L'explication, pour les élèves : chemins.html.
   Chaque algue est une tige de TROIS segments qui passe, de façon continue, par les
   9 chemins sans boucle de longueur 3 du quadrillage qui partent du sable vers le haut
   et peuvent le retoucher sans le longer : du plus à gauche (haut, gauche, bas) au plus
   à droite (haut, droite, bas), puis retour. Les coudes sont arrondis, la longueur ne
   change jamais. Chaque algue a un peu de retard sur sa voisine : une houle passe.
   - la toile ne travaille que lorsqu'on la voit ;
   - « moins d'animations » : immobiles, chacune arrêtée sur l'un des 9 chemins.
   ===================================================================== */
(()=>{
const CALME=matchMedia('(prefers-reduced-motion:reduce)');
/* direction, en degrés, des deuxième et troisième segments (le premier monte toujours) */
const CHEMINS=[[180,270],[180,180],[180,90],[90,180],[90,90],[90,0],[0,90],[0,0],[0,-90]];
const doux=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const COUL=[['#14594f','#4fb088'],['#2f6a3a','#93bf5a'],['#6b4a33','#c79a5b'],['#125560','#45a79f'],['#6d3558','#c67b9c']];
window.ALGUES={ouvrir(CV){
let W=0,H=0,g=null,A=[],id=0,av=0,vue=false;
function planter(){
  W=CV.clientWidth;H=CV.clientHeight;if(!W||!H)return;
  const q=Math.min(2,devicePixelRatio||1);CV.width=W*q;CV.height=H*q;g=CV.getContext('2d');g.setTransform(q,0,0,q,0,0);
  /* sur un grand écran, une marge : aucune algue ne se fait couper au bord de la toile */
  const M=W>600?70:0,L=W-2*M,n=Math.max(4,Math.round(L/108));
  A=[...Array(n)].map((_,i)=>({x:M+(i+.5+.22*Math.sin(i*2.4))*L/n,u:(H/3.35)*(M&&(!i||i===n-1)?.7:[1,.74,.9,.66,.84][i%5]),c:COUL[(i*2+(i/5|0))%5],r:i*1.3,i}))
    .sort((a,b)=>a.u-b.u);
}
/* où en est l'algue entre 0 (à gauche) et 8 (à droite) : l'aller, puis le retour */
const place=t=>4+4*Math.asin(.96*Math.sin(t*Math.PI/18))/Math.asin(.96);
function algue(a,t){
  const s=CALME.matches?(a.i*4)%9:place(t-a.r),k=Math.min(7,Math.floor(s)),f=doux(s-k),
    dir=j=>CHEMINS[k][j]+(CHEMINS[k+1][j]-CHEMINS[k][j])*f,a2=dir(0),a3=dir(1),N=42,P=[];
  let x=a.x,y=H+2;
  for(let i=0;i<=N;i++){const l=3*i/N;
    const an=(90+(a2-90)*doux((l-.5)/1)+(a3-a2)*doux((l-1.5)/1)+(CALME.matches?0:5*l/3*Math.sin(l*2.6-t*1.7+a.i)))*Math.PI/180;
    const c=Math.cos(an),d=-Math.sin(an);P.push([x,y,c,d,l]);x+=c*a.u*3/N;y+=d*a.u*3/N}
  const large=l=>a.u*.05*(1-l/3.3)+.8;
  const de=g.createLinearGradient(0,H,0,H-a.u*3);de.addColorStop(0,a.c[0]);de.addColorStop(1,a.c[1]);
  /* les feuilles, par paires, plus petites vers le bout ; elles battent avec la houle */
  g.fillStyle=de;g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=1;
  for(let i=3;i<=N;i+=3)for(const b of[-1,1]){const [X,Y,c,d,l]=P[i],o=(.95-.17*l)+(CALME.matches?0:.14*Math.sin(t*1.9-l*2+a.i+b)),L=a.u*(.56-.11*l),
      ux=c*Math.cos(o)-b*d*Math.sin(o),uy=d*Math.cos(o)+b*c*Math.sin(o),e=L*.3,F=(k,v)=>[X+ux*L*k-uy*e*v,Y+uy*L*k+ux*e*v];
    g.beginPath();g.moveTo(X,Y);g.bezierCurveTo(...F(.3,1),...F(.8,.95),...F(1,0));g.bezierCurveTo(...F(.8,-.6),...F(.3,-.7),X,Y);g.fill();
    g.beginPath();g.moveTo(X,Y);g.lineTo(...F(.8,.08));g.stroke()}
  g.beginPath();for(const [X,Y,c,d,l] of P)g.lineTo(X-d*large(l),Y+c*large(l));for(const [X,Y,c,d,l] of P.slice().reverse())g.lineTo(X+d*large(l),Y-c*large(l));g.closePath();g.fill();
}
function peindre(t){if(!g)return;g.clearRect(0,0,W,H);for(const a of A)algue(a,t)}
const tr=ms=>{if(!CV.isConnected)return finir();id=requestAnimationFrame(tr);if(ms-av<30)return;av=ms;peindre(ms/1000)};
function regler(){cancelAnimationFrame(id);id=0;if(!vue||!g)return;if(CALME.matches)peindre(0);else id=requestAnimationFrame(tr)}
const IO=new IntersectionObserver(e=>{vue=e[e.length-1].isIntersecting;regler()});IO.observe(CV);
const RO=new ResizeObserver(()=>{if(!CV.isConnected)return finir();if(CV.clientWidth!==W||CV.clientHeight!==H){g=null;planter();regler()}});RO.observe(CV);
CALME.addEventListener('change',regler);
/* l'accueil quitté, sa toile a disparu : plus rien ne tourne */
function finir(){cancelAnimationFrame(id);IO.disconnect();RO.disconnect();CALME.removeEventListener('change',regler)}
}};
})();
