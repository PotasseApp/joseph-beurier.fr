/* Moteur 2 : matières, ombres, gestes à ressort, visages qui tournent. Unités : 300 x 400 par personnage. */
const I='#1E1B2B',B='#1B3FBF',Y='#FFC93C',R='#FF9A86',C='#CFE0FF',W='#FFFFFF',LI='#C9B8FF',VE='#8CCFA0',NU='#14235C',BP='#E6EEFF',RO='#E0432F',CR='#FFF8EA';
const cv=document.createElement('canvas');const MG=100;cv.width=1080+2*MG;cv.height=1920+2*MG;const c=cv.getContext('2d');
const lerp=(a,b,u)=>a+(b-a)*u,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),PI=Math.PI;
const E={lin:u=>u,io:u=>u*u*(3-2*u),out:u=>1-Math.pow(1-u,3),in:u=>u*u*u,back:u=>1+2.7*Math.pow(u-1,3)+1.7*Math.pow(u-1,2)};
const k=(t,L)=>{if(t<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(t<L[i][0]){const a=L[i-1],b=L[i],u=(E[b[2]||'io'])((t-a[0])/(b[0]-a[0]));return Array.isArray(a[1])?a[1].map((v,j)=>typeof v==='number'&&typeof b[1][j]==='number'?lerp(v,b[1][j],u):b[1][j]):lerp(a[1],b[1],u);}return L[L.length-1][1];};
const br=(t,f=1,s=0)=>Math.sin(t*f*2.1+s*1.7)*.6+Math.sin(t*f*3.7+s*4.1)*.4;
const hz=(n)=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);};
const rgb=f=>[1,3,5].map(i=>parseInt(f.slice(i,i+2),16)),hex=a=>'#'+a.map(v=>Math.round(cl(v,0,255)).toString(16).padStart(2,'0')).join('');
const mel=(a,b,u)=>{const x=rgb(a),y=rgb(b);return hex(x.map((v,i)=>lerp(v,y[i],u)));},ton=(f,u=.12)=>mel(f,'#2A2350',u),clair=(f,u=.3)=>mel(f,'#FFFFFF',u);
/* ---------- matières : petites tuiles dessinées, jamais des photos ---------- */
const TX=new Map();
function motif(f,m,u=.25,rot=0){const cle=f+m+u+rot;let p=TX.get(cle);if(p)return p;const S=256,k2=document.createElement('canvas');k2.width=k2.height=S;const g=k2.getContext('2d');g.fillStyle=f;g.fillRect(0,0,S,S);const d=ton(f,.5),l=clair(f,.6);let n=0;const h=()=>hz(++n+m.length*37);
 const tour=(fn)=>{for(const X of[-S,0,S])for(const Z of[-S,0,S]){g.save();g.translate(X,Z);fn();g.restore();}};
 const sombre=f===N0;g.lineCap='round';
 if(m==='maille'){for(let y=0;y<S+32;y+=16)for(let x=0;x<S;x+=32){for(const s of[-1,1]){g.save();g.translate(x+16+s*7,y);g.rotate(s*-.48);g.globalAlpha=sombre?.5:.17;g.fillStyle=d;g.beginPath();g.ellipse(0,2,4.6,9.5,0,0,7);g.fill();g.globalAlpha=sombre?.16:.5;g.fillStyle=l;g.beginPath();g.ellipse(-.5,-.5,3.1,7.4,0,0,7);g.fill();g.restore();}}}
 else if(m==='toile'){g.globalAlpha=sombre?.10:.075;g.strokeStyle=sombre?l:d;g.lineWidth=2.2;for(let x=-S;x<S*2;x+=8){g.beginPath();g.moveTo(x,0);g.lineTo(x+S,S);g.stroke();}for(let i=0;i<220;i++){g.globalAlpha=.07;g.fillStyle=i%2?d:l;const X=h()*S,Z=h()*S;tour(()=>{g.beginPath();g.arc(X,Z,1+h()*0+1.2,0,7);g.fill();});}}
 else if(m==='peau'){for(let i=0;i<120;i++){const X=h()*S,Z=h()*S,r=1+h()*3;g.globalAlpha=.045;g.fillStyle=i%3?mel(f,'#C4553A',.6):l;tour(()=>{g.beginPath();g.arc(X,Z,r,0,7);g.fill();});}}
 else if(m==='cheveux'){for(let i=0;i<46;i++){const X=h()*S,a=6+h()*9,q=h()*6;g.globalAlpha=(i%2?.2:.26)*(sombre?.9:1);g.strokeStyle=i%2?d:l;g.lineWidth=1.6+h()*2.6;tour(()=>{g.beginPath();for(let y=0;y<=S;y+=16){const xx=X+Math.sin(y/S*2*PI+q)*a;y?g.lineTo(xx,y):g.moveTo(xx,y);}g.stroke();});}}
 else if(m==='papier'){for(let i=0;i<150;i++){const X=h()*S,Z=h()*S,a=h()*PI,L=6+h()*18;g.globalAlpha=.07;g.strokeStyle=i%2?d:l;g.lineWidth=1.3;tour(()=>{g.beginPath();g.moveTo(X,Z);g.lineTo(X+Math.cos(a)*L,Z+Math.sin(a)*L);g.stroke();});}}
 else if(m==='feuille'){for(let i=0;i<26;i++){const X=h()*S,Z=h()*S,r=26+h()*46;tour(()=>{const q=g.createRadialGradient(X,Z,0,X,Z,r),cc=rgb(i%2?d:'#FFFFFF').join(',');q.addColorStop(0,`rgba(${cc},${i%2?.07:.22})`);q.addColorStop(1,`rgba(${cc},0)`);g.fillStyle=q;g.fillRect(X-r,Z-r,2*r,2*r);});}
  for(let i=0;i<340;i++){const X=h()*S,Z=h()*S,a=h()*PI*2,L=9+h()*26,b=(h()-.5)*12;g.globalAlpha=i%2?.17:.3;g.strokeStyle=i%2?d:l;g.lineWidth=.9+h()*.9;tour(()=>{g.beginPath();g.moveTo(X,Z);g.quadraticCurveTo(X+Math.cos(a)*L/2-Math.sin(a)*b,Z+Math.sin(a)*L/2+Math.cos(a)*b,X+Math.cos(a)*L,Z+Math.sin(a)*L);g.stroke();});}
  for(let i=0;i<900;i++){g.globalAlpha=i%3?.13:.4;g.fillStyle=i%3?d:l;const r=.8+h()*1.3;g.fillRect(h()*S,h()*S,r,r);}}
 else if(m==='mur'){for(let i=0;i<70;i++){const X=h()*S,Z=h()*S,a=-.5+h()*.35,L=50+h()*90;g.globalAlpha=.034;g.strokeStyle=i%2?d:l;g.lineWidth=5+h()*9;tour(()=>{g.beginPath();g.moveTo(X,Z);g.quadraticCurveTo(X+Math.cos(a)*L*.5,Z+Math.sin(a)*L*.5+8,X+Math.cos(a)*L,Z+Math.sin(a)*L);g.stroke();});}}
 else if(m==='bois'){for(let i=0;i<30;i++){const Z=h()*S,q=h()*6,a=2+h()*5;g.globalAlpha=.16;g.strokeStyle=i%3?d:l;g.lineWidth=1.4+h()*3;tour(()=>{g.beginPath();for(let x=0;x<=S;x+=16){const zz=Z+Math.sin(x/S*2*PI+q)*a;x?g.lineTo(x,zz):g.moveTo(x,zz);}g.stroke();});}}
 else if(m==='plaid'){g.globalAlpha=.16;g.fillStyle=l;g.fillRect(0,0,S,64);g.fillRect(0,0,64,S);g.globalAlpha=.10;g.fillStyle=d;g.fillRect(0,128,S,40);g.fillRect(128,0,40,S);g.globalAlpha=.10;g.strokeStyle=d;g.lineWidth=2;for(let x=0;x<S*2;x+=10){g.beginPath();g.moveTo(x-S,0);g.lineTo(x,S);g.stroke();}}
 else if(m==='hach'){g.clearRect(0,0,S,S);g.strokeStyle=f;for(let i=0;i<34;i++){const x=i/34*S*2-S*.5,o=h()*S;g.globalAlpha=.35+h()*.5;g.lineWidth=2.4+h()*2.6;const L=70+h()*150;tour(()=>{g.beginPath();g.moveTo(x*1,o);g.lineTo(x-L*.62,o+L);g.stroke();});}}
 g.globalAlpha=1;p=c.createPattern(k2,'repeat');p.setTransform(new DOMMatrix().rotate(rot).scale(u));TX.set(cle,p);return p;}
const N0='#2B2740';
/* ---------- visages ---------- */
const V={sourire:{si:-15,so:-12,oe:1,ot:1,bl:12.5,bc:-1.5,bh:6,bb:7,no:0,ro:.25},rire:{si:-19,so:-16,oe:-1,ot:1,bl:16,bc:-5,bh:-3,bb:17,no:0,ro:.8},grand:{si:-19,so:-14,oe:1,ot:1.05,bl:16,bc:-4,bh:-3,bb:14,no:0,ro:.5},joie:{si:-25,so:-20,oe:1,ot:1.25,bl:15,bc:-5,bh:-5,bb:18,no:.9,ro:.8},
  inquiet:{si:-21,so:-11,oe:1,ot:1.05,bl:10,bc:4,bh:-.5,bb:0,no:0,ro:0},triste:{si:-22,so:-9,oe:.62,ot:1,bl:9.5,bc:6,bh:.5,bb:1,no:0,ro:0},neutre:{si:-14,so:-12,oe:1,ot:1,bl:9.5,bc:1,bh:1.4,bb:1.6,no:0,ro:.1},las:{si:-15,so:-10,oe:.42,ot:1,bl:9,bc:4,bh:1,bb:1.6,no:0,ro:0},
  agace:{si:-9,so:-18,oe:.85,ot:1,bl:11,bc:5,bh:-2,bb:-1.6,no:0,ro:.35},crie:{si:-7,so:-22,oe:1,ot:1.2,bl:16,bc:0,bh:-9,bb:19,no:1,ro:1},surpris:{si:-26,so:-20,oe:1,ot:1.3,bl:6.5,bc:2,bh:-5,bb:9,no:1,ro:.1},espoir:{si:-24,so:-18,oe:1,ot:1.2,bl:12,bc:-1,bh:5,bb:6.5,no:0,ro:.45},
  tendre:{si:-19,so:-14,oe:-.7,ot:1,bl:12.5,bc:-2,bh:6,bb:7,no:0,ro:.8},effort:{si:-7,so:-17,oe:.35,ot:1,bl:13,bc:2,bh:-4,bb:7,no:0,ro:.8},malin:{si:-15,so:-19,oe:.9,ot:1,bl:13,bc:-2,bh:5,bb:6.5,no:0,ro:.35},fige:{si:-24,so:-17,oe:1,ot:1.4,bl:9,bc:3,bh:1,bb:2,no:0,ro:0},dort:{si:-14,so:-10,oe:.05,ot:1,bl:8,bc:1,bh:2,bb:2.4,no:0,ro:.2}};
const visage=(t,L,d=.2)=>{let v={...V[L[0][1]]};for(let i=1;i<L.length;i++){if(t<L[i][0])break;const u=E.out(cl((t-L[i][0])/(L[i][2]||d))),b=V[L[i][1]];for(const q in v)v[q]=lerp(v[q],b[q],u);}return v;};
const cache=new Map(),p2=d=>{let p=cache.get(d);if(!p)cache.set(d,p=new Path2D(d));return p;};
const ops=(L,mat)=>{for(const[d,f,s,w,e]of L){const p=p2(d);if(f!=='none'){c.fillStyle=mat?motif(f,typeof mat==='function'?mat(f):mat):f;c.fill(p,e?'evenodd':'nonzero');}if(s!=='none'&&w){c.strokeStyle=s;c.lineWidth=w;c.stroke(p);}}};
const G=(f,x=0,y=0,r=0,sx=1,sy=sx)=>{c.save();c.translate(x,y);if(r)c.rotate(r*PI/180);if(sx!==1||sy!==1)c.scale(sx,sy);f();c.restore();};
const pa=d=>typeof d==='string'?new Path2D(d):d;
const trait=(d,w=3.2,s=I,f)=>{const p=pa(d);if(f){c.fillStyle=f;c.fill(p);}if(w){c.lineWidth=w;c.strokeStyle=s;c.stroke(p);}return p;};
const dans=(p,f,e)=>{c.save();c.clip(p,e||'nonzero');f();c.restore();};
const rond=(x,y,r,f,w=3.2,s=I)=>{c.beginPath();c.arc(x,y,Math.max(0,r),0,7);if(f){c.fillStyle=f;c.fill();}if(w){c.lineWidth=w;c.strokeStyle=s;c.stroke();}};
const rr=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p;};
const dec=(d,o=1)=>{c.save();c.globalAlpha*=o;d();c.restore();};
const lisse=(p,p0=new Path2D())=>{p0.moveTo(p[0][0],p[0][1]);for(let i=0;i<p.length-1;i++){const a=p[Math.max(i-1,0)],q=p[i],e=p[i+1],d=p[Math.min(i+2,p.length-1)];p0.bezierCurveTo(q[0]+(e[0]-a[0])/6,q[1]+(e[1]-a[1])/6,e[0]-(d[0]-q[0])/6,e[1]-(d[1]-q[1])/6,e[0],e[1]);}return p0;};
/* le fil : un brin de laine torsadé */
const fil=(p,w=6,halo=W,ph=0)=>{if(Array.isArray(p)&&p.length>1){const q=laine(p,0,p.length,w,ph);if(halo){c.lineWidth=w*1.95;c.strokeStyle=halo;c.stroke(q.l);}brin(q,w);return;}const q=Array.isArray(p)?lisse(p):p;if(halo){c.lineWidth=w*1.95;c.strokeStyle=halo;c.stroke(q);}c.lineWidth=w;c.strokeStyle=B;c.stroke(q);c.save();c.lineCap='butt';c.setLineDash([w*.55,w*.75]);c.lineDashOffset=ph;c.lineWidth=w*.42;c.strokeStyle='#5C7BEA';c.stroke(q);c.restore();};
const nd=(x,y,r,n=21,s=0,ph=0)=>Array.from({length:Math.round(n*3)},(_,i)=>{const a=i*.66+s,q=i>Math.round(n*3)-4?.35:.53+.47*Math.sin(a*.6180+ph+1.2)+(hz(i+s*7)-.5)*.1,b=a+Math.sin(ph*3+i)*.03+Math.sin(i*.21)*.35;return[x+Math.cos(b)*r*q,y+Math.sin(b)*r*q*.97];});
/* ---------- ressorts : les gestes dépassent un peu puis se posent ---------- */
let RT=0,DT=0,SCN=0;const RS=new Map();
function ressort(id,x,w,z){let s=RS.get(id);if(!s||s.t<RT-.06||s.t>RT||DT<=0){s={x:[...x],v:x.map(()=>0),t:RT};RS.set(id,s);return s.x;}if(s.t===RT)return s.x;const n=Math.max(1,Math.ceil(DT*240)),h=DT/n;for(let j=0;j<n;j++)for(let i=0;i<x.length;i++){const o=(Array.isArray(w)?w[i]:w)*2*PI,zz=Array.isArray(z)?z[i]:z;s.v[i]+=((x[i]-s.x[i])*o*o-2*zz*o*s.v[i])*h;s.x[i]+=s.v[i]*h;}s.t=RT;return s.x;}
/* projection : les traits tournent sur le visage comme sur une boule */
const tour=(X,dx)=>{const a=Math.asin(cl((X-150)/42,-.99,.99)),b=cl(a+dx*.037,-1.3,1.3);return[150+42*Math.sin(b),cl(Math.cos(b)/Math.cos(a),.35,1.25)];};
function face(v,o){const{dx=0,dy=0,lx=0,ly=0,barbe=0,cl:cligne=1,parle=0,ko=0,lun=0,peau}=o,y=129+dy;
  const eg=tour(135,dx),ed=tour(167,dx);
  if(v.ro>.02)for(const X of[126,177]){const[a,q]=tour(X,dx);if(q<.62)continue;const g=c.createRadialGradient(0,0,0,0,0,10);g.addColorStop(0,'rgba(255,96,72,.5)');g.addColorStop(1,'rgba(255,96,72,0)');c.save();c.globalAlpha=v.ro;c.translate(a,y+14);c.scale(q,.78);c.fillStyle=g;c.fillRect(-10,-10,20,20);c.restore();}
  if(lun)for(const e of[eg,ed]){c.beginPath();c.ellipse(e[0],y-.5,13.6*e[1],13.6,0,0,7);c.fillStyle='rgba(255,255,255,.62)';c.fill();}
  const oeil=(e)=>{const X=e[0],q=e[1],Z=y-.5,op=v.oe<0?v.oe:v.oe*cligne,grand=v.ot>1.12&&op>.3;
    if(op<0){trait(`M${X-7*q} ${Z+2} C${X-4*q} ${Z+5*op-1} ${X+4*q} ${Z+5*op-1} ${X+7*q} ${Z+2}`,3.4);return;}
    if(op<.18){trait(`M${X-6.5*q} ${Z} C${X-3*q} ${Z+3.6} ${X+3*q} ${Z+3.6} ${X+6.5*q} ${Z}`,3.2);return;}
    let r=3.9*Math.min(v.ot,1.12);const P=[X+lx*3*q,Z+ly*2.8];
    if(grand){const R1=8*v.ot*.84;if(!lun){c.beginPath();c.ellipse(X,Z,R1*q,R1,0,0,7);c.fillStyle=W;c.fill();c.lineWidth=2.4;c.strokeStyle=I;c.stroke();}r=3.9*(1+(v.ot-1)*.55);}
    c.save();c.translate(P[0],P[1]);c.scale(q,cl(op,.3,1));c.beginPath();c.arc(0,0,r,0,7);c.fillStyle=I;c.fill();if(op>.55){c.beginPath();c.arc(r*.3,-r*.36,r*.3,0,7);c.fillStyle=W;c.fill();}c.restore();
    if(op<.75){trait(`M${X-7*q} ${Z-3.4*op-1} C${X-3*q} ${Z-6*op-1} ${X+3*q} ${Z-6*op-1} ${X+7*q} ${Z-3.4*op-1}`,2.9);}
    else trait(`M${X-6*q} ${Z-r-1.4} C${X-3*q} ${Z-r-4} ${X+3*q} ${Z-r-4} ${X+6*q} ${Z-r-1.4}`,1.7,ton(peau,.5));};
  oeil(eg);oeil(ed);
  if(lun){for(const e of[eg,ed]){c.beginPath();c.ellipse(e[0],y-.5,13.6*e[1],13.6,0,0,7);c.lineWidth=3.1;c.strokeStyle=I;c.stroke();c.save();c.globalAlpha=.75;c.lineWidth=2;c.strokeStyle=W;c.beginPath();c.ellipse(e[0],y-.5,10*e[1],10,0,-2.7,-2.0);c.stroke();c.restore();}
    trait(`M${eg[0]+13*eg[1]} ${y-1} Q${(eg[0]+ed[0])/2} ${y-5} ${ed[0]-13*ed[1]} ${y-1}`,3.1);}
  const nx=tour(152,dx*1.05),s=dx<-2.5?-1:1;trait(`M${nx[0]-1*s} ${y+1} C${nx[0]+5.5*s} ${y+8} ${nx[0]+7*s} ${y+14} ${nx[0]-1.5*s} ${y+15.5}`,2.9);
  const m=(v.si+v.so)/2,cg=v.oe>=0&&v.ot<=1.05&&v.so===-19?0:0;for(const[e,a,b]of[[eg,v.so,v.si],[ed,v.si,v.so]]){const q=e[1],X=e[0];trait(`M${X-9*q} ${y+a} C${X-4*q} ${y+m-3.4} ${X+4*q} ${y+m-3.4} ${X+9*q} ${y+b}`,3.6);}
  const h=y+(barbe?31:28),M=tour(152.5,dx*.82),X=cl(M[0],134,167);let{bl,bc,bh,bb,no}=v;bl*=lerp(1,M[1],.7);if(parle>0){const p=cl(parle);bb=Math.max(bb,bh+4+p*12);bh=lerp(bh,Math.min(bh,-1),p);bl*=1-.24*p*(.55+.45*ko);no=Math.max(no,cl(p*3));}
  const ouvert=bb-bh>2.6,q=new Path2D(`M${X-bl} ${h+bc} C${X-bl*.55} ${h+bh} ${X+bl*.55} ${h+bh} ${X+bl} ${h+bc-.8} ${ouvert?`C${X+bl*.72} ${h+bb*1.18} ${X-bl*.72} ${h+bb*1.18} ${X-bl} ${h+bc} Z`:''}`);
  if(ouvert){c.save();c.fillStyle=W;c.fill(q);if(no>0){c.clip(q);c.globalAlpha=cl(no);c.fillStyle='#4A1B2C';c.fill(q);c.fillStyle='#FF8A74';c.beginPath();c.ellipse(X+1,h+bb*1.0,bl*.7,Math.max(2,(bb-bh)*.32),0,0,7);c.fill();c.fillStyle=W;c.beginPath();c.ellipse(X,h+bh+.3,bl*.66,Math.max(1.6,(bb-bh)*.15),0,0,7);c.fill();}c.restore();}
  trait(q,3.1);if(bc<-1.5&&!barbe)for(const g of[-1,1])if(g*dx<5)trait(`M${X+g*(bl+2.4)} ${h+bc-3} q${g*2.2} 3 0 5.6`,1.9,ton(peau,.45));
}
/* ---------- bras : épaule, coude, avant-bras, poignet ---------- */
function bras(p,co,m,mat){const s=co<0?[74,240]:[227,240],h=[m[0],m[1]],dx=h[0]-s[0],dy=h[1]-s[1],d=Math.hypot(dx,dy)||1,L=Math.max(m[4]||78,d/2+1.5),e=Math.sqrt(Math.max(0,L*L-d*d/4)),pli=m[5]||co;
  let nx=-dy/d,ny=dx/d;if(pli==='bas'?ny<0:nx*pli<0||(Math.abs(nx)<.12&&ny<0)){nx=-nx;ny=-ny;}
  const el=[(s[0]+h[0])/2+nx*e,(s[1]+h[1])/2+ny*e],an=Math.atan2(h[1]-el[1],h[0]-el[0]),po=[h[0]-Math.cos(an)*9,h[1]-Math.sin(an)*9];
  const la=Math.hypot(el[0]-s[0],el[1]-s[1]),lb=Math.hypot(po[0]-el[0],po[1]-el[1]),co2=((s[0]-el[0])*(po[0]-el[0])+(s[1]-el[1])*(po[1]-el[1]))/(la*lb+1e-6),ang=Math.acos(cl(co2,-1,1)),rmax=Math.min(la,lb)*.85*Math.tan(ang/2),r=cl(Math.min(rmax,30),.1,200);
  const mk=(fin)=>{const q=new Path2D();q.moveTo(...s);q.arcTo(el[0],el[1],po[0],po[1],r);q.lineTo(...fin);return q;},pt=mk(po);
  const col=(w1,w2,f,q)=>{c.lineWidth=w1;c.strokeStyle=I;c.stroke(q);c.lineWidth=w2;c.strokeStyle=f;c.stroke(q);
    c.save();c.translate(0,7.5);c.globalAlpha=.13;c.lineWidth=w2*.42;c.strokeStyle='#2A2350';c.stroke(q);c.restore();};
  if(o_ombre){dans(o_ombre,()=>{c.save();c.translate(5,12);c.globalAlpha=.13;c.lineWidth=38;c.strokeStyle='#2A2350';c.stroke(pt);c.restore();});}
  if(p.court){col(33,26.8,motif(p.peau,'peau'),pt);
    if(p.tatou){const u=.5,b=[lerp(el[0],po[0],u),lerp(el[1],po[1],u)];G(()=>ops(co<0?D.araignee:D.lys),b[0],b[1],an*180/PI-90+(Math.abs(an)>PI/2?0:0),.84);}
    const u=.66,z=new Path2D();const q=[lerp(s[0],el[0],u),lerp(s[1],el[1],u)];z.moveTo(...s);z.lineTo(...q);const a2=Math.atan2(el[1]-s[1],el[0]-s[0]);
    c.save();c.lineCap='butt';c.lineWidth=40;c.strokeStyle=I;const z2=new Path2D();z2.moveTo(...s);z2.lineTo(q[0]+Math.cos(a2)*3.2,q[1]+Math.sin(a2)*3.2);c.stroke(z2);c.restore();c.lineWidth=40;c.strokeStyle=I;c.beginPath();c.arc(s[0],s[1],20,0,7);c.fillStyle=I;c.fill();
    const mt=motif(p.haut,mat);c.save();c.lineCap='butt';c.lineWidth=33.6;c.strokeStyle=mt;c.stroke(z);c.restore();c.beginPath();c.arc(s[0],s[1],16.8,0,7);c.fillStyle=mt;c.fill();
    G(()=>{c.lineWidth=2;c.strokeStyle=ton(p.haut,.4);c.beginPath();c.moveTo(-5.5,-15.5);c.lineTo(-5.5,15.5);c.stroke();},q[0],q[1],a2*180/PI);}
  else{col(38,31.6,motif(p.haut,mat),pt);
    /* pli du coude et poignet */
    if(ang<2.4){const ab=Math.atan2((s[1]+po[1])/2-el[1],(s[0]+po[0])/2-el[0]),bx=Math.cos(ab),by=Math.sin(ab),q=r/Math.sin(ang/2)-r;c.lineWidth=2.4;c.strokeStyle=ton(p.haut,.5);for(const g of[-1,1]){const P=(a,b)=>[el[0]+bx*a-by*g*b,el[1]+by*a+bx*g*b];c.beginPath();c.moveTo(...P(q+14.5,1));c.quadraticCurveTo(...P(q+8,2.5),...P(q+1,8));c.stroke();}}
    G(()=>{trait(rr(-10,-18.5,13,37,5),3,I,motif(ton(p.haut,.1),'toile'));c.lineWidth=1.6;c.strokeStyle=ton(p.haut,.45);for(let i=-12;i<=12;i+=6){c.beginPath();c.moveTo(-8,i);c.lineTo(1,i);c.stroke();}},po[0],po[1],an*180/PI);}
  return{an:an*180/PI};}
let o_ombre=null;
function main(p,co,m,an){const o=m[2]||'p',r=m[3];const f=(L)=>{ops(L,'peau');};
  if(o==='p')G(()=>f(p.main),m[0],m[1],r??(co<0?an:an-180),co<0?1.04:-1.04,1.04);
  else if(o==='o')G(()=>f(p.paume),m[0],m[1],r??an+90,co<0?1.06:-1.06,1.06);}
const MAT={elle:'maille',jo:'toile',mamie:'maille',boucles:'toile',casq:'maille',cost:'toile',cuis:'toile',queue:'maille',jeune:'toile',turban:'toile',tresses:'maille',raides:'maille'};
const TETE={casq:1,turban:1};
/* ---------- personnage ---------- */
function perso(n,o){const p=D.p[n],t=RT,s=o.s||1,v=o.v||V.sourire,gr=o.gr||0,mat=MAT[n],id=SCN+n+(o.id||''),cg=o.cl??(()=>{const u=((t+gr*1.31)%3.3);return u<.15?Math.abs(u/.075-1):1;})();
  const g0=o.g||[62,372,'p'],d0=o.d||[238,372,'p'],mou=o.mou??1;
  const S=ressort(id,[g0[0],g0[1],d0[0],d0[1],o.tr||0,o.dx||0,o.dy||0,o.tx||0,o.ty||0],[5,5,5,5,4.2,4.6,4.6,5,5],[.62,.62,.62,.62,.5,.62,.62,.5,.5]);
  const g=[S[0],S[1],...g0.slice(2)],d=[S[2],S[3],...d0.slice(2)],DX=cl(S[5],-12.5,12.5),DY=cl(S[6],-10,10);
  /* élan : le corps s'incline et s'étire selon la vitesse */
  const me=RS.get(id);const px=me.px??o.x,py=me.py??o.y,vx=DT>0?(o.x-px)/DT/s:0,vy=DT>0?(o.y-py)/DT/s:0;if(me.pt!==t){me.px=o.x;me.py=o.y;me.pt=t;}
  const M=ressort(id+'e',[cl(-vx*.00055,-.2,.2)*mou,cl(-vy*.00022,-.09,.1)*mou,S[4]],[3,4.5,2.3],[.38,.42,.22]);
  const re=1+.008*Math.sin(t*2.6+gr);
  c.save();c.translate(o.x||0,o.y||0);if(o.r)c.rotate(o.r*PI/180);c.transform(1,0,-M[0],1,0,0);c.scale((o.m?-1:1)*s*(o.sx||1)*(1-M[1]*.7),s*(o.sy||1)*(1+M[1]));c.translate(-150,-392);
  const corps=o.jambes?p.tronc:p.buste,cp=p2(corps[0][0]);
  const tr=S[4]+br(t,.8,gr)*1.1,TX_=150+S[7],TY=186+S[8],tete=f=>{c.save();c.translate(TX_,TY);c.rotate(tr*PI/180);if(o.ts)c.scale(1/o.ts,o.ts);c.translate(-150,-186);f();c.restore();};
  if(o.ombre!==0){c.save();c.globalAlpha=.10;c.translate(-9,7);c.fillStyle='#2A2350';c.fill(cp);tete(()=>{c.fill(p2(p.crane[0][0]));for(const q of[p.arr,p.devant])for(const z of q)if(z[1]!=='none')c.fill(p2(z[0]),z[4]?'evenodd':'nonzero');});c.restore();}
  if(o.jambes)jambes(p,o.jambes);
  const hm=f=>!TETE[n]&&f===p.poilc?'cheveux':'toile';
  tete(()=>{c.save();c.translate(150,118);c.rotate((M[2]-S[4])*.55*PI/180);c.translate(-150-DX*.35,-118);ops(p.arr,hm);c.restore();});
  /* cou */
  ops(p.cou,'peau');dans(p2(p.cou[0][0]),()=>{c.globalAlpha=.2;c.fillStyle='#7A2B3A';c.beginPath();c.ellipse(150+DX*.4,170+DY*.4,30,13,0,0,7);c.fill();});
  ops(corps,mat);
  dans(cp,()=>{const a=c.createLinearGradient(56,0,250,0);a.addColorStop(0,'rgba(42,35,80,.20)');a.addColorStop(.3,'rgba(42,35,80,.03)');a.addColorStop(.8,'rgba(42,35,80,0)');a.addColorStop(1,'rgba(42,35,80,.10)');c.fillStyle=a;c.fillRect(30,180,240,470);
    c.save();c.globalAlpha=.5;c.fillStyle=motif('#2A2350','hach',.25);c.globalAlpha=.13;c.beginPath();c.moveTo(40,250);c.quadraticCurveTo(92,330,86,640);c.lineTo(30,640);c.fill();c.restore();
    c.globalAlpha=.14;c.fillStyle='#2A2350';c.beginPath();c.ellipse(150+DX*.5+S[7],192,44,16,0,0,7);c.fill();});
  c.lineWidth=3.2;c.strokeStyle=I;c.stroke(cp);
  ops(p.acc,'toile');if(o.sur)o.sur();
  const dv=o.dev||'';let ag,ad;o_ombre=cp;
  if(!dv.includes('d'))ad=bras(p,1,d,mat);if(!dv.includes('g'))ag=bras(p,-1,g,mat);
  if(o.sous)o.sous();
  tete(()=>{const cr=p2(p.crane[0][0]);ops(p.crane,'peau');
    dans(cr,()=>{c.save();c.translate(DX*.12,6.5+DY*.2);c.globalAlpha=.13;c.fillStyle='#7A2B3A';for(const z of p.devant)if(z[1]!=='none'&&z[0].length>120)c.fill(p2(z[0]),z[4]?'evenodd':'nonzero');c.restore();
      const a=c.createLinearGradient(112,0,190,0);a.addColorStop(0,'rgba(122,43,58,'+(.16+DX*.008)+')');a.addColorStop(.35,'rgba(122,43,58,0)');a.addColorStop(.75,'rgba(122,43,58,0)');a.addColorStop(1,'rgba(122,43,58,'+(.10-DX*.006)+')');c.fillStyle=a;c.fillRect(100,70,100,110);});
    if(p.poil.length){c.save();c.translate(0,(o.parle||0)*1.6);ops(p.poil,'cheveux');c.restore();}
    c.save();c.translate(DX*.12,DY*.18);ops(p.devant,hm);c.restore();
    const f=()=>face(v,{dx:DX,dy:DY,lx:o.lx||0,ly:o.ly||0,barbe:p.barbe,cl:cg,parle:o.parle||0,ko:o.ko||0,lun:p.lun,peau:p.peau});f();
    if(p.barbe){c.save();c.translate(0,(o.parle||0)*1.6);c.restore();}
    if(o.surtete)o.surtete();});
  if(o.tenu)o.tenu();
  if(dv.includes('g'))ag=bras(p,-1,g,mat);if(dv.includes('d')){if(o.brasd===0)ad={an:0};else ad=bras(p,1,d,mat);}if(o.tenu2)o.tenu2();o_ombre=null;
  if(!o.sansg)main(p,-1,g,ag.an);if(!o.sansd)main(p,1,d,ad.an);if(o.fin)o.fin();c.restore();}
/* jambes : cycle de course */
function jambes(p,o){const ph=o.ph,f='#4A5478',pas=(a)=>{const u=((a%1)+1)%1;return u<.38?[lerp(82,-86,u/.38),0,u/.38*.4]:[lerp(-86,82,E.io((u-.38)/.62)),-Math.sin((u-.38)/.62*PI)*96,Math.sin((u-.38)/.62*PI)];};
  for(const j of[1,0]){const[fx,fy,le]=pas(ph+j*.5),h=[j?168:132,408],q=[150+fx*1.25,612+fy],dx=q[0]-h[0],dy=q[1]-h[1],d0=Math.hypot(dx,dy),L=Math.max(106,d0/2+1),e=Math.sqrt(Math.max(0,L*L-d0*d0/4)),kx=(h[0]+q[0])/2+dy/d0*e,ky=(h[1]+q[1])/2-dx/d0*e,pt=new Path2D();pt.moveTo(...h);pt.arcTo(kx,ky,q[0],q[1],26);pt.lineTo(...q);
    c.lineWidth=52;c.strokeStyle=I;c.stroke(pt);c.lineWidth=45;c.strokeStyle=motif(j?ton(f,.25):f,'toile');c.stroke(pt);
    G(()=>{trait('M-24 -16 C-26 6 -26 18 -20 20 L44 20 C52 8 38 -4 20 -8 L16 -18 Z',4,I,motif(j?'#C9705F':R,'toile'));trait('M-22 20 L46 20',7,I);trait('M14 -2 L22 -8 M22 3 L30 -3',2.6,W);},q[0],q[1]+4,lerp(0,-46,le)*(fx<0?-1:.35));}}
/* ---------- objets : tous les outils du quotidien ---------- */
const ombreP=(p,a=.16,x=7,y=11)=>{c.save();c.translate(x,y);c.globalAlpha=a;c.fillStyle='#2A2350';c.fill(p);c.restore();};
const FROISSE=[[[-46,-22],[-8,-34],[12,-6],[-20,10]],[[12,-6],[46,-26],[46,14],[22,24]],[[-20,10],[12,-6],[22,24],[-4,44]],[[-46,20],[-20,10],[-4,44],[-46,58]],[[-8,-34],[30,-58],[46,-26],[12,-6]]];
function feuille(x,y,r,s,txt,f=W,o={}){G(()=>{const pl=o.pli||0,p=p2(`M-44 -56 L30 -58 L45 -43 Q${47+pl} 0 46 56 L-46 58 Q${-44+pl} 0 -44 -56 Z`),dos=(o.sx||1)<0,n=(txt?txt.length*7+txt.charCodeAt(txt.length-1):3);if(o.ombre!==0)ombreP(p,.14,4,6);trait(p,0,I,motif(dos?ton(f,.05):f,'feuille',.3));
  const om=rgb(mel(f,f===W?'#4A4470':'#5A2A18',.72)).join(',');
  dans(p,()=>{
    /* papier froissé : facettes claires et sombres, puis les plis d'une feuille pliée en quatre */
    const mx=n%2?-1:1;for(let i=0;i<FROISSE.length;i++){const q=FROISSE[(i+n)%5],L=c.createLinearGradient(q[0][0]*mx,q[0][1],q[2][0]*mx,q[2][1]),so=(i+n)%2;L.addColorStop(0,so?`rgba(${om},.17)`:'rgba(255,255,255,.5)');L.addColorStop(.75,'rgba(255,255,255,0)');c.fillStyle=L;c.beginPath();q.forEach((v,k2)=>k2?c.lineTo(v[0]*mx,v[1]):c.moveTo(v[0]*mx,v[1]));c.closePath();c.fill();}
    const pli=(a,b,A,Z)=>{const L=c.createLinearGradient(a,b,A,Z);L.addColorStop(0,`rgba(${om},0)`);L.addColorStop(.46,`rgba(${om},.22)`);L.addColorStop(.5,`rgba(${om},.42)`);L.addColorStop(.52,'rgba(255,255,255,.85)');L.addColorStop(.62,'rgba(255,255,255,.3)');L.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=L;c.fillRect(-50,-62,100,124);};
    pli(0,-22,0,16);pli(-15,0,17,0);
    c.lineWidth=1.1;c.strokeStyle=`rgba(${om},.16)`;for(let z=-10;z<54;z+=8){c.beginPath();c.moveTo(-46,z);c.lineTo(47,z-.6);c.stroke();}
    c.lineWidth=1.5;c.strokeStyle='rgba(224,67,47,.42)';c.beginPath();c.moveTo(-36,-60);c.lineTo(-37,60);c.stroke();
    const L=c.createLinearGradient(0,34,0,58);L.addColorStop(0,`rgba(${om},0)`);L.addColorStop(1,`rgba(${om},.14)`);c.fillStyle=L;c.fillRect(-50,34,100,28);
  });
  trait(p,3.4,I);trait('M30 -58 L31 -42 L45 -43 Z',2.6,I,ton(f,.14));
  if(dos){}else{if(txt){c.fillStyle=I;c.font=`${txt.length>5?21:25}px "Young Serif"`;c.textAlign='center';c.fillText(txt,-1,-19);}
  c.lineWidth=3;c.strokeStyle=B;c.beginPath();c.moveTo(-29,5);c.lineTo(31,4);c.moveTo(-29,21);c.lineTo(31,20);c.moveTo(-29,37);c.lineTo(8,36);c.stroke();}
  if(o.croix){c.lineWidth=9;c.strokeStyle=RO;const u=o.croix;c.beginPath();c.moveTo(-32,-38);c.lineTo(lerp(-32,32,cl(u*2)),lerp(-38,40,cl(u*2)));if(u>.5){c.moveTo(32,-38);c.lineTo(lerp(32,-32,cl(u*2-1)),lerp(-38,40,cl(u*2-1)));}c.stroke();}
  },x,y,r,s*(o.sx||1),s);}
const OB={
 tableau(o){const p=rr(-58,-48,116,96,7);ombreP(p);trait(p,3.6,I,motif(W,'papier'));dans(p,()=>{c.fillStyle=motif(VE,'papier');c.fillRect(-58,-48,116,22);c.fillStyle=motif(BP,'papier');c.fillRect(-58,-48,22,96);for(let i=0;i<9;i++)if(hz(i+(o.n||0)*7)>.45){c.fillStyle=[R,Y,C,LI][Math.floor(hz(i+(o.n||0)*3)*4)];c.fillRect(-34+(i%3)*30,-23+Math.floor(i/3)*24,26,20);}c.lineWidth=2;c.strokeStyle=ton(BP,.35);c.beginPath();for(const x of[-36,-6,24]){c.moveTo(x,-48);c.lineTo(x,48);}for(const y of[-25,-1,23]){c.moveTo(-58,y);c.lineTo(58,y);}c.stroke();});c.lineWidth=3.6;c.strokeStyle=I;c.stroke(p);},
 liste(){const p=rr(-44,-58,88,118,8);ombreP(p);trait(p,3.6,I,motif('#D9A46A','bois'));trait(rr(-36,-46,72,98,3),2.6,I,motif(W,'papier'));trait(rr(-20,-66,40,18,6),3.2,I,'#B9BED0');c.lineWidth=3;for(let i=0;i<4;i++){c.strokeStyle=I;c.strokeRect(-28,-32+i*21,10,10);c.strokeStyle=B;c.beginPath();c.moveTo(-11,-26+i*21);c.lineTo(i%2?18:28,-27+i*21);c.stroke();}},
 mail(o){const p=rr(-60,-40,120,82,8);ombreP(p);trait(p,3.6,I,motif(CR,'papier'));trait('M-58 -36 L0 12 L58 -36',3.4);trait('M-56 38 L-16 0 M56 38 L16 0',2.6,ton(CR,.35));const n=o.nb||'9+';rond(56,-40,21,RO,3.4);c.fillStyle=W;c.font='700 20px Atkinson';c.textAlign='center';c.fillText(n,56,-33);},
 carnet(){const p=rr(-42,-56,88,114,8);ombreP(p);trait(p,3.6,I,motif(B,'toile'));trait(rr(-14,-36,46,26,4),2.8,I,motif(CR,'papier'));trait('M-6 -26 L24 -27 M-6 -18 L14 -19',2.4,I);trait('M30 -56 L30 58',4,Y);for(let i=0;i<7;i++){rond(-40,-46+i*16,3.4,I,0);trait(`M-52 ${-46+i*16} C-52 ${-54+i*16} -36 ${-54+i*16} -38 ${-46+i*16}`,3.4,'#9AA0B8');}},
 tel(o){const p=rr(-34,-62,68,124,13);ombreP(p);trait(p,3.8,I,'#3A3553');trait(rr(-27,-50,54,96,4),2.4,I,motif(BP,'papier'));const n=o.n??3;const b=[[-22,-42,34,18,W],[-10,-18,32,18,Y],[-22,6,38,18,VE]];b.slice(0,n).forEach(([x,y,w,h,f])=>{trait(rr(x,y,w,h,7),2.2,I,f);trait(`M${x+6} ${y+9} L${x+w-7} ${y+9}`,2.6,I);});rond(0,54,3,W,0);},
 postit(){const p=new Path2D('M-34 -34 L34 -34 L34 20 L20 34 L-34 34 Z');ombreP(p);trait(p,3.4,I,motif(Y,'papier'));trait('M34 20 L20 20 L20 34 Z',2.6,I,ton(Y,.2));trait('M-22 -16 L20 -17 M-22 -2 L14 -3 M-22 12 L4 11',3,I);},
 bulle(o){const p=new Path2D('M-46 -30 C-46 -38 -40 -40 -34 -40 L34 -40 C42 -40 46 -36 46 -28 L46 8 C46 18 40 20 34 20 L-6 20 L-24 38 L-22 20 L-34 20 C-42 20 -46 16 -46 8 Z');ombreP(p);trait(p,3.6,I,motif(o.f||W,'papier'));for(const x of[-20,0,20])rond(x,-10,5,I,0);}};
const objet=(n,x,y,r,s,o={})=>G(()=>OB[n](o),x,y,r,s*(o.sx||1),s);
/* un outil farceur, avec des jambes et un visage */
function coureur(n,x,y,s,t,o={}){const f=o.f??5.2,ph=t*f*PI+(o.ph||0),h={tableau:48,liste:60,mail:42,carnet:58,tel:62,postit:34}[n];G(()=>{const bo=-Math.abs(Math.sin(ph))*9;for(const j of[0,1]){const a=ph+j*PI,X=j?18:-18,fx=X+Math.sin(a)*34,fy=h+54-Math.max(0,Math.cos(a))*30,q=new Path2D();q.moveTo(X,h-4+bo);q.quadraticCurveTo(X+20+Math.sin(a)*10,h+26+bo,fx,fy);fil(q,8,W);G(()=>trait('M-9 -8 C-12 6 -8 8 0 8 L20 8 C24 0 12 -6 4 -8 Z',3,I,motif(j?RO:ton(RO,.25),'toile')),fx,fy,Math.cos(a)>0?-20:0);}
  G(()=>{OB[n](o);const yy={tableau:-4,liste:-8,mail:6,carnet:16,tel:-20,postit:-6}[n];for(const X of[-13,15]){rond(X,yy,11,W,3);rond(X+(o.lx??-3.5),yy,4.8,I,0);rond(X+(o.lx??-3.5)+1.6,yy-1.8,1.5,W,0);}if(o.nar)trait(`M-15 ${yy+17} C-8 ${yy+32} 14 ${yy+32} 20 ${yy+16} Z`,3,I,'#4A1B2C');else trait(`M-13 ${yy+17} C-6 ${yy+25} 12 ${yy+25} 17 ${yy+16}`,3.2);},0,bo,o.r??5);},x,y,0,s);}
const eclats=(x,y,r1,r2,n,a0,a1,w=6,s=RO,ond=0)=>{c.lineWidth=w;c.strokeStyle=s;for(let i=0;i<n;i++){const a=lerp(a0,a1,n>1?i/(n-1):.5)*PI/180,X=Math.cos(a),Z=Math.sin(a);c.beginPath();if(ond){const p=[];for(let j=0;j<=6;j++){const q=lerp(r1,r2,j/6),b=Math.sin(j*1.9+ond+i)*5;p.push([x+X*q-Z*b,y+Z*q+X*b]);}c.stroke(lisse(p));}else{c.moveTo(x+X*r1,y+Z*r1);c.lineTo(x+X*r2,y+Z*r2);c.stroke();}}};
/* un brin de laine le long d'une suite de points : contour, brin, torsade en biais, petits poils */
function laine(P,a,b,w,ph=0){const S=[];for(let i=a;i<b-1;i++){const A=P[Math.max(i-1,0)],Q=P[i],F=P[i+1],G2=P[Math.min(i+2,P.length-1)],x1=Q[0]+(F[0]-A[0])/6,y1=Q[1]+(F[1]-A[1])/6,x2=F[0]-(G2[0]-Q[0])/6,y2=F[1]-(G2[1]-Q[1])/6,n=Math.max(3,Math.ceil(Math.hypot(F[0]-Q[0],F[1]-Q[1])/(w*.3)));for(let j2=0;j2<n;j2++){const u=j2/n,v=1-u;S.push([v*v*v*Q[0]+3*v*v*u*x1+3*v*u*u*x2+u*u*u*F[0],v*v*v*Q[1]+3*v*v*u*y1+3*v*u*u*y2+u*u*u*F[1],i*31+j2]);}}
  S.push([...P[b-1],b*31]);const l=new Path2D(),cl2=new Path2D(),fo=new Path2D(),po=new Path2D();S.forEach((q,i)=>i?l.lineTo(q[0],q[1]):l.moveTo(q[0],q[1]));
  const pe=w*1.04;ph=((ph%pe)+pe)%pe;let L=0,pas=ph>pe/2?ph-pe/2:ph,k2=ph>pe/2?1:0;for(let i=1;i<S.length;i++){const A=S[i-1],Q=S[i],d=Math.hypot(Q[0]-A[0],Q[1]-A[1])||1;L+=d;if(L<pas)continue;pas=L+w*.52;k2++;const ux=(Q[0]-A[0])/d,uy=(Q[1]-A[1])/d,nx=-uy,ny=ux,h=w*.46,e=w*.34;
    const g=k2%2?cl2:fo;g.moveTo(Q[0]-nx*h-ux*e,Q[1]-ny*h-uy*e);g.quadraticCurveTo(Q[0]-ux*e*.1+nx*h*.1,Q[1]-uy*e*.1+ny*h*.1,Q[0]+nx*h+ux*e,Q[1]+ny*h+uy*e);
    const z=hz(Q[2]);if(z>.45){const s=hz(Q[2]+5)>.5?1:-1,lo=w*(.3+hz(Q[2]+9)*.55),X=Q[0]+nx*s*w*.6,Y2=Q[1]+ny*s*w*.6,bi=(hz(Q[2]+3)-.5)*w*1.3;po.moveTo(X,Y2);po.quadraticCurveTo(X+nx*s*lo*.6+ux*bi*.2,Y2+ny*s*lo*.6+uy*bi*.2,X+nx*s*lo+ux*bi,Y2+ny*s*lo+uy*bi);}}
  return{l,cl2,fo,po};}
function brin(q,w,halo){c.save();c.lineCap='round';if(halo){c.lineWidth=w*1.5;c.strokeStyle=halo;c.stroke(q.l);}c.lineWidth=Math.max(.8,w*.11);c.strokeStyle='#3F63D8';c.stroke(q.po);c.lineWidth=w*1.08;c.strokeStyle=B;c.stroke(q.l);c.lineWidth=w*.2;c.strokeStyle='#14308F';c.stroke(q.fo);c.lineWidth=w*.2;c.strokeStyle='#6D8AF0';c.stroke(q.cl2);c.restore();}
function noeud(x,y,r,o={}){const p=nd(x,y,r,o.n||23,o.s||0,o.ph||0);c.save();c.globalAlpha*=.16;c.fillStyle='#2A2350';c.beginPath();c.ellipse(x+r*.08,y+r*.16,r*.96,r*.94,0,0,7);c.fill();c.restore();
  if(o.fond!==0)rond(x,y,r*.9,o.fond||'#16307F',0);const w=(o.w||6)*1.22,M=9,n=p.length;
  /* duvet autour de la pelote */
  {const d=new Path2D();for(let i=0;i<90;i++){const a=hz(i+3)*2*PI,q=r*(.9+hz(i+50)*.09),l=r*(.05+hz(i+90)*.1),b=a+(hz(i+20)-.5)*.35;d.moveTo(x+Math.cos(a)*q,y+Math.sin(a)*q*.97);d.quadraticCurveTo(x+Math.cos(a)*(q+l*.6),y+Math.sin(a)*(q+l*.6)*.97,x+Math.cos(b)*(q+l),y+Math.sin(b)*(q+l)*.97);}c.save();c.lineWidth=Math.max(.9,w*.12);c.strokeStyle='#3F63D8';c.stroke(d);c.restore();}
  for(let j=0;j<M;j++){const a=Math.floor(j*n/M),b=Math.min(n,Math.floor((j+1)*n/M)+2);brin(laine(p,a,b,w),w,'#0E2168');}
  /* volume : lumière en haut à gauche, ombre en bas */
  c.save();c.globalCompositeOperation='source-atop';let g=c.createRadialGradient(x-r*.34,y-r*.4,r*.05,x-r*.34,y-r*.4,r*.95);g.addColorStop(0,'rgba(190,206,255,.34)');g.addColorStop(1,'rgba(190,206,255,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r*.98,0,7);c.fill();g=c.createRadialGradient(x-r*.2,y-r*.25,r*.55,x-r*.2,y-r*.25,r*1.28);g.addColorStop(0,'rgba(10,20,80,0)');g.addColorStop(1,'rgba(10,20,80,.42)');c.fillStyle=g;c.beginPath();c.arc(x,y,r*.98,0,7);c.fill();c.restore();return p;}
function coeur(x,y,s,f=RO,r=0){G(()=>{const p=p2('M0 16 C-24 -2 -26 -20 -13 -23 C-5 -25 0 -18 0 -13 C0 -18 6 -25 14 -23 C27 -19 24 -2 0 16 Z');ombreP(p,.14,2,3);trait(p,3,I,motif(f,'papier'));trait('M-14 -14 C-13 -18 -10 -19 -8 -18',2.4,W);},x,y,r,s);}
const cam=(q,f)=>{c.save();c.translate(540,960);c.rotate((q[3]||0)*PI/180);c.scale(q[2],q[2]);c.translate(-q[0],-q[1]);f();c.restore();};
const fond=(f,m='mur')=>{c.setTransform(1,0,0,1,MG,MG);c.fillStyle=m?motif(f,m,1.6):f;c.fillRect(-MG,-MG,1080+2*MG,1920+2*MG);};
const secoue=(t,a)=>[Math.sin(t*71)*a,Math.cos(t*83)*a];
/* ---------- passe finale : le trait respire, grain de papier ---------- */
let gl,glu={};const sortie=document.createElement('canvas');sortie.width=1080;sortie.height=1920;document.body.append(sortie);
function prepGL(){gl=sortie.getContext('webgl',{preserveDrawingBuffer:true,antialias:false});const sh=(ty,s)=>{const o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o;};
 const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;v.y=1.-v.y;gl_Position=vec4(a,0,1);}'));
 gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision mediump float;varying vec2 v;uniform sampler2D T,N;uniform vec2 d;uniform float g;
 void main(){vec2 p=v*vec2(1080.,1920.);vec4 n=texture2D(N,p/760.+d);vec2 q=v+(n.rg-.5)*vec2(4.6/1080.,4.6/1920.);vec3 c=texture2D(T,(q*vec2(1080.,1920.)+100.)/vec2(1280.,2120.)).rgb;vec4 f=texture2D(N,p/300.);vec4 h=texture2D(N,p/128.+.37);
 float l=dot(c,vec3(.3,.59,.11));float encre=smoothstep(.32,.1,l);c=mix(c,c+vec3(.10,.095,.13),encre*smoothstep(.60,.82,f.b)*g);c*=1.035-g*(.075*(f.b-.35)+.045*(h.a-.5));c+=g*.02*(n.a-.5);
 vec2 w=(v-.5)*vec2(.9,1.);c*=1.-.10*smoothstep(.35,.75,length(w));gl_FragColor=vec4(c,1.);}`));
 gl.linkProgram(p);gl.useProgram(p);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 /* bruit sans couture : rg = ondulation lente, b = grain moyen, a = grain fin */
 const S=512,bu=new Uint8Array(S*S*4),oct=(per,s)=>{const m=[];for(let i=0;i<per*per;i++)m.push(hz(i*1.7+s*911));return(x,y)=>{const X=x/S*per,Z=y/S*per,i=Math.floor(X),j=Math.floor(Z),u=E.io(X-i),w=E.io(Z-j),q=(a,b)=>m[(a%per)+(b%per)*per];return lerp(lerp(q(i,j),q(i+1,j),u),lerp(q(i,j+1),q(i+1,j+1),u),w);};};
 const r1=oct(9,1),r2=oct(21,2),g1=oct(9,3),g2=oct(21,4),b1=oct(170,5),b2=oct(64,6);for(let y=0;y<S;y++)for(let x=0;x<S;x++){const i=(x+y*S)*4;bu[i]=255*(r1(x,y)*.6+r2(x,y)*.4);bu[i+1]=255*(g1(x,y)*.6+g2(x,y)*.4);bu[i+2]=255*(b1(x,y)*.65+b2(x,y)*.35);bu[i+3]=255*hz(i*.77+5);}
 const tx=(u,f)=>{const o=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,o);for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,f?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return o;};
 tx(1,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,S,S,0,gl.RGBA,gl.UNSIGNED_BYTE,bu);tx(0,0);gl.uniform1i(gl.getUniformLocation(p,'T'),0);gl.uniform1i(gl.getUniformLocation(p,'N'),1);glu={d:gl.getUniformLocation(p,'d'),g:gl.getUniformLocation(p,'g')};gl.viewport(0,0,1080,1920);}
function tirage(t){gl.activeTexture(gl.TEXTURE0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,cv);const i=Math.floor(t*7);gl.uniform2f(glu.d,hz(i),hz(i+99));gl.uniform1f(glu.g,1);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
let D;async function pret(){D=await(await fetch('pieces.json')).json();for(const[n,u]of[['Young Serif','young-serif.woff2'],['Atkinson','atkinson-700.woff2']]){const f=new FontFace(n,`url(polices/${u})`);await f.load();document.fonts.add(f);}c.lineCap=c.lineJoin='round';prepGL();}
