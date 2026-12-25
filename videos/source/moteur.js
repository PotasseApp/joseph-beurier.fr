/* Moteur : personnages articulés dans le style du site. Unités : 300 x 400 par personnage. */
const I='#1E1B2B',B='#1B3FBF',Y='#FFC93C',R='#FF9A86',C='#CFE0FF',W='#FFFFFF',LI='#C9B8FF',VE='#8CCFA0',NU='#14235C',BP='#E6EEFF',RO='#E0432F';
const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;document.body.append(cv);const c=cv.getContext('2d');
const lerp=(a,b,u)=>a+(b-a)*u,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),PI=Math.PI;
const E={lin:u=>u,io:u=>u*u*(3-2*u),out:u=>1-Math.pow(1-u,3),in:u=>u*u*u,back:u=>1+2.7*Math.pow(u-1,3)+1.7*Math.pow(u-1,2),
  el:u=>u<=0?0:u>=1?1:1-Math.pow(2,-9*u)*Math.cos(u*PI*4.2)};
/* clés : [[t,valeur,adoucissement],...] ; valeur = nombre ou tableau */
const k=(t,L)=>{if(t<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(t<L[i][0]){const a=L[i-1],b=L[i],u=(E[b[2]||'io'])((t-a[0])/(b[0]-a[0]));return Array.isArray(a[1])?a[1].map((v,j)=>typeof v==='number'?lerp(v,b[1][j],u):b[1][j]):lerp(a[1],b[1],u);}return L[L.length-1][1];};
const on=(t,a,d=.25,e='io')=>E[e](cl((t-a)/d));
const br=(t,f=1,s=0)=>Math.sin(t*f*2.1+s*1.7)*.6+Math.sin(t*f*3.7+s*4.1)*.4;           /* mouvement libre */
const hz=(n)=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);};
/* visages */
const V={ /* sourcils : dedans g/d, dehors g/d ; œil : ouverture, taille ; bouche : coins (demi-largeur, hauteur), haut, bas ; sombre, dents */
  sourire:{si:-15,so:-12,oe:1,ot:1,bl:12.5,bc:-1.5,bh:6,bb:7,no:0,ro:0},
  rire:{si:-19,so:-16,oe:-1,ot:1,bl:16,bc:-5,bh:-3,bb:17,no:0,ro:.6},
  grand:{si:-19,so:-14,oe:1,ot:1.05,bl:16,bc:-4,bh:-3,bb:14,no:0,ro:.3},
  joie:{si:-25,so:-20,oe:1,ot:1.25,bl:15,bc:-5,bh:-5,bb:18,no:.9,ro:.6},
  inquiet:{si:-21,so:-11,oe:1,ot:1.05,bl:10,bc:4,bh:-.5,bb:0,no:0,ro:0},
  triste:{si:-22,so:-9,oe:.62,ot:1,bl:9.5,bc:6,bh:.5,bb:1,no:0,ro:0},
  neutre:{si:-14,so:-12,oe:1,ot:1,bl:9.5,bc:1,bh:1.4,bb:1.6,no:0,ro:0},
  las:{si:-15,so:-10,oe:.42,ot:1,bl:9,bc:4,bh:1,bb:1.6,no:0,ro:0},
  agace:{si:-9,so:-18,oe:.85,ot:1,bl:11,bc:5,bh:-2,bb:-1.6,no:0,ro:.25},
  crie:{si:-7,so:-22,oe:1,ot:1.2,bl:16,bc:0,bh:-9,bb:19,no:1,ro:1},
  surpris:{si:-26,so:-20,oe:1,ot:1.3,bl:6.5,bc:2,bh:-5,bb:9,no:1,ro:0},
  espoir:{si:-24,so:-18,oe:1,ot:1.2,bl:12,bc:-1,bh:5,bb:6.5,no:0,ro:.3},
  tendre:{si:-19,so:-14,oe:-.7,ot:1,bl:12.5,bc:-2,bh:6,bb:7,no:0,ro:.6},
  effort:{si:-7,so:-17,oe:.35,ot:1,bl:13,bc:2,bh:-4,bb:7,no:0,ro:.6},
  malin:{si:-15,so:-12,oe:1,ot:1,bl:13,bc:-2,bh:5,bb:6.5,no:0,ro:.2},
  fige:{si:-24,so:-17,oe:1,ot:1.45,bl:9,bc:3,bh:1,bb:2,no:0,ro:0}};
const visage=(t,L,d=.2)=>{let v={...V[L[0][1]]};for(let i=1;i<L.length;i++){if(t<L[i][0])break;const u=E.out(cl((t-L[i][0])/(L[i][2]||d))),b=V[L[i][1]];for(const q in v)v[q]=lerp(v[q],b[q],u);}return v;};
let P;const cache=new Map(),p2=d=>{let p=cache.get(d);if(!p)cache.set(d,p=new Path2D(d));return p;};
const ops=(L,rec)=>{for(const[d,f,s,w,e]of L){const p=p2(d);if(f!=='none'){c.fillStyle=rec?rec(f):f;c.fill(p,e?'evenodd':'nonzero');}if(s!=='none'&&w){c.strokeStyle=s;c.lineWidth=w;c.stroke(p);}}};
const G=(f,x=0,y=0,r=0,sx=1,sy=sx)=>{c.save();c.translate(x,y);if(r)c.rotate(r*PI/180);if(sx!==1||sy!==1)c.scale(sx,sy);f();c.restore();};
const trait=(d,w=3.2,s=I,f)=>{const p=typeof d==='string'?new Path2D(d):d;if(f){c.fillStyle=f;c.fill(p);}if(w){c.lineWidth=w;c.strokeStyle=s;c.stroke(p);}};
const rond=(x,y,r,f,w=3.2,s=I)=>{c.beginPath();c.arc(x,y,Math.max(0,r),0,7);if(f){c.fillStyle=f;c.fill();}if(w){c.lineWidth=w;c.strokeStyle=s;c.stroke();}};
/* courbe lisse passant par des points */
const lisse=(p,p0=new Path2D())=>{p0.moveTo(p[0][0],p[0][1]);for(let i=0;i<p.length-1;i++){const a=p[Math.max(i-1,0)],q=p[i],e=p[i+1],d=p[Math.min(i+2,p.length-1)];p0.bezierCurveTo(q[0]+(e[0]-a[0])/6,q[1]+(e[1]-a[1])/6,e[0]-(d[0]-q[0])/6,e[1]-(d[1]-q[1])/6,e[0],e[1]);}return p0;};
const fil=(p,w=6,halo=W)=>{const q=Array.isArray(p)?lisse(p):p;if(halo){c.lineWidth=w+7;c.strokeStyle=halo;c.stroke(q);}c.lineWidth=w;c.strokeStyle=B;c.stroke(q);};
const nd=(x,y,r,n=21,s=0,ph=0)=>{const N=Math.round(n*1.9);return Array.from({length:N},(_,i)=>{const a=i*1.02+s,ti=i*.31+ph,A=r*(.86+.16*Math.sin(i*1.7+s)),Q=r*(.5+.34*Math.sin(i*.73+1)),X=Math.cos(a)*A,Z=Math.sin(a)*Q;return[x+X*Math.cos(ti)-Z*Math.sin(ti),y+X*Math.sin(ti)+Z*Math.cos(ti)];});};
/* visage dessiné : dx,dy = la tête se tourne */
function face(v,o){const{dx=0,dy=0,lx=0,ly=0,barbe=0,cl:cligne=1,parle=0,ko=0}=o,x=150+dx,y=129+dy;
  if(v.ro>.02){c.globalAlpha=v.ro*.55;c.fillStyle='#FF7F66';for(const s of[-1,1]){c.beginPath();c.ellipse(x+1+s*24,y+13,7.5,5,0,0,7);c.fill();}c.globalAlpha=1;}
  const sq=(s,ex)=>{ /* œil */ const X=x+(s<0?-15:17),Yy=y+(s<0?0:-1),op=v.oe<0?v.oe:v.oe*cligne,r=3.9*v.ot;
    if(v.ot>1.12&&op>.3){rond(X,Yy,7.6*v.ot*.86,W,2.4);rond(X+lx*3.2,Yy+ly*3.2,r*.78,I,0);return;}
    if(op<0){trait(`M${X-7} ${Yy+2} C${X-4} ${Yy-5*-op-1} ${X+4} ${Yy-5*-op-1} ${X+7} ${Yy+2}`,3.2);return;}
    if(op<.18){trait(`M${X-6.5} ${Yy} C${X-3} ${Yy+3.4} ${X+3} ${Yy+3.4} ${X+6.5} ${Yy}`,3);return;}
    c.save();c.translate(X+lx*2.6,Yy+ly*2.6);c.scale(1,cl(op,.3,1));c.beginPath();c.arc(0,0,r,0,7);c.fillStyle=I;c.fill();c.restore();
    if(op<.75)trait(`M${X-7} ${Yy-3.4*op-1} C${X-3} ${Yy-6*op-1} ${X+3} ${Yy-6*op-1} ${X+7} ${Yy-3.4*op-1}`,2.8);};
  sq(-1);sq(1);
  trait(`M${x+2} ${y+1} C${x+8} ${y+8} ${x+9} ${y+14} ${x+1} ${y+15}`,2.8);
  const m=(v.si+v.so)/2;trait(`M${x-24} ${y+v.so} C${x-19} ${y+m-3} ${x-12} ${y+m-3} ${x-7} ${y+v.si}`,3.2);trait(`M${x+9} ${y+v.si-1} C${x+15} ${y+m-4} ${x+21} ${y+m-4} ${x+26} ${y+v.so-1}`,3.2);
  /* bouche */
  const h=y+(barbe?31:28),X=x+2.5;let{bl,bc,bh,bb,no}=v;if(parle>0){const p=cl(parle);bb=Math.max(bb,bh+4+p*13);bh=lerp(bh,Math.min(bh,-1),p);bl*=1-.22*p*(.6+.4*ko);no=Math.max(no,cl(p*3));}
  const ouvert=bb-bh>2.6,q=new Path2D(`M${X-bl} ${h+bc} C${X-bl*.55} ${h+bh} ${X+bl*.55} ${h+bh} ${X+bl} ${h+bc-.8} ${ouvert?`C${X+bl*.72} ${h+bb*1.18} ${X-bl*.72} ${h+bb*1.18} ${X-bl} ${h+bc} Z`:''}`);
  if(ouvert){c.save();c.fillStyle=W;c.fill(q);if(no>0){c.clip(q);c.globalAlpha=cl(no);c.fillStyle='#3A1D2E';c.fill(q);c.fillStyle='#FF7F66';c.beginPath();c.ellipse(X+1,h+bb*.98,bl*.7,Math.max(2,(bb-bh)*.3),0,0,7);c.fill();c.fillStyle=W;c.globalAlpha=cl(no)*.95;c.beginPath();c.ellipse(X,h+bh+.5,bl*.62,Math.max(1.5,(bb-bh)*.13),0,0,7);c.fill();}c.restore();}
  trait(q,3);
}
const quad=(a,b,d,u)=>[(1-u)*(1-u)*a[0]+2*(1-u)*u*b[0]+u*u*d[0],(1-u)*(1-u)*a[1]+2*(1-u)*u*b[1]+u*u*d[1]];
/* un bras : épaule, main, coude vers l'extérieur */
function bras(p,co,m){const s=co<0?[72,240]:[229,240],h=[m[0],m[1]],dx=h[0]-s[0],dy=h[1]-s[1],d=Math.hypot(dx,dy)||1,L=Math.max(m[4]||80,d/2+3),e=Math.sqrt(Math.max(0,L*L-d*d/4)),pli=m[5]||co;
  /* côté du coude : à l'extérieur du corps */
  let nx=-dy/d,ny=dx/d;if(nx*pli<0){nx=-nx;ny=-ny;}
  const el=[(s[0]+h[0])/2+nx*e,(s[1]+h[1])/2+ny*e],q=[el[0]*1.18-(s[0]+h[0])*.09,el[1]*1.18-(s[1]+h[1])*.09];
  const pt=new Path2D();pt.moveTo(...s);pt.quadraticCurveTo(...q,...h);
  const col=(w1,w2,f,path=pt)=>{c.lineWidth=w1;c.strokeStyle=I;c.stroke(path);c.lineWidth=w2;c.strokeStyle=f;c.stroke(path);};
  if(p.court){col(35,28.6,p.peau);const u=.42,a1=[lerp(s[0],q[0],u),lerp(s[1],q[1],u)],b1=quad(s,q,h,u),z=new Path2D();z.moveTo(...s);z.quadraticCurveTo(...a1,...b1);col(39,32.4,p.haut,z);
    if(p.tatou){const b=quad(s,q,h,.72),a=quad(s,q,h,.66),z2=quad(s,q,h,.78),an=Math.atan2(z2[1]-a[1],z2[0]-a[0])*180/PI;G(()=>ops(co<0?D.araignee:D.lys),b[0],b[1],an+(co<0?90:-90)*1,.86);}}
  else col(37,30.6,p.haut);
  return{an:Math.atan2(h[1]-q[1],h[0]-q[0])*180/PI};}
/* une main : [x,y,type,rotation(null = suit le bras),longueur,pli] */
function main(p,co,m,an){const o=m[2]||'p';let r=m[3];
  if(o==='p')G(()=>ops(p.main),m[0],m[1],r??(co<0?an:an-180),co<0?1:-1,1);
  else if(o==='o')G(()=>ops(p.paume),m[0],m[1],r??an+90,co<0?1:-1,1);}
/* personnage. o : x,y (bas du buste vers 392), s, r, m(miroir), v(visage), tr(tête rot), tx,ty (tête déplacée), dx,dy (tournée), g/d mains, avant(fn) objet tenu, resp */
function perso(n,o){const p=D.p[n],t=o.t||0,s=o.s||1,v=o.v||V.sourire,re=1+.007*Math.sin(t*2.6+(o.gr||0)),cg=o.cl??(()=>{const u=((t+(o.gr||0)*1.31)%3.1);return u<.13?Math.abs(u/.065-1):1;})();
  c.save();c.translate(o.x||0,o.y||0);if(o.r)c.rotate(o.r*PI/180);c.scale((o.m?-1:1)*s*(o.sx||1),s*(o.sy||1));c.translate(-150,-392);c.translate(150,392);c.scale(1,re);c.translate(-150,-392);
  const tr=(o.tr||0)+br(t,.8,o.gr||0)*1.2,tete=f=>{c.save();c.translate(150+(o.tx||0),186+(o.ty||0));c.rotate(tr*PI/180);if(o.ts)c.scale(1/o.ts,o.ts);c.translate(-150,-186);f();c.restore();};
  const g=o.g||[62,372,'p'],d=o.d||[238,372,'p'];
  const cheveux=(o.ch||0); /* rebond de la chevelure arrière */
  tete(()=>{c.save();c.translate(150,120);c.rotate((cheveux-tr*.25)*PI/180);c.translate(-150,-120);c.translate((o.dx||0)*-.25,0);ops(p.arr);c.restore();});
  ops(p.cou);ops(p.buste);ops(p.acc);if(o.sur)o.sur();
  const dv=o.dev||'';let ag,ad;
  if(!dv.includes('d'))ad=bras(p,1,d);if(!dv.includes('g')&&!o.sansg)ag=bras(p,-1,g);
  if(o.sous)o.sous();
  tete(()=>{const px=(o.dx||0),py=(o.dy||0);ops(p.crane);
    if(p.poil.length){c.save();c.translate(px*.35,py*.3+((o.parle||0)*2.4));ops(p.poil);c.restore();}
    c.save();c.translate(px*.18,py*.2);ops(p.devant);c.restore();
    if(p.lun){c.save();c.translate(px,py);c.globalAlpha=1;for(const X of[136,170]){c.beginPath();c.arc(X,X<150?129:128,13.4,0,7);c.fillStyle='rgba(255,255,255,.6)';c.fill();c.lineWidth=3;c.strokeStyle=I;c.stroke();}trait('M149 128 L157 127',3);c.restore();}
    face(v,{dx:px,dy:py,lx:o.lx||0,ly:o.ly||0,barbe:p.barbe,cl:cg,parle:o.parle||0,ko:o.ko||0});if(o.surtete)o.surtete();});
  if(o.tenu)o.tenu();
  if(dv.includes('g')&&!o.sansg)ag=bras(p,-1,g);if(dv.includes('d'))ad=bras(p,1,d);if(o.tenu2)o.tenu2();
  if(!o.sansg)main(p,-1,g,ag.an);main(p,1,d,ad.an);if(o.fin)o.fin();c.restore();}
/* feuille de papier : centre x,y */
function feuille(x,y,r,s,txt,f=W,o={}){G(()=>{const pl=o.pli||0;trait(`M-44 -56 L44 -58 Q${46+pl} 0 46 56 L-46 58 Q${-44+pl} 0 -44 -56 Z`,3.4,I,f);
  if((o.sx||1)<0){}else if(o.cases){for(let i=0;i<9;i++){const z=hz(i*3.1+o.cases*17.3),q=[R,Y,C,VE,LI][Math.floor(z*5)];if(z>.18){c.fillStyle=q;c.fillRect(-36+(i%3)*25,-26+Math.floor(i/3)*25,21,20);}}c.lineWidth=2.6;c.strokeStyle=B;c.beginPath();c.moveTo(-38,-34);c.lineTo(39,-35);c.moveTo(-38,-44);c.lineTo(6,-45);c.stroke();}
  else{if(txt){c.fillStyle=I;c.font=`${txt.length>5?21:25}px "Young Serif"`;c.textAlign='center';c.fillText(txt,0,-16);}
  c.lineWidth=3;c.strokeStyle=B;c.beginPath();c.moveTo(-31,5);c.lineTo(31,4);c.moveTo(-31,21);c.lineTo(31,20);c.moveTo(-31,37);c.lineTo(6,36);c.stroke();}
  if(o.croix){c.lineWidth=9;c.strokeStyle=RO;const u=o.croix;c.beginPath();c.moveTo(-32,-38);c.lineTo(lerp(-32,32,cl(u*2)),lerp(-38,40,cl(u*2)));if(u>.5){c.moveTo(32,-38);c.lineTo(lerp(32,-32,cl(u*2-1)),lerp(-38,40,cl(u*2-1)));}c.stroke();}
  },x,y,r,s*(o.sx||1),s);}
/* traits de colère / surprise autour d'un point */
const eclats=(x,y,r1,r2,n,a0,a1,w=6,s=RO,ond=0)=>{c.lineWidth=w;c.strokeStyle=s;for(let i=0;i<n;i++){const a=lerp(a0,a1,n>1?i/(n-1):.5)*PI/180,X=Math.cos(a),Z=Math.sin(a);c.beginPath();if(ond){const p=[];for(let j=0;j<=6;j++){const q=lerp(r1,r2,j/6),b=Math.sin(j*1.9+ond+i)*5;p.push([x+X*q-Z*b,y+Z*q+X*b]);}c.stroke(lisse(p));}else{c.moveTo(x+X*r1,y+Z*r1);c.lineTo(x+X*r2,y+Z*r2);c.stroke();}}};
/* le nœud : serre 0..1, dénoue 0..1 (devient un fil qui ondule entre a et b) */
function noeud(x,y,r,o={}){const p=nd(x,y,r,o.n||23,o.s||0,o.ph||0),n=p.length,u=o.de||0,a=o.a||[x-r*1.7,y+4],b=o.b||[x+r*1.7,y+4];
  const q=p.map((z,i)=>{const f=i/(n-1),l=[lerp(a[0],b[0],f),lerp(a[1],b[1],f)+Math.sin(f*PI*2+(o.t||0)*3)*(o.on??9)],w=E.io(cl(u*1.6-(1-f)*.6));return[lerp(z[0],l[0],w),lerp(z[1],l[1],w)];});
  const tout=[...(o.sans?[]:[a]),...q,...(o.sans?[]:[b])];
  if(!o.vide&&u<.5&&o.fond!==0){c.globalAlpha=1-u*2;rond(x,y,r*.8,o.fond||BP,0);c.globalAlpha=1;}
  fil(tout,o.w||6,o.halo===undefined?W:o.halo);return tout;}
const texte=(s,x,y,t,f=I,a='center')=>{c.font=`${t}px "Young Serif"`;c.fillStyle=f;c.textAlign=a;c.fillText(s,x,y);};
/* caméra : [x,y,zoom,rot] : le point x,y du décor (1080x1920) au centre */
const cam=(q,f)=>{c.save();c.translate(540,960);c.rotate((q[3]||0)*PI/180);c.scale(q[2],q[2]);c.translate(-q[0],-q[1]);f();c.restore();};
const fond=f=>{c.setTransform(1,0,0,1,0,0);c.fillStyle=f;c.fillRect(0,0,1080,1920);};
const secoue=(t,a)=>[Math.sin(t*71)*a,Math.cos(t*83)*a];
let D;async function pret(){D=await(await fetch('pieces.json')).json();for(const[n,u]of[['Young Serif','young-serif.woff2'],['Atkinson','atkinson-700.woff2']]){const f=new FontFace(n,`url(polices/${u})`);await f.load();document.fonts.add(f);}c.lineCap=c.lineJoin='round';}
