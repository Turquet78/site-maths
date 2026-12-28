/* chapeau.html (Turquet, décembre 2026) : le « chapeau », pièce apériodique (Smith, Myers, Kaplan, Goodman-Strauss).
   Tout est en entiers : une pièce = [o,a,b] ; o = rotation de 60° (0 à 5), + 6 si elle est retournée ; (a,b) = maille
   du réseau d'hexagones. Chaque pièce couvre 8 cerfs-volants [a,b,k] : le sixième k de l'hexagone (a,b). */
{
const $=i=>document.getElementById(i),R3=Math.sqrt(3),BASE=[[0,0,0],[0,0,3],[0,0,4],[0,0,5],[1,-1,0],[1,-1,1],[1,0,2],[1,0,3]],FORME=[[0,0],[-1.5,-0.866],[-1,-1.7321],[1,-1.7321],[1.5,-0.866],[3,-1.7321],[4.5,-0.866],[4,0],[3,0],[3,1.7321],[1.5,2.5981],[1,1.7321],[0,1.7321]];
/* vrai morceau du pavage, de rayon 72, engendré par la substitution et contrôlé : ni trou, ni chevauchement */
const K="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&()*+,-./:;<=>?@[]^_{|}~",DATA="0%S4%R4#Q4%P2$Q8$P5%Q0$O5#P1$S0#S4!R3#R4wO4yN2xO8xN4zM2!M8!L2zP2yO0zO6yP3zN4xQ3yQ4vP3wP0xM5wN5zL5#M4#N2!P1!O3$N5wK4wL5xK5yL3xL9yK0yR5xS0yS0xU4xTAyT2zT1zS1#T1zU5!TB!U3!V2#U3vT2wS3vS3wQ1wR7vR5uR4uS4sR4uQ2tR8tQ4rS3sS0tP5sQ2mK0mJ6lK4kL3lL3jK2nK1nJ2rM2qL0rL6qM2pL2oK0pK6oL0rK4rJAsJ1qK2tJ2sM1sL4pN3qN4nM3oM3pJ3nQ2oP3nP3oN1oO7nO5mO4mP4kO4mN2lO8lN0lM5kN3iO2jN3iN3jL1jM7iM5hM4hN4fM4hL2gM4eN3fN1vJ1tK5uJBuK3uL2vK2uN2tM0uM6tN2vN1vM4sO3tO5lS4lT5mS5nT3mT9nS1oR0nR0qP0pR4pQAqQ0qO5pP2rQ1rP0pT0oV4oUApU0oW0nY4nXAoX4lW4nV2mW8mV5nW0mU5lV0pS5oT2qU1qT2pX1pW1mY0lY4kX3lX1tT0sT1sU1qV5rUBrV3rW2sV2rY2qX0rX6qY4pZ3qZ1xW1vX5wWBwX1uY1sZ5tYBtZ5uV5vW3uW9vV0uX1wU0vU1yV0xV3wY2xX3ta2uZ2sY1sX5tV4tW2xa1xZ2wa2vZ0wZ6va4ub3vb3sd3tb1tc7sc3se2td5rc4rd2kV1kU2jV2iU0jU6iV4hW3iW3fY3gW1gX7fX3fZ2gY5eX4eY3gU3hS1hT7gT3hR3iP1iQ7hQ1kR1iS5jRBjS2iR3jT2kS3gV2hU5fT4fU5gQ4gR4jP3kP1lQ0kQ4cU3dU4dT4fS2eT8eS0eR5dS5eP5fQ3eQ9fP1gO0fO4YR4aQ2ZR8ZQ4bP4dO2cP8cO2bS2aR0bR6aS3bQ4ZT3aT4XS3YS5dP4dQ2cS1cR3XW2YV3XV3YT1YU7XU5WU4WV4WT2VU3UV0zj4yk4vm4xl2wm8wl5xm0wk5vl0zi5yj0vo4un3vn4or4qq2pr8pq4rp4to2sp8so2rs2qr0rr6qs3rq4pt3qt4ns3os0pp5oq0sn5ro5tp4tq1sr5up5on4oo5pn5qo3po9qn1rm0qm0tk0sm4slAtl2ul1uk5vi4vj5wi5xj3wj9xi1yh0xh0!f0zh4zgA!g0!e5zf1#f3nw2ov3nv3ot1ou7nu5mu4mv4ku4mt2lu8lt4jv3kv0ls5kt4Y%8X%4Z$4b#2a$8a#3Z%0X$5W%0a!5Z#5b$4dz4fy2ez8ey4gx4iw2hx8hw2g!2fz0gz6f!3gy4e#3f#4c!3d!0ex5dy0hv5gw5ix4iy2h!1hz3d#1d$7c$5W!4W#5X!5Y#3X#9Y!1Zz0Yz0bx0az4ayAby2cy1cx5dv4dw5ev5fw3ew9fv1gu0fu0is0hu4htAit0ir5hs2jt1js0jz5jx5ky3jy9kx1lw0kw4Ux3Vx4Vw4Xv2Ww8Wv0Wu5Vv5Ws5Xt3Wt9Xs5Vs4Vt1Yr0Xr5Zt5au3Zu9at5bu5cv3bv9cu3Yx3Zv1Zw7Yw4av5Xw4Xx5Yt4Yu1bs0as1dt0ct0bw5ax3Yy2Zx0dp5cq0dq0cs4crAdr2er1eq1gr1es5frBfs3ft2gs0kl0jn4jmAkm0jo0iq4ipAjp4go4in2ho8hn5io0hm5gn0kk5jl2lm1ll2kp1ko1hq0gq4fp3gp1ol0nl1nm1ln5mmBmn3mo2nn2mq2lp0mp6lq2nq1np4kr3lr4mk3nk4nj4pi2oj8oi0oh5ni5of5pg3og9pf5nf4ng1qe0pe5rg5sh3rh9sg5th5ui3ti9uh3qk3ri1rj7qj4si5pj4pk5qg4qh1tf0sf1vg0ug0tj5sk3ql2rk0vc5ud0vd0uf4ueAve2we1wd1ye1wf5xeBxf3xg2yf0$Y0#a4#ZA$Z0#b0!d4!cA#c4yb4!a2zb8za5!b0zZ5ya0$X5#Y2%Z1%Y2$c1$b1zd0yd4xc3yc5yX4yY5zX5!Y3zY9!X1#W0!W0%U0$W4$VA%V0%T5$U1%a2Qa0QZ6Pa3Pb5SX4SY2Ra1RZ2Oh2Ng0Og6Nh2Mg0Mf0Pd0Of4OeAPe1Nf2Qe1Qd2Ph1Pg4Mi3Ni3Lh2Nd0Pc5Od3Kl2Lk3Kk3Li1Lj7Kj4Rc3Sc4Sb4Ua2Tb8Ta0TZ5Sa5TX5UY3TY9UX1VW0UW1Td0Sd1Se1Qf5ReBRf3Rg2Sf2Ri2Qh0Rh6Qi2Si1Sh4Pj3Qj0Kv0Jx4JwAKw2Lw1Lv2Kz1Ky0Ku5Jv0Mo0Lq4LpAMp0Lr0Kt4KsALs4Kq2Jr8Jq5Kr0Jp0Mn5Lo2Np1No2Ms1Mr1Jt1Qo0Po1Pp1Nq5OpBOq3Or2Pq2Ot2Ns0Os6Nt4Mu3Nu1Ov0Nv1Nw1Lx5MwBMx3My2Nx2M!2Lz0Mz6L!2N!1Nz5Jn5Ko3Jo9Kn1Lm0Km0Nk0Mm4MlANl0Nj5Mk2Ol1Ok3So2Tn3Sn3Tl1Tm7Sm5Rm4Rn4Pm4Rl2Qm8Ql4On3Pn0Qk5Pl4Tj4Vi2Uj8Ui4Wh4Yg2Xh8Xg2Wk2Vj0Wj6Vk3Wi4Ul3Vl4Sk3Tk0Uh5Ti0Xf5Wg5Yh4Yi2Xk1Xj5Tf4Tg5Uf5Vg3Ug9Vf1We0Ve0Yc0Xe4XdAYd2Zd1Zc5WY5XZ3WZ9XY5YZ5Za3Ya9ZZ3Vc3Wa1Wb7Vb4Xa5Ub4Uc5VY4VZ1YX0XX1aY0ZY0Yb5Xc3Vd2Wc0aU5ZV0aV0ZX4ZWAaW2bW1bV1dW1bX5cWBcX1eV0dV3cY2dX0Vm5Un0Vn0Up4UoAVo2Wo1Wn1Yo1Wp5XoBXp1Zn0Yn3Xq2Yp1Ur1Ss5TrBTs1Rt1Pu5QtBQu5Rq5Sr3Rr9Sq0Rs1Tp0Sp1Vq0Uq3Tt2Us3Qv2Ru2Pt1Ps5Qq4Qr2Uv1Uu2Tv2Su0Tu6Sv4Rw3Sw3Py3Qw1Qx7Px5Ox4Oy2R$2Q#0R#6Q$2P#2O!0P!6O#0Sy0R!4RzASz1Q!2Tz1Ty2S$1S#4P%3Q%4N$3O$3Pz2Qy0Sx5Ry1Wy0Vy1Vz1T!5UzBU!3U#2V!2U%2T$0U$6T%2V%1V$5eb5fc3ec9fb5gc5hd3gd9hc3df3ed1ee7de4fd5ce4cf5db4dc1ga0fa1ib0hb0ge5ff3dg2ef5jd5ke3je9kd5le5mf3lf9me3ih3jf1jg7ig4kf5hg4hh5id4ie1lc0kc1nd0md0lg5kh3ii2jh3bm3ck1cl7bl3cj3dh1di7ci1fj1dk5ejBek2dj3el2fk3bn2cm5al4am5bi4bj4eh3fh1gi0fi4fg4hf2gg8gf4Xm3Ym4Yl4ak2Zl8Zk0Zj5Yk5Zh5ai3Zi9ah1bg0ag4Zf3af4ae4cd2be8bd0bc5ad5ba5cb3bb9ca5aa4ab1dZ0cZ0iX5hY0iY0ha4hZAiZ2jZ1jY1lZ1ja5kZBka3kb2la0nZ5ma0na0mc4mbAnb2ob1oa1qb1oc5pbBpc1ra0qa3pd2qc5gk4gl5hk5il3hl9ik1jj0ij0lh0kj4kiAli2mi1mh2fn1fm2en2dm0em6dn4co3do3aq3bo1bp7ap3ar2bq5Zp4Zq";
const C=(a,b)=>[3*a,R3*a+2*R3*b],maille=(x,y)=>{let m=9e9,r;const A=Math.round(x/3);for(let a=A-1;a<A+2;a++){const b=Math.round((y-R3*a)/(2*R3)),c=C(a,b),d=Math.hypot(c[0]-x,c[1]-y);if(d<m){m=d;r=[a,b]}}return r};
const cases=([o,A,B])=>BASE.map(([a,b,k])=>{if(o>5){b=-a-b;k=(10-k)%6}for(let i=0;i<o%6;i++)[a,b,k]=[-b,a+b,(k+1)%6];return[a+A,b+B,k]+''});
const CONT=Array.from({length:12},(_,o)=>{const t=o%6*Math.PI/3,c=Math.cos(t),s=Math.sin(t);return FORME.map(([x,y])=>{if(o>5)y=-y;return[c*x-s*y,s*x+c*y]})});
const MIL=CONT.map(P=>[0,1].map(i=>P.reduce((s,p)=>s+p[i],0)/P.length)),TEINTE=o=>o>5?'#ee8548':['#f8dc7a','#8fd0a6','#9dbdf2'][o%3];
const mot=(e,t,c='')=>{e.textContent=t;e.className='mot '+c};
const FL={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]};
/* ---- question 1 : entourer le chapeau gris */
const J=$('p-jeu'),CENTRE=[0,0,0],m0=maille(-MIL[0][0],-MIL[0][1]);CENTRE[1]=m0[0];CENTRE[2]=m0[1];
const coins=s=>{const[a,b,k]=s.split(',').map(Number),[x,y]=C(a,b),q=(r,t)=>[(x+r*Math.cos(t*Math.PI/180)).toFixed(2),(y+r*Math.sin(t*Math.PI/180)).toFixed(2)].map(Number).map(v=>v+0)+'';return[x.toFixed(2)*1+0+','+(y.toFixed(2)*1+0),q(R3,30+60*k),q(2,60+60*k),q(R3,90+60*k)]};
const GRIS=new Set(cases(CENTRE)),BORD=new Set([...GRIS].flatMap(coins)),TOUR=new Set();
for(let a=CENTRE[1]-4;a<CENTRE[1]+5;a++)for(let b=CENTRE[2]-5;b<CENTRE[2]+6;b++)for(let k=0;k<6;k++){const s=[a,b,k]+'';if(!GRIS.has(s)&&coins(s).some(c=>BORD.has(c)))TOUR.add(s)}
let P=[],sel=-1,gagne=false;
const etat=()=>{const n=new Map();for(const p of P)for(const s of cases(p))n.set(s,(n.get(s)||0)+1);
  const mal=P.map(p=>cases(p).some(s=>n.get(s)>1||GRIS.has(s)));return{n,mal,plein:!mal.includes(true)&&[...TOUR].every(s=>n.has(s))}};
const trace=([o,a,b],dx=0,dy=0)=>{const c=C(a,b);return'M'+CONT[o].map(p=>(p[0]+c[0]+dx).toFixed(2)+' '+(p[1]+c[1]+dy).toFixed(2)).join('L')+'Z'};
function dessiner(parle=true){const e=etat();
  J.innerHTML=`<path d="${trace(CENTRE)}" fill="#b9bfcc" stroke="var(--ink)" stroke-width=".16" stroke-linejoin="round"/>`+P.map((p,i)=>[i,p]).sort((x,y)=>(x[0]===sel)-(y[0]===sel)).map(([i,p])=>`<path class="piece${i===sel?' sel':''}${e.mal[i]?' mal':''}" data-i="${i}" d="${trace(p)}" fill="${TEINTE(p[0])}"/>`).join('');
  for(const b of['p-tour','p-miroir','p-moins'])$(b).disabled=sel<0;$('p-suite').hidden=!e.plein;gagne=e.plein;
  if(!parle)return;const m=$('p-mot');
  if(e.plein)mot(m,'Bravo ! Le chapeau gris est entouré, sans trou. On peut continuer ainsi à l’infini, si on choisit bien ses pièces.','bien');
  else if(e.mal.includes(true))mot(m,'Deux pièces se chevauchent : déplace la pièce au bord rouge.','faux');
  else mot(m,P.length?'':'Ajoute une pièce, puis fais-la glisser contre le chapeau gris.')}
function dans(p){const c=C(p[1],p[2]),g=MIL[p[0]],x=Math.max(-12.5,Math.min(12.5,c[0]+g[0])),y=Math.max(-9.3,Math.min(9.3,c[1]+g[1])),m=maille(x-g[0],y-g[1]);p[1]=m[0];p[2]=m[1]}
const poserEn=(o,x,y)=>{const m=maille(x-MIL[o][0],y-MIL[o][1]);return[o,m[0],m[1]]};
$('p-plus').onclick=()=>{const o=sel>=0?P[sel][0]:0,n=etat().n;let p;for(const[x,y]of[[-11.5,-8.5],[11.5,-8.5],[-11.5,8.5],[11.5,8.5],[-11.5,0],[11.5,0]]){p=poserEn(o,x,y);if(!cases(p).some(s=>n.has(s)))break}P.push(p);sel=P.length-1;dessiner()};
const virer=f=>{if(sel<0)return;const p=P[sel],c=C(p[1],p[2]),x=c[0]+MIL[p[0]][0],y=c[1]+MIL[p[0]][1];P[sel]=poserEn(f(p[0]),x,y);dessiner()};
const tourner=o=>o>5?6+(o-5)%6:(o+1)%6,miroir=o=>(o+6)%12;
$('p-tour').onclick=()=>virer(tourner);$('p-miroir').onclick=()=>virer(miroir);
$('p-moins').onclick=()=>{if(sel>=0){P.splice(sel,1);sel=P.length-1;dessiner()}};
$('p-zero').onclick=()=>{P=[];sel=-1;dessiner()};
const aller=i=>$(i).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
$('p-suite').onclick=()=>aller('q2');
let tire=null;const lire=e=>{const m=J.getScreenCTM().inverse();return[m.a*e.clientX+m.e,m.d*e.clientY+m.f]};
J.onpointerdown=e=>{const t=e.target.closest('.piece');if(tire)return;if(!t){return}e.preventDefault();sel=+t.dataset.i;dessiner(false);J.focus({preventScroll:true});try{J.setPointerCapture(e.pointerId)}catch(x){}tire={id:e.pointerId,q:lire(e),d:[0,0]}};
J.onpointermove=e=>{if(!tire||e.pointerId!==tire.id)return;const q=lire(e);tire.d=[q[0]-tire.q[0],q[1]-tire.q[1]];J.querySelector('.sel').setAttribute('d',trace(P[sel],...tire.d))};
J.onpointerup=J.onpointercancel=e=>{if(!tire||e.pointerId!==tire.id)return;const d=tire.d,p=P[sel],c=C(p[1],p[2]);tire=null;const m=maille(c[0]+d[0],c[1]+d[1]);p[1]=m[0];p[2]=m[1];dans(p);dessiner()};
J.onkeydown=e=>{if(sel<0||e.ctrlKey||e.metaKey)return;const f=FL[e.key];if(f){const p=P[sel];if(f[0]){p[1]+=f[0];if(p[1]%2?f[0]>0:f[0]<0)p[2]+=f[0]>0?-1:1}else p[2]+=f[1];dans(p);dessiner()}else if(/^r$/i.test(e.key))virer(tourner);else if(/^m$/i.test(e.key))virer(miroir);else return;e.preventDefault()};
/* l'indice : couvrir le reste du tour ; on complète d'abord la case qui a le moins de possibilités */
function finir(pris){const pose=new Map();
  for(const s of TOUR)if(!pris.has(s)){const[a,b,k]=s.split(',').map(Number),L=[];for(let o=0;o<12;o++)for(const c of cases([o,0,0])){const q=c.split(',').map(Number);if(q[2]===k){const p=[o,a-q[0],b-q[1]],S=cases(p);if(!S.some(t=>pris.has(t)))L.push([p,S])}}pose.set(s,L)}
  const occ=new Set();const rec=()=>{let best=null;for(const[s,L]of pose){if(occ.has(s))continue;const M=L.filter(q=>!q[1].some(t=>occ.has(t)));if(!best||M.length<best.length)best=M;if(!M.length)return null}
    if(!best)return[];for(const q of best){q[1].forEach(t=>occ.add(t));const r=rec();if(r)return[q[0],...r];q[1].forEach(t=>occ.delete(t))}return null};return rec()}
$('p-aide').onclick=()=>{const m=$('p-mot'),e=etat();if(e.plein)return;if(e.mal.includes(true)){dessiner();return}
  const util=P.map(p=>cases(p).some(s=>TOUR.has(s))),pris=new Set(GRIS);P.forEach((p,i)=>{if(util[i])cases(p).forEach(s=>pris.add(s))});
  const r=finir(pris);if(!r){mot(m,'Avec ces pièces, on ne peut plus finir : il restera toujours un trou. Enlève une pièce.','presque');return}
  const i=util.indexOf(false);if(i>=0){P[i]=r[0];sel=i}else{P.push(r[0]);sel=P.length-1}
  dessiner();if(!gagne)mot(m,`Voici une pièce bien placée.${r.length>2?'':' Tu y es presque !'}`)};
dessiner();
/* ---- question 2 : le calque */
const T=$('c-jeu'),g=T.getContext('2d'),W=44,H=33,PORTEE=36;let mode='hex',de=[0,0],lib=null;
const PAV={hat:Array.from({length:DATA.length/3},(_,i)=>[K.indexOf(DATA[3*i]),K.indexOf(DATA[3*i+1])-42,K.indexOf(DATA[3*i+2])-42]),hex:[]};
for(let a=-24;a<25;a++)for(let b=-36;b<37;b++)if(Math.hypot(...C(a,b))<72)PAV.hex.push([0,a,b]);
const HEX=Array.from({length:6},(_,k)=>[2*Math.cos(k*Math.PI/3),2*Math.sin(k*Math.PI/3)]),CLE={},VUE={};
for(const m in PAV){CLE[m]=new Set(PAV[m].map(p=>p+''));VUE[m]=PAV[m].filter(([o,a,b])=>{const c=C(a,b),z=m==='hat'?MIL[o]:[0,0];return Math.abs(c[0]+z[0])<W/2-1&&Math.abs(c[1]+z[1])<H/2-1})}
const pareil=(p,d)=>CLE[mode].has([p[0],p[1]-d[0],p[2]-d[1]]+''),score=d=>VUE[mode].reduce((n,p)=>n+pareil(p,d),0);
const chemin=(p,x,y)=>{const c=C(p[1],p[2]),F=mode==='hat'?CONT[p[0]]:HEX;F.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0]+c[0]+x,q[1]+c[1]+y));g.closePath()};
function peindre(){const w=T.clientWidth,k=devicePixelRatio||1;if(T.width!==Math.round(w*k)){T.width=Math.round(w*k);T.height=Math.round(w*k*H/W)}
  const e=T.width/W;g.setTransform(e,0,0,e,T.width/2,T.height/2);g.fillStyle='#fff';g.fillRect(-W,-H,2*W,2*H);g.lineJoin='round';
  const[x,y]=lib||C(...de),vus=(q,dx,dy)=>{const c=C(q[1],q[2]);return Math.abs(c[0]+dx)<W/2+6&&Math.abs(c[1]+dy)<H/2+6};
  for(const p of PAV[mode])if(vus(p,0,0)){g.beginPath();chemin(p,0,0);g.fillStyle=mode==='hat'?(p[0]>5?'#f7c3a3':'#e6ecf8'):'#e6ecf8';if(!lib&&pareil(p,de))g.fillStyle='#7fcf9a';g.fill();g.strokeStyle='#1e2a4a';g.lineWidth=.14;g.stroke()}
  g.beginPath();for(const p of PAV[mode])if(vus(p,x,y))chemin(p,x,y);g.strokeStyle='#d3202f';g.lineWidth=.2;g.globalAlpha=.85;g.stroke();g.globalAlpha=1}
function dire(){const n=score(de),N=VUE[mode].length,m=$('c-mot');
  if(!de[0]&&!de[1])mot(m,'Au départ, le calque (en rouge) est posé exactement sur le pavage. Fais-le glisser.');
  else if(n===N)mot(m,'Toutes les pièces coïncident : ce pavage se répète. On dit qu’il est périodique.','bien');
  else mot(m,`${n} pièce${n>1?'s':''} sur ${N} ${n>1?'coïncident':'coïncide'}. Le calque n’est pas exactement sur le pavage.`,'presque')}
const borne=(x,y)=>{const r=Math.hypot(x,y),k=r>PORTEE?PORTEE/r:1;return maille(x*k,y*k)};
function choisir(m){mode=m;de=[0,0];lib=null;$('c-modes').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));peindre();dire()}
let gl=null;T.onpointerdown=e=>{if(gl)return;try{T.setPointerCapture(e.pointerId)}catch(x){}gl={id:e.pointerId,x:e.clientX,y:e.clientY,c:C(...de)}};
T.onpointermove=e=>{if(!gl||e.pointerId!==gl.id)return;const k=W/T.clientWidth;lib=[gl.c[0]+(e.clientX-gl.x)*k,gl.c[1]+(e.clientY-gl.y)*k];const r=Math.hypot(...lib);if(r>PORTEE)lib=lib.map(v=>v*PORTEE/r);peindre()};
T.onpointerup=T.onpointercancel=e=>{if(!gl||e.pointerId!==gl.id)return;gl=null;if(lib){de=borne(...lib);lib=null}peindre();dire()};
T.onkeydown=e=>{const f=FL[e.key];if(!f)return;e.preventDefault();const c=C(...de);if(f[0]){const p=[de[0]+f[0],de[1]];if(de[0]%2?f[0]>0:f[0]<0)p[1]+=f[0]>0?-1:1;if(Math.hypot(...C(...p))<=PORTEE)de=p}else if(Math.hypot(...C(de[0],de[1]+f[1]))<=PORTEE)de=[de[0],de[1]+f[1]];peindre();dire()};
$('c-modes').onclick=e=>{const b=e.target.closest('button');if(b)choisir(b.dataset.m)};
$('c-zero').onclick=()=>choisir(mode);
$('c-ordi').onclick=()=>{let best=-1,B,n=0;for(let a=-12;a<13;a++)for(let b=-18;b<19;b++){const r=Math.hypot(...C(a,b));if((a||b)&&r<=PORTEE){n++;const s=score([a,b]);if(s>best||s===best&&r<Math.hypot(...C(...B))){best=s;B=[a,b]}}}
  de=B;peindre();dire();if(best<VUE[mode].length)mot($('c-mot'),`L’ordinateur a essayé ${n} positions. Voici la meilleure : ${best} pièces sur ${VUE[mode].length} coïncident. Jamais toutes !`,'presque')};
new ResizeObserver(peindre).observe(T);choisir('hex');
/* ---- question 3 */
$('d-choix').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const m=$('d-mot');
  if(b.dataset.k==='0'){b.classList.add('bad');mot(m,'Non. Avec 10 blocs, il y a 10p chapeaux à l’endroit et 10q retournés : calcule le quotient.','faux');return}
  $('d-choix').querySelectorAll('button').forEach(k=>{k.disabled=true;k.classList.remove('bad')});b.classList.add('ok');mot(m,'Juste ! C’est une fraction d’entiers. Compare avec le nombre du dessus.','bien');$('d-fin').hidden=false};
}
