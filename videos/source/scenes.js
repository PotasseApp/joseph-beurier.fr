let PA={};const parle=q=>PA[q]?.p[Math.floor(RT*60)]||0,ko=q=>PA[q]?.k[Math.floor(RT*60)]||0,dit=q=>({parle:parle(q),ko:ko(q)});
const saut=(t,a,d=.5)=>{const u=cl((t-a)/d);return u<=0||u>=1?0:Math.sin(u*PI);},arrive=(t,a,d=.45)=>E.back(cl((t-a)/d)),punch=(t,a,z=.12,d=.3)=>1+z*(1-E.out(cl((t-a)/d)));
const H=(x,y,s,X,Z)=>[(X-x)/s+150,(Z-y)/s+392];
const ligne=(d,w,s)=>trait(d,w,s);
/* ---------- décors ton sur ton ---------- */
function guirlande(y,f,t,n=9,ox=0){const p=[];for(let i=0;i<=n;i++)p.push([-60+i*1200/n+ox,y+Math.sin(i/n*PI*3)*0+(i%3?46:0)]);const q=lisse(p);c.lineWidth=5;c.strokeStyle=ton(f,.45);c.stroke(q);for(let i=0;i<n*2;i++){const u=(i+.5)/(n*2)*n,j=Math.floor(u),v=u-j,a=p[j],b=p[j+1];if(!b)continue;const X=lerp(a[0],b[0],v),Z=lerp(a[1],b[1],E.io(v))+4;G(()=>trait('M-24 0 L24 0 L0 50 Z',3.4,ton(f,.45),motif([R,Y,VE,LI,CR][i%5],'papier')),X,Z,Math.sin(t*1.7+i)*7);}}
function plante(x,y,s,f,t){G(()=>{for(let i=0;i<7;i++){const a=-90+(i-3)*24+Math.sin(t*1.2+i)*2;G(()=>{trait('M0 0 C-26 -60 -22 -130 0 -170 C22 -130 26 -60 0 0 Z',5,ton(f,.42),motif(mel(VE,f,.35),'toile'));trait('M0 -8 L0 -140',3,ton(f,.3));},0,-60,a+90);}trait('M-56 -78 L56 -78 L42 40 L-42 40 Z',6,ton(f,.42),motif(mel(R,f,.3),'toile'));trait('M-62 -96 L62 -96 L60 -70 L-60 -70 Z',6,ton(f,.42),motif(mel(R,f,.15),'toile'));},x,y,0,s);}
function fenetre(x,y,w,h,f,ciel,fn){const p=rr(x,y,w,h,10);c.fillStyle=motif(ciel,'mur',1.2);c.fill(p);dans(p,()=>fn&&fn());c.lineWidth=20;c.strokeStyle=ton(f,.4);c.stroke(p);c.lineWidth=13;c.strokeStyle=motif(clair(f,.55),'bois',1);c.stroke(p);for(const d of[`M${x+w/2} ${y} L${x+w/2} ${y+h}`,`M${x} ${y+h*.46} L${x+w} ${y+h*.46}`]){trait(d,16,ton(f,.4));trait(d,9,clair(f,.55));}trait(rr(x-26,y+h-4,w+52,30,6),6,ton(f,.4),motif(clair(f,.45),'bois',1));}
function etagere(x,y,w,f,n=1){trait(rr(x,y,w,20,4),6,ton(f,.42),motif(ton(f,.10),'bois',1));let X=x+24,i=n*13;while(X<x+w-60){const l=34+hz(i)*30,h=110+hz(i+1)*70,q=[mel(f,Y,.4),mel(f,LI,.5),mel(f,W,.45),mel(f,C,.5),mel(f,VE,.45)][Math.floor(hz(i+2)*5)];trait(rr(X,y-h,l,h,4),5,ton(f,.42),motif(q,'toile',.6));trait(`M${X+8} ${y-h+24} L${X+l-8} ${y-h+24}`,4,ton(f,.35));X+=l+(hz(i+3)>.8?50:2);i+=4;}}
function cadre(x,y,w,h,f,fn,r=0){G(()=>{const p=rr(-w/2,-h/2,w,h,6);ombreP(p,.12,8,10);trait(p,9,ton(f,.42),motif(clair(f,.6),'papier',.8));fn();},x,y,r);}
const plinthe=(y,f)=>{c.fillStyle=motif(ton(f,.075),'mur',1.6);c.fillRect(-400,y,1900,1400);ligne(`M-400 ${y} L1500 ${y}`,7,ton(f,.32));ligne(`M-400 ${y+26} L1500 ${y+26}`,4,ton(f,.22));};
const table=(y,f='#D9A46A',h=1200)=>{c.save();c.globalAlpha=.18;c.fillStyle='#2A2350';c.fillRect(-400,y-26,1900,40);c.restore();c.fillStyle=motif(f,'bois',1.5);c.fillRect(-400,y,1900,h);c.fillStyle=motif(ton(f,.18),'bois',1.5);c.fillRect(-400,y+64,1900,h);trait(`M-400 ${y} L1500 ${y}`,11);trait(`M-400 ${y+64} L1500 ${y+64}`,8);};
const rayons=(f,x,y,t,n=14,a=.32)=>{c.save();c.globalAlpha=a;c.fillStyle=clair(f,.8);for(let i=0;i<n;i++){const g=i/n*2*PI+t*.12;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(g)*2200,y+Math.sin(g)*2200);c.lineTo(x+Math.cos(g+PI/n*.98)*2200,y+Math.sin(g+PI/n*.98)*2200);c.fill();}c.restore();};
const NOMS=['v1','v2','v3','final','final 2','v2 bis'],FC=[W,C,Y,W,R,W];
function lampes(t,y,f){const p=[];for(let i=0;i<=8;i++)p.push([-80+i*155,y+(i%2?70:0)]);c.lineWidth=5;c.strokeStyle=ton(f,.5);c.stroke(lisse(p));p.forEach((q,i)=>{const a=.55+.45*Math.sin(t*2.4+i*1.9);const g=c.createRadialGradient(q[0],q[1]+26,4,q[0],q[1]+26,74);g.addColorStop(0,`rgba(255,248,214,${.75*a})`);g.addColorStop(1,'rgba(255,248,214,0)');c.fillStyle=g;c.fillRect(q[0]-80,q[1]-60,160,170);rond(q[0],q[1]+26,17,CR,4,ton(f,.5));});}

/* 1. Vous avez choisi ce métier pour les gens */
function s1(t){fond(C);const z=k(t,[[0,1.4],[1.6,1.04,'out'],[3.3,1.0]]),b=p=>Math.abs(Math.sin(t*5.2+p))*13;
 cam([540,k(t,[[0,790],[1.6,960,'out']]),lerp(z,1,.55),0],()=>{plinthe(1330,C);fenetre(610,300,330,420,C,'#F4FAFF',()=>{rond(850,400,46,Y,0);c.fillStyle=motif(VE,'mur',1);c.beginPath();c.ellipse(700,760,260,120,0,0,7);c.fill();});cadre(210,440,230,190,C,()=>coeur(0,8,2.3,R),-3);cadre(400,300,120,150,C,()=>{rond(0,-14,24,Y,4,ton(C,.42));trait('M-34 44 C-30 8 30 8 34 44',4,ton(C,.42),LI);},4);guirlande(120,C,t);plante(1010,1330,1.15,C,t);});
 cam([540,k(t,[[0,790],[1.6,960,'out']]),z,k(t,[[0,-2.5],[1.6,0,'out']])],()=>{
  perso('casq',{x:910,y:1600-b(1),s:3,gr:3,v:V.rire,tr:-6+Math.sin(t*4)*4,dx:-7,g:[70,360],d:[266,86+Math.sin(t*9)*14,'o']});
  perso('jeune',{x:165,y:1570-b(2),s:2.95,gr:2,v:V.grand,tr:6,dx:7,lx:.7,g:[34,96+Math.sin(t*8)*14,'o'],d:[230,360]});
  perso('elle',{x:540,y:1800-b(0)*(t<2.6?1:.2),s:4,v:visage(t,[[0,'rire'],[1.55,'grand'],[2.62,'surpris'],[2.95,'fige']],.12),tr:t<2.6?Math.sin(t*4.2)*5:k(t,[[2.6,0],[2.75,-7]]),dx:t<.75?-7:t<2.6?8:2,lx:t<.75?-.8:t<2.6?.8:.4,ly:t<2.6?0:.7,g:[40,366,'p'],d:[258,366,'p']});
  perso('boucles',{x:125,y:1980-b(1.6),s:3.35,gr:1,v:visage(t,[[0,'grand'],[1.1,'rire']]),tr:8+Math.sin(t*4+2)*4,dx:8,lx:.8,ly:-.4,g:[70,366],d:[190,316,'p']});
  perso('mamie',{x:925,y:2020-b(.6),s:3.35,gr:5,v:visage(t,[[0,'tendre'],[1.4,'rire']]),tr:-9+Math.sin(t*4+1)*3,dx:-8,g:[112,318,'p'],d:[188,322,'p']});
  if(t>2.42){const u=arrive(t,2.42,.35);coureur('liste',lerp(520,455,u),lerp(2250,1640,u)-saut(t,2.8,.35)*70,2.3,t,{r:-7,lx:3,f:3,nar:1,ph:1});}
  if(t>2.52){const u=arrive(t,2.52,.35);coureur('mail',lerp(560,620,u),lerp(2300,1560,u)-saut(t,2.9,.35)*70,2.1,t,{r:5,lx:-3,f:3});}
 });}
/* 2. Courir après des listes, des mails, des tableaux */
function s2(t){const a=3.2,u=t-a,f=LI;fond(f);const v=k(t,[[a,1],[7.4,1],[7.9,.55],[9.6,.55],[10.1,1]]);
 /* distance parcourue (intégrée une fois pour toutes) */
 const dist=t<7.4?u*1150:4830+(t<7.9?(t-7.4)*900:450+(t<9.6?(t-7.9)*640:1088+(t-9.6)*900));
 c.fillStyle=motif(ton(f,.10),'mur',1.6);c.fillRect(0,1500,1080,420);ligne('M-10 1500 L1090 1500',8,ton(f,.36));
 for(let i=0;i<8;i++){const X=((i*170-dist*.9)%1360+1360)%1360-140;ligne(`M${X} 1506 L${X-150} 1930`,5,ton(f,.18));}
 for(let i=0;i<4;i++){const X=((i*760-dist*.62)%3040+3040)%3040-700,q=i%4;if(q===0||q===2){const p=rr(X,860,300,640,10);trait(p,8,ton(f,.36),motif(mel(f,q?R:C,.45),'bois',1.4));trait(rr(X+44,910,212,200,8),6,ton(f,.3),motif(clair(f,.5),'papier',1));rond(X+258,1210,13,Y,5,ton(f,.4));}else if(q===1)cadre(X+160,1010,260,300,f,()=>{for(let j=0;j<4;j++)G(()=>OB.postit(),-60+(j%2)*120,-70+Math.floor(j/2)*130,j*5-8,.9);},0);else plante(X+120,1500,1.5,f,t);}
 c.save();c.globalAlpha=.55;for(let i=0;i<8;i++){const w=200+hz(i)*380,X=((hz(i+9)*1700-dist*(1.6+hz(i+3)*.8))%2000+2000)%2000-500;trait(rr(X,220+i*150+hz(i+5)*70,w,13,6),0,I,W);}c.restore();
 const z=punch(t,a,.16,.35);cam([540,960+Math.sin(u*21)*4*v,z*k(t,[[a,1],[7.3,1.05],[7.8,1.12],[9.5,1.15],[10.1,1.05]]),k(t,[[a,-2],[7.4,-2],[7.8,0]])],()=>{
  const cad=9.2,ph=u*2.45*(1);
  /* les outils s'échappent en sautant, chacun quand on le nomme */
  const L=[['carnet',820,1250,1.75,99,0],['tel',980,1160,1.6,99,2.4],['liste',640,1190,2.05,5.68,1],['mail',760,960,2.05,6.38,2],['tableau',930,820,2.1,7.02,3]];
  const file=k(t,[[a,-260],[3.75,0,'out'],[7.4,40],[8.6,330],[10,900,'in']]);
  for(const[n,x,y,s,q,p]of L){const e=q<90?saut(t,q,.55):0;coureur(n,x+file+Math.sin(t*2.6+p)*24,y-Math.abs(Math.sin(t*5.4+p))*46-e*150,s*(1+e*.28),t,{r:9+Math.sin(t*5.4+p)*7,f:4.6,ph:p,nar:e>.05||Math.sin(t*3+p)>.2,n:2+p,lx:-4});}
  const re=k(t,[[7.45,0],[7.75,1,'out'],[9.45,1],[9.75,0]]),pas=Math.abs(Math.sin(ph*2*PI+.9)),X=k(t,[[a,-420],[3.8,290,'out'],[5.7,330],[7.3,300],[9.5,360],[10.1,560,'in']]),Yb=1490-612*2.32+392*2.32-pas*46;
  if(t<10.2){c.save();c.globalAlpha=.16;c.fillStyle='#2A2350';c.beginPath();c.ellipse(X,1512,170-pas*30,24,0,0,7);c.fill();c.restore();
  perso('elle',{x:X,y:Yb,s:2.32,mou:.25,r:k(t,[[a,15],[7.4,15],[7.8,3],[9.5,3],[9.8,14]]),jambes:{ph},v:visage(t,[[0,'effort'],[4.4,'joie'],[4.95,'effort'],[6.3,'crie'],[6.8,'effort'],[7.7,'surpris'],[8.6,'inquiet'],[9.6,'effort']],.14),...dit('elle'),tr:lerp(-6,8,re)+Math.sin(ph*4*PI)*3,dx:lerp(9,-6,re),dy:re*6,lx:lerp(1,-.4,re),ly:lerp(-.2,1,re),
   g:[lerp(150+Math.sin(ph*2*PI)*92,34,re),lerp(268-Math.cos(ph*2*PI)*30,158+Math.sin(t*11)*16,re),re>.5?'o':'p',re>.5?-10+Math.sin(t*11)*12:null,72],d:[lerp(298+Math.sin(ph*2*PI+2)*26,250,re),lerp(176+Math.cos(ph*2*PI)*22,300,re),re>.5?'p':'o',re>.5?null:40,74]});}
  for(let i=0;i<5;i++){const q=(u*2.6+i*.2)%1;dec(()=>rond(X-90-q*300,1490-q*70-hz(i)*30,(12+hz(i+2)*20)*(.5+q),clair(f,.7),0),(1-q)*.8*v);}
  /* ceux qu'elle ne voit plus */
  for(const[n,d,v1,v2]of[['casq',4.0,'grand','inquiet'],['boucles',5.35,'grand','surpris']]){const x=k(t,[[d,1500],[d+.55,840],[d+1.15,300],[d+1.6,-420]]);if(t>d&&t<d+1.6){const q=t>d+.75;perso(n,{x,y:2170,s:3.1,mou:.3,gr:d,v:visage(t,[[0,v1],[d+.8,v2]],.14),tr:q?8:-6,dy:-5,ly:-.9,dx:q?8:-7,lx:q?.9:-.9,g:q?[70,350]:[24,110+Math.sin(t*16)*14,'o'],d:[236,350,'p']});}}
  if(t>7.1){const mx=k(t,[[7.1,1560],[7.55,745,'out'],[9.4,725],[10.1,-300,'in']]);perso('mamie',{x:mx,y:2080,s:3.7,gr:4,mou:.3,v:visage(t,[[0,'espoir'],[8.95,'neutre'],[9.45,'triste']],.25),...dit('mamie'),tr:k(t,[[7.5,-8],[8.8,-6],[9.3,5]]),dx:t<9.4?-7:3,lx:t<9.4?-.7:0,ly:t<9.4?-.9:.6,dy:t<9.3?-6:4,g:t<8.95?[34,128+Math.sin(t*10)*12,'o',-12]:[76,350,'p'],d:[214,352,'p']});}
 });}
/* 3. Un carnet par ici, un fichier par là... c'est laquelle, la bonne version ? */
function s3(t){const a=10.1,rage=k(t,[[19.55,0],[19.68,1,'out'],[20.5,1],[21.1,0]]),f=rage>.5?RO:R;fond(R);const sh=rage?secoue(t,rage*11):[0,0];
 const z=k(t,[[a,1.12],[a+.3,1,'out'],[14.1,1],[18.2,1.02],[19.45,1.3],[19.6,1.68,'out'],[20.35,1.6],[20.9,1.0,'io']]),cy=k(t,[[a,960],[18.2,950],[19.4,850],[19.6,790],[20.35,800],[20.9,960]]);
 cam([540,960,lerp(1,z,.4),0],()=>{plinthe(1250,R);etagere(-60,520,470,R,1);etagere(690,430,470,R,2);fenetre(440,240,220,300,R,'#FFE3D6');cadre(880,760,250,220,R,()=>{for(let i=0;i<12;i++)trait(rr(-100+(i%4)*52,-70+Math.floor(i/3.99)*48,40,34,4),3,ton(R,.3),i%3?null:Y);},3);});
 if(rage){c.globalAlpha=rage;c.fillStyle=motif(RO,'mur',1.6);c.fillRect(-MG,-MG,1080+2*MG,1920+2*MG);rayons(RO,540,760,t*3,16,.16*rage);c.globalAlpha=1;}
 cam([540+sh[0],cy+sh[1],z,k(t,[[a,2],[a+.3,0,'out'],[18.2,0],[19.6,-4],[20.8,0]])],()=>{
  const hit=(d)=>saut(t,d,.22),coup=hit(10.62)+hit(11.85)+hit(13.05),pile=t<14.12;
  const v=visage(t,[[0,'sourire'],[10.6,'surpris'],[11.2,'neutre'],[11.83,'surpris'],[12.4,'inquiet'],[13.0,'fige'],[14.1,'crie'],[14.6,'effort'],[16.1,'espoir'],[16.62,'agace'],[17.15,'espoir'],[17.72,'agace'],[18.3,'fige'],[19.6,'crie'],[20.55,'triste'],[20.95,'las']],.1);
  if(rage>.05)eclats(540,740,390,560,11,190,350,16,W);
  const ch=t>14.75&&t<15.95?Math.sin(t*14):0;
  /* mains */
  let g,d;if(pile){const yy=316+coup*18+Math.sin(t*6)*3;g=[84,yy,'p',-8];d=[218,yy,'p',8];}
  else{g=t<14.5?[44,120,'o',-22]:t<16.9?[88,344,'p',10]:t<17.7?[60,196,'p',-60]:t<17.95?[-20,80,'o',-40]:t<18.25?[84,330,'p',0]:t<19.55?[82,266,'p',0]:t<20.5?[22,58,'o',-22]:[88,346,'p',20];
   d=t<14.5?[258,116,'o',22]:t<15.98?[214,344,'p',-10]:t<16.62?[240,192,'p',60]:t<16.9?[330,70,'o',40]:t<18.25?[222,340,'p',0]:t<19.55?[218,266,'p',0]:t<20.5?[280,54,'o',22]:[212,346,'p',-20];
   if(ch){g[0]+=Math.sin(t*16)*28;g[1]-=Math.max(0,Math.cos(t*16))*56;d[0]+=Math.cos(t*16)*28;d[1]-=Math.max(0,-Math.cos(t*16))*56;}}
  const X0=540+k(t,[[15.95,0],[16.12,-115,'out'],[16.62,-115],[17.1,115,'out'],[17.7,115],[18.1,0]]),ta=k(t,[[20.5,0],[21,1]]);
  /* feuilles derrière elle */
  const vole=(DV)=>{const u=t-19.6;if(u<0)return;for(let i=0;i<30;i++){if((i%2===0)===!!DV)continue;const an=(200+hz(i)*140)*PI/180,sp=1450+hz(i+3)*1200;let X=540+Math.cos(an)*sp*u*(1-u*.28)*.8+Math.sin(u*5+i)*50;const Z=1650+Math.sin(an)*sp*u+1450*u*u*(.55+hz(i+8)*.3);if(DV)X=540+(i%4<2?1:-1)*Math.max(355,Math.abs(X-540));if(Z<2350){if(i%5===3)objet(['mail','carnet','postit','tel','liste'][i%5===3?Math.floor(hz(i+30)*5):0],X,Z,(hz(i+1)-.5)*700*u+i*40,2.1);else feuille(X,Z,(hz(i+1)-.5)*700*u+i*40,2.4+hz(i+2)*1.2,NOMS[i%6],FC[i%6],{sx:.35+.65*Math.abs(Math.cos(u*4.5+i)),ombre:0});}}};
  vole(0);
  const xy=[X0,1830+ta*40],S=4.3;
  perso('elle',{x:xy[0],y:xy[1],s:S,mou:.35,sy:1-ta*.02,v,parle:rage>.3?Math.max(parle('elle'),.75+Math.sin(t*50)*.15):parle('elle'),ko:ko('elle'),tr:ch*8+(pile?Math.sin(t*3)*2+coup*5:0)+(rage?Math.sin(t*52)*2.2*rage:0)+(t>16&&t<16.62?8:t>17.05&&t<17.72?-8:t>20.6?-7:0),
   dx:ch*9+(t<10.55?0:t<10.95?-9:t<11.7?-2:t<12.3?9:t<12.9?0:t>16&&t<16.62?8:t>17.05&&t<17.72?-8:0),dy:pile?(t>12.9?-3:3):t>16&&t<18.2?0:t>20.6?7:t>19.55?-4:4,lx:ch+(t<10.55?0:t<10.95?-1:t<11.7?0:t<12.3?1:t>16&&t<16.62?1:t>17.05&&t<17.72?-1:0),ly:pile?(t>13&&t<13.9?-.9:.7):t>16&&t<18.2?.1:t>19.5&&t<20.5?0:.9,
   ty:rage>.4?-9:t>20.7?8:coup*5,ts:rage>.4?1.05:1,g,d,
   tenu:()=>{ /* la pile dans ses bras */
     if(pile){const T=[['carnet',10.3,10.62,-700,-14],['tableau',11.45,11.85,900,9]];const y0=296+coup*16;
      const u2=cl((t-11.45)/.4),u1=cl((t-10.3)/.32);if(u1>0)objet('carnet',lerp(-160,128,E.out(u1)),lerp(120,y0-2,E.out(u1))-Math.sin(u1*PI)*60,lerp(-260,-12,E.out(u1)),1.12);
      if(u2>0)objet('tableau',lerp(470,176,E.out(u2)),lerp(80,y0+6,E.out(u2))-Math.sin(u2*PI)*70,lerp(240,8,E.out(u2)),1.05,{n:4});
      const u3=cl((t-12.72)/.35);if(u3>0)objet('tel',lerp(150,146,E.out(u3)),lerp(-180,y0-34,E.out(u3)),lerp(200,-4,E.out(u3))+(t>13.05?Math.sin(t*60)*2.2:0),.92,{n:t<13.1?0:t<13.35?1:t<13.6?2:3});}
     if(t>18.2&&t<19.56)feuille(150,k(t,[[18.2,390],[18.5,276,'back'],[19.4,264],[19.56,420,'in']]),Math.sin(t*55)*k(t,[[18.5,0],[19.4,2.6]]),1.5,'final 2',R);},
   tenu2:()=>{const q=RS.get(SCN+'elle');if(t>16.02&&t<=16.64)feuille(q.x[2]+14,q.x[3]-50,9,1.15,'v2',C,{croix:cl((t-16.4)/.16)});if(t>17.08&&t<=17.73)feuille(q.x[0]-14,q.x[1]-50,-9,1.15,'final',Y,{croix:cl((t-17.5)/.16)});},
   fin:()=>{if(t>20.95){for(let i=0;i<3;i++)dec(()=>rond(172+(t-20.95)*46+i*13,180-(t-20.95)*10-i*3,8+i*3+(t-20.95)*7,W,0),cl((t-20.95)*3)*cl((21.65-t)*3)*.9);}}});
  /* trois groupes de messages */
  if(pile&&t>13.0)[[205,560,13.07,W],[880,470,13.3,Y],[840,790,13.55,VE]].forEach(([x,y,d,q],i)=>{const u=E.back(cl((t-d)/.25));if(u>0)objet('bulle',x+Math.sin(t*30)*3,y+Math.sin(t*4+i)*8,i*6-6,Math.max(.01,u)*2,{f:q});});
  if(t>16.64&&t<17.5){const u=t-16.64;feuille(X0+(254-150)*S+u*1300+60,1830+(142-392)*S-u*900+u*u*1500,9+u*600,4.94,'v2',C,{croix:1});}
  if(t>17.73&&t<18.6){const u=t-17.73;feuille(655+(46-150)*S-u*1300-60,1830+(146-392)*S-u*900+u*u*1500,-9-u*600,4.94,'final',Y,{croix:1});}
  /* le tas */
  const tas=k(t,[[14.1,0],[14.35,1,'out'],[19.6,1],[19.64,0]]);
  if(tas>0)for(let i=0;i<14;i++){const X=40+i*78+hz(i)*40,q=ch?Math.sin(t*16+i*2)*24:0,Z=lerp(2350,1800-(i%3)*66+hz(i+7)*50,tas)-saut(t,14.3+i*.01,.25)*40;if(i%6===2)objet(i%4?'mail':'carnet',X+q,Z-20,(hz(i+4)-.5)*50+q*.4,2.5);else if(i%6===5)objet('postit',X+q,Z-10,(hz(i+4)-.5)*50,2.5);else feuille(X+q,Z-Math.max(0,q),(hz(i+4)-.5)*56+q*.5,3.1,NOMS[i%6],FC[(i*5)%6]);}
  if(t>14.1&&t<15.9)for(let i=0;i<9;i++){const q=(t-14.1)*1.25-i*.09;if(q>0&&q<1)feuille(540+(i%2?1:-1)*(210+hz(i)*420*q),1500-Math.sin(q*PI)*(700+hz(i+2)*500)+q*250,q*420*(i%2?-1:1),2.6,NOMS[i%6],FC[i%6],{sx:.4+.6*Math.abs(Math.cos(q*6+i))});}
  vole(1);
 });}
/* 4. Quelqu'un vous attend */
function s4(t){const a=21.7,f='#C5CEEA';fond(f);
 cam([k(t,[[a,560],[27,490]]),k(t,[[a,980],[27,925]]),k(t,[[a,1.04],[27,1.24,'lin']]),0],()=>{
  c.save();c.globalAlpha=.35;for(let i=0;i<16;i++){c.fillStyle=clair(f,.4);c.fillRect(-300+i*110,-200,44,1700);}c.restore();
  c.fillStyle=motif(ton(f,.12),'bois',1.5);c.fillRect(-400,1450,1900,900);ligne('M-400 1450 L1500 1450',7,ton(f,.34));
  fenetre(640,200,320,430,f,'#DDE6FA',()=>{c.lineWidth=4;c.strokeStyle='rgba(255,255,255,.95)';for(let i=0;i<18;i++){const q=(t*1.1+hz(i))%1,X=650+hz(i+4)*310;c.beginPath();c.moveTo(X,200+q*430);c.lineTo(X-7,232+q*430);c.stroke();}});
  const s=Math.floor(t),tic=k(t-s,[[0,0],[.07,1.25],[.14,.9],[.2,1]]),ai=(g,l,w,q=I)=>{c.lineWidth=w;c.strokeStyle=q;c.beginPath();c.moveTo(270-Math.cos(g)*12,330-Math.sin(g)*12);c.lineTo(270+Math.cos(g)*l,330+Math.sin(g)*l);c.stroke();};
  const pd=new Path2D();pd.arc(270,330,130,0,7);ombreP(pd,.14,10,14);trait(pd,12,I,motif(CR,'papier',.8));c.lineWidth=6;c.strokeStyle=ton(CR,.3);c.beginPath();c.arc(270,330,116,0,7);c.stroke();for(let i=0;i<12;i++){const g=i*PI/6;c.lineWidth=i%3?5:9;c.strokeStyle=I;c.beginPath();c.moveTo(270+Math.cos(g)*92,330+Math.sin(g)*92);c.lineTo(270+Math.cos(g)*106,330+Math.sin(g)*106);c.stroke();}
  ai(-PI/2+(t-a)*.5,56,13);ai(-PI/2+(t-a)*2.9,82,9);ai(-PI/2+(s+tic)*PI/6,90,5,RO);rond(270,330,11,I,0);
  G(()=>{trait('M-108 -400 C-108 -454 108 -456 108 -400 L116 20 L-116 20 Z',11,I,motif('#8F9FD6','bois',1.2));for(const X of[-58,0,58])trait(`M${X} -330 L${X} 0`,13,ton('#8F9FD6',.3));},900,1430);
  const v=visage(t,[[0,'sourire'],[23.45,'espoir'],[25.7,'neutre'],[26.0,'triste']],.35);
  perso('mamie',{x:345,y:1700,s:3.8,gr:.4,v,parle:parle('mamie')*.8,ko:ko('mamie'),dx:t<23.4?4:t<25.6?11:1,lx:t<23.4?.2:t<25.6?1:0,ly:t<23.4?.2:t<25.6?-.1:1,dy:t<25.7?0:7,tr:t<23.4?-3:t<25.6?6:-8,ty:t<23.4?0:t<25.6?-6:7,sy:k(t,[[23.4,1],[23.65,1.015],[25.6,1.015],[26.3,.985]]),g:[112,352,'p',10],d:t<23.5?[188,352,'p',-10]:t<25.6?[250,322,'p',-10]:[186,352,'p',-10]});
  table(1560);
  const tasse=(x,q,vap)=>G(()=>{c.save();c.globalAlpha=.2;c.fillStyle='#2A2350';c.beginPath();c.ellipse(10,8,66,11,0,0,7);c.fill();c.restore();trait('M50 -62 C92 -70 90 -14 45 -20',10);const p=new Path2D('M-52 -78 L52 -78 L44 -10 C42 2 34 4 24 4 L-24 4 C-36 4 -42 0 -44 -12 Z');trait(p,9,I,motif(q,'papier',.8));dans(p,()=>{c.fillStyle='rgba(42,35,80,.13)';c.fillRect(-60,-80,36,90);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(26,-66,7,46);});if(vap>0)for(const X of[-20,16]){const w=[];for(let i=0;i<6;i++)w.push([X+Math.sin(i*1.4+t*3+X)*11,-98-i*20]);dec(()=>{c.lineWidth=8;c.strokeStyle=W;c.stroke(lisse(w));},vap);}},x,1590,0,1.25);
  tasse(545,Y,k(t,[[a,1],[26,0]]));tasse(850,R,k(t,[[a,1],[25,0]]));
 });
 const q=cl((t-a)/.42);if(q<1)feuille(540+q*300,lerp(960,3300,E.in(q)),-6+q*24,30,'',W);}
/* 5. On bricole, on rattrape, on s'énerve, chacun tire de son côté */
function s5(t){
 if(t<27.92){const a=26.95;fond(Y);rayons(Y,540,900,t);cam([540,960,punch(t,a,.3,.28)*k(t,[[a,1],[27.9,1.07]]),-4],()=>perso('turban',{x:540,y:1840,s:4.4,v:V.effort,tr:Math.sin(t*16)*5,dy:4,ly:1,lx:Math.sin(t*16)*.6,g:[70+Math.sin(t*16)*4,312,'p',-10],d:[232,t<27.1?300:t<27.28?226:t<27.48?320:t<27.64?226:322,'p',10],
   tenu:()=>{objet('tableau',112,304,-10,1.35,{n:3});objet('carnet',196,300,9,1.25);for(const[X,Z,r,d]of[[154,272,-24,27.36],[158,330,16,27.72]])if(t>d)G(()=>{const p=rr(-52,-12,104*cl((t-d)/.08),24,2);ombreP(p,.14,2,4);trait(p,2.6,ton(CR,.4),motif('#F3DFA6','papier'));},X,Z,r);}}));return;}
 if(t<28.56){const a=27.92,u=t-a;fond(VE);rayons(VE,540,900,t);cam([540,960,punch(t,a,.3,.25)*k(t,[[a,1],[28.56,1.06]]),4],()=>{perso('cuis',{x:540+Math.sin(u*10)*60,y:1850,s:4.2,r:Math.sin(u*10)*6,mou:.4,v:visage(t,[[0,'surpris'],[28.25,'fige']]),tr:Math.sin(u*10+1)*9,ly:-1,lx:Math.sin(u*10),dy:-6,g:[34+Math.sin(u*14)*18,118,'o',-20],d:[268+Math.sin(u*14)*18,108,'o',20]});
   ['mail','tel','feuille','carnet','postit','liste','feuille','tableau','mail'].forEach((n,i)=>{const X=100+i*110+Math.sin(u*8+i)*46,q=(u*1.3+hz(i)*.85)%1.15,Z=-180+q*1500+(q>.55?0:0),r=Math.sin(u*7+i)*45;n==='feuille'?feuille(X,Z,r,2.9,NOMS[i%6],FC[i%6]):objet(n,X,Z,r,2.3,{n:2});});});return;}
 if(t<29.28){const a=28.56,s=secoue(t,8);fond(R);rayons(R,540,900,t*4,16,.4);cam([540+s[0],900+s[1],punch(t,a,.35,.22)*k(t,[[a,1.05],[29.28,1.2]]),-3],()=>{eclats(540,640,330,520,5,215,325,15,RO,t*26);perso('boucles',{x:540,y:1830,s:4.5,v:V.crie,parle:.6+.4*parle('boucles'),tr:Math.sin(t*46)*3,ts:1.04,g:[96,150,'p',-70],d:[206,146,'p',70]});});return;}
 const a=29.28,sr=k(t,[[a,0],[34.6,.45],[35.6,.6],[35.85,1,'out'],[37,1]]),nuit=k(t,[[34.7,0],[35.75,1]]),pc=parle('cost'),pr=parle('raides'),u=t-a,ti=Math.sin(u*5.2)*.7+Math.sin(u*2.3)*.45+(pr-pc)*.45,cx=540+ti*64*(1-nuit*.75),Y0=1490,sh=secoue(t,k(t,[[34.6,0],[35.6,6],[35.85,20],[37,3]]));
 fond(LI);const cm=[lerp(540,cx,nuit)+sh[0],k(t,[[a,960],[34.6,985],[35.8,Y0]])+sh[1],punch(t,a,.2)*k(t,[[a,1],[34.6,1.07],[35.8,2.2,'io'],[37,2.6]]),ti*1.6];
 cam(cm,()=>{plinthe(1230,LI);etagere(-60,480,400,LI,3);cadre(850,400,300,230,LI,()=>{for(let i=0;i<5;i++)G(()=>OB.postit(),-95+(i%3)*92,-48+Math.floor(i/3)*96,i*7-12,.85);},2);
  if(nuit<1)perso('elle',{x:540,y:1400,s:3.1,mou:.3,v:V[t<30.9?'inquiet':t<33.6?'fige':'crie'],dx:t<30.9?-ti*7:t<32.4?-8:t<34.5?8:ti*6,lx:t<30.9?0:t<32.4?-1:t<34.5?1:0,ly:.6,tr:ti*7,g:[26,176+ti*16,'o',-14],d:[274,176-ti*16,'o',14]});
  if(nuit>0){c.globalAlpha=nuit;c.fillStyle=NU;c.fillRect(-1800,-1800,5000,6000);c.globalAlpha=1;}
  const r=lerp(176,66,sr),vc=t<32.4?['crie','effort']:t<34.4?['agace','crie']:['effort','effort'];
  const p=(n,m,v)=>{const x=m?925:155,s=3.7,X=cx+(m?1:-1)*(r*.86+22);const h=H(0,0,s,(m?x-X:X-x),Y0-2040);return perso(n,{x:x+(m?-1:1)*0,y:2040,s,m,mou:.3,gr:m,r:(m?1:-1)*(5+(m?-1:1)*ti*6),v:V[v],...dit(n),dx:8,lx:1,ly:.1,tr:2+Math.sin(u*13+m)*3,g:[h[0]-26,h[1]+6,'p',0,70],d:[h[0]+2,h[1]-10,'p',180],brasd:0,dev:'gd'});};
  /* ce qui est pris dans le nœud */
  const pris=(1-nuit);if(pris>0)dec(()=>{objet('mail',cx-r*.55,Y0-r*.95,-24+ti*6,1.05);objet('carnet',cx+r*.62,Y0-r*.8,22+ti*6,.95);feuille(cx+r*.1,Y0+r*1.0,8+ti*8,1.15,'v3',Y);objet('tel',cx-r*.75,Y0+r*.75,-30,.8,{n:2});},pris);
  p('cost',0,vc[0]);
  p('raides',1,vc[1]);
  G(()=>noeud(0,0,r,{w:lerp(14,9.5,sr),n:27,fond:nuit>.5?'#26408F':undefined,ph:sr*.5}),cx,Y0,ti*8);
  if(sr>.5)eclats(cx,Y0,r+40+Math.sin(t*40)*6,r+40+lerp(10,80,sr),12,14,344,9,Y);
 });}
/* 6. Le soir, il rentre avec vous */
function s6(t){const a=37.0;fond(NU);cam([560,k(t,[[a,960],[42.6,1010]]),k(t,[[a,1.08],[42.6,1.27,'lin']]),0],()=>{
  for(let i=0;i<30;i++)dec(()=>rond(hz(i)*1180-50,hz(i+40)*560+60,2.5+hz(i+8)*4.5,CR,0),.35+.65*Math.abs(Math.sin(t*1.3+i*2)));
  const g=c.createRadialGradient(850,330,60,850,330,330);g.addColorStop(0,'rgba(255,224,130,.28)');g.addColorStop(1,'rgba(255,224,130,0)');c.fillStyle=g;c.fillRect(500,0,700,700);{const p=new Path2D();p.rect(500,0,800,800);p.moveTo(902,292);p.arc(804,292,98,0,2*PI,true);p.closePath();c.save();c.clip(p,'evenodd');rond(850,330,108,motif(Y,'papier',1),0);c.restore();}
  trait('M-60 1000 C-60 700 200 640 540 640 C880 640 1140 700 1140 1000 L1140 2200 L-60 2200 Z',12,I,motif('#2B3F86','bois',1.6));
  const ore=(d)=>{const p=new Path2D(d);ombreP(p,.35,0,16);trait(p,11,I,motif('#DDE4F7','toile',.8));};ore('M30 1010 C10 850 80 790 280 800 C500 790 560 830 556 1000 C560 1190 500 1230 290 1226 C90 1232 40 1180 30 1010 Z');ore('M590 1010 C574 850 640 800 820 804 C1010 796 1060 850 1054 1010 C1060 1180 1000 1226 820 1222 C640 1226 596 1180 590 1010 Z');
  const v=visage(t,[[0,'las'],[37.4,'dort'],[39.15,'surpris'],[39.8,'fige'],[41.6,'las'],[42.0,'triste']],.18);
  perso('elle',{x:350,y:1920,s:3.7,ombre:0,parle:parle('elle')*.75,ko:ko('elle'),v,dx:t<39.0?0:t<41.5?10:0,lx:t<39.0?0:t<41.5?1:0,ly:t<41.6?0:-.9,tr:t<39.0?0:t<41.5?7:-3,cl:t<37.4||t>39?undefined:1,g:[84,262,'p',-6],d:[218,262,'p',6]});
  /* le nœud sort d'elle : il glisse de sous la couverture, contre son cœur, grossit et se pose sur l'oreiller d'à côté */
  if(t>37.95){const u=cl((t-38.0)/.42),w=cl((t-38.4)/.62),e=E.io(w),x=lerp(452,800,e),y=lerp(1392-E.back(u)*150,1012,e)-Math.sin(w*PI)*36-saut(t,39.02,.24)*16,q=lerp(.30+.12*E.out(u),1,E.out(w)),re=q*(1+.03*Math.sin(t*2.4))*(1-saut(t,39.0,.22)*.05),r=168*re;
   const d=[x-r*.62,y+r*.55],m=w<1?.35+.65*(1-w):1;fil([[d[0]+r*.2,d[1]-r*.2],d,[lerp(452,600,e),lerp(1290,1262,e)-Math.sin(w*PI)*30*(1-w)],[lerp(446,520,e),lerp(1320,1272,e)],[430,1275],[428,1360]],12);
   G(()=>noeud(0,0,168*re,{n:27,w:13,fond:'#26408F'}),x,y,lerp(-250,0,E.out(cl((t-38.4)/.75))));}
  const co=new Path2D('M-60 1330 C200 1290 420 1340 620 1312 C800 1290 980 1330 1140 1300 L1140 2300 L-60 2300 Z');c.save();c.translate(0,-14);c.globalAlpha=.25;c.fillStyle='#0B1440';c.fill(co);c.restore();trait(co,12,I,motif(LI,'plaid',1.5));trait('M-60 1420 C200 1380 420 1430 620 1402 C800 1380 980 1420 1140 1390',8,ton(LI,.45));trait('M260 1500 C300 1640 250 1760 280 1900 M760 1480 C730 1600 780 1720 750 1900',7,ton(LI,.25));
  for(const g of[0,1])G(()=>ops(D.p.elle.main,'peau'),g?596:104,1335,g?-70:70,g?-3.8:3.8,3.8);
 });
 if(t>42.05){const u=E.in(cl((t-42.05)/.45));rond(842,960,u*1600,motif(VE,'mur',1.6),0);fil([[842,960],[900,760],[820,520],[900,-50]],16);}}
/* 7. Joseph */
function decorJo(t){fenetre(90,250,330,430,VE,'#FFF1CC',()=>{const y=k(t,[[42.5,720],[46,420]]);const g=c.createRadialGradient(255,y,20,255,y,230);g.addColorStop(0,'rgba(255,201,60,.9)');g.addColorStop(1,'rgba(255,201,60,0)');c.fillStyle=g;c.fillRect(80,200,380,520);rond(255,y,52,Y,0);c.fillStyle=motif(mel(VE,B,.25),'mur',1);c.beginPath();c.ellipse(160,730,220,130,0,0,7);c.fill();c.fillStyle=motif(mel(VE,Y,.25),'mur',1);c.beginPath();c.ellipse(400,740,200,110,0,0,7);c.fill();});etagere(700,560,460,VE,5);plante(960,540,.62,VE,t);cadre(610,360,150,190,VE,()=>G(()=>fil([[-40,20],[-10,30],[14,0],[0,-24],[-14,0],[10,30],[40,20]],6,0),0,0),-4);}
function s7(t){const a=42.5;fond(VE);
 if(t<48.75){const z=punch(t,a,.12,.4)*k(t,[[a,1],[45.8,1.05],[46.1,1],[48.7,1.09]]);cam([540,960,lerp(1,z,.4),0],()=>{plinthe(1290,VE);decorJo(t);});
  cam([540,k(t,[[a,960],[45.8,960],[46.2,995]]),z,0],()=>{const non=t>47.7&&t<48.6?Math.sin((t-47.7)*15)*(1-cl((t-48.35)/.25)):0,kn=t>45.75,ec=k(t,[[47.45,0],[47.65,1,'out'],[48.0,1],[48.3,0]]);
   const v=visage(t,[[0,'grand'],[43.9,'sourire'],[45.85,'surpris'],[46.3,'malin'],[47.45,'neutre'],[47.75,'tendre'],[48.5,'malin']],.18);
   let g=t<44.35?[62,372,'p',null]:t<45.7?[56,196,'o',-10]:[104-ec*14,326,'p',-14],d=t<44.0?[238+Math.sin(t*12)*12,130,'o',8+Math.sin(t*12)*14]:t<44.95?[238,368,'p',null]:t<45.7?[240,196,'o',10]:[196+ec*14,326,'p',14];
   const y0=k(t,[[45.72,-260],[45.95,322,'in']])-saut(t,45.95,.28)*26;
   perso('jo',{x:540,y:lerp(2900,1840,arrive(t,a,.5)),s:4.3,mou:.4,v,...dit('jo'),tr:Math.sin(t*2.2)*3+non*4+(t>46.1&&t<47.4?6:0),dx:non*11+(t>44.35&&t<44.9?-7:t>=44.95&&t<45.7?7:0),lx:t>44.35&&t<44.9?-1:t>=44.95&&t<45.7?1:0,ly:t<45.6?0:t<45.85?-1:t<46.6?1:0,dy:t<45.6?0:t<45.85?-5:t<46.6?5:0,ty:t>45.95&&t<46.15?6:0,g,d,
    tenu:()=>{if(kn)noeud(150,y0,50-ec*5,{n:25,w:4.6});},
    fin:()=>{const h=(d,x,y,f)=>{const u=E.back(cl((t-d)/.3))*(1-cl((t-45.6)/.15));if(u>.01)G(f,x,y+Math.sin(t*4+x)*4,0,Math.max(.01,u));};h(44.6,54,126,()=>coeur(0,0,1.25));h(45.15,236,126,()=>{const p=new Path2D('M-36 -18 C-20 -26 -8 -24 0 -16 C8 -24 20 -26 36 -18 L36 24 C20 16 8 18 0 26 C-8 18 -20 16 -36 24 Z');ombreP(p,.14,2,3);trait(p,3.2,I,motif(W,'papier'));trait('M0 -16 L0 26 M-27 -8 C-20 -11 -14 -11 -8 -8 M-27 4 C-20 1 -14 1 -8 4 M9 -8 C15 -11 21 -11 27 -8 M9 4 C15 1 21 1 27 4',2.6,B);});}});
  });return;}
 atable(t);}
/* assis à la même table */
function atable(t){const b=48.75,z=punch(t,b,.1)*k(t,[[b,1.0],[50.0,1.02],[51.0,1.16,'io'],[54.1,1.22]]),cy=k(t,[[50,960],[51,1020]]);cam([540,lerp(960,cy,.4),lerp(1,z,.4),0],()=>{plinthe(1290,VE);decorJo(t);});
 cam([540,cy,z,0],()=>{const TY=1640,co=t>50.15&&t<51.35,bo=t>51.45,j=[250,1790,3.25],e=[832,1790,3.25];
  const as=k(t,[[b,-460],[49.15,0,'in']]),so=saut(t,49.15,.3);
  /* dossiers de chaise */
  for(const[x,y]of[[j[0],as*.0],[e[0],0]])trait(rr(x-190,1190+y,380,600,60),11,I,motif('#D9A46A','bois',1.3));
  const nx=540+(co?Math.sin(t*6)*10:0),ny=TY-118,tir=E.back(cl((t-51.45)/.2)),lk=co?Math.sin(t*3.2)*.4:0;
  const haut=(X,Z,o)=>H(o[0],o[1],o[2],X,Z);
  perso('jo',{x:j[0],y:j[1]+as,s:j[2],mou:.5,gr:1,v:visage(t,[[0,'sourire'],[50.1,'neutre'],[51.5,'surpris'],[51.95,'grand'],[52.8,'tendre'],[53.5,'grand']],.18),...dit('jo'),dx:t<49?3:t<50?9:t<52.6?7:t<53.4?11:7,lx:.9,ly:t<50?-.1:t<51.9?.9:t<53.3?0:.8,dy:t<50?0:t<51.9?6:0,tr:t<50?1:t<51.4?9:5,
   g:[...haut(150,TY-20,j),'p',10],d:t<49.6?[...haut(400,TY-20,j),'p',0]:[...haut(nx-118+(co?Math.sin(t*9)*12:0),ny+30+(co?Math.cos(t*9)*20:0),j),'p',0],...{}});
  const fx=lerp(548,500,tir),fy=lerp(ny-60,ny-236,tir),pin=t>52.35;
  perso('elle',{x:e[0],y:e[1]-so*14,s:e[2],mou:.4,v:visage(t,[[0,'las'],[49.2,'surpris'],[49.6,'espoir'],[50.25,'neutre'],[51.45,'surpris'],[52.0,'joie'],[53.2,'grand'],[53.8,'joie']],.18),...dit('elle'),dx:t<49.15?-2:t<50.1?-10:t<52.7?-7:t<53.4?-11:-7,lx:t<49.1?0:-.9,ly:t<49.1?1:t<50.1?0:t<52.6?.9:t<53.4?0:.7,dy:t<49.1?6:t<50.1?0:t<52.6?6:0,tr:t<49.1?8:t<50.1?-3:t<51.4?-9:-6,ty:t<49.1?9:t>51.45&&t<51.9?-7:0,
   g:pin?[...haut(fx+18,fy+14,e),'p',186,84,'bas']:t<49.9?[...haut(690,TY-20,e),'p',180]:[...haut(nx+122+(co?Math.cos(t*8)*12:0),ny+34+(co?Math.sin(t*8)*18:0),e),'p',180],d:[...haut(960,TY-20,e),'p',170],dev:'g'});
  table(TY);
  c.save();c.globalAlpha=.2;c.fillStyle='#2A2350';c.beginPath();c.ellipse(nx+12,TY+10,150,16,0,0,7);c.fill();c.restore();
  G(()=>noeud(0,0,132,{n:27,w:12}),nx,ny,co?Math.sin(t*5)*14:0);
  /* les mains passent devant */
  const mj=RS.get(SCN+'jo').x,me=RS.get(SCN+'elle').x,W2=(o,X,Z)=>[(X-150)*o[2]+o[0],(Z-392)*o[2]+o[1]];
  if(bo){const w=Math.sin(t*22)*18*(1-cl((t-51.6)/1.2));fil([[544,ny-20],[596+w,ny-86],[500-w,ny-150],[fx+4,fy]],12);if(t<52.4)dec(()=>eclats(fx+4,fy-14,56,102+Math.sin(t*26)*8,7,195,345,11,W),1-cl((t-52.2)/.2));}
  const q1=W2(j,mj[2],mj[3]),q2=W2(e,me[0],me[1]),q0=W2(j,mj[0],mj[1]),q3=W2(e,me[2],me[3]);
  G(()=>ops(D.p.jo.main,'peau'),q0[0],q0[1]+as,10,j[2]*1.04);G(()=>ops(D.p.elle.main,'peau'),q3[0],q3[1],-10,-e[2]*1.04,e[2]*1.04);
  G(()=>ops(D.p.jo.main,'peau'),q1[0],q1[1]+as,co?Math.sin(t*9)*14:0,j[2]*1.04);G(()=>ops(D.p.elle.main,'peau'),q2[0],q2[1],pin?-10:(co?Math.cos(t*8)*14:0),-e[2]*1.04,e[2]*1.04);
 });}
/* 8. Ça vient ! Le même fil devient l'outil */
function s8(t){const a=54.1;
 if(t<55.62){fond(VE);const u=t-a,de=k(t,[[54.25,0],[54.8,.35],[55.45,1]]),z=k(t,[[a,1.22],[54.8,1.06,'io'],[55.6,1.0]]),cy=k(t,[[a,1020],[54.8,980],[55.6,960]]);cam([540,960,lerp(1,z,.4),0],()=>{plinthe(1290,VE);decorJo(t);});if(t>54.8)rayons(VE,540,760,t*3,16,.4*cl((t-54.8)*4));
  cam([540,cy,z,Math.sin(u*9)*1.2],()=>{const j=[250,1790,3.25],e=[832,1790,3.25],TY=1640,b=Math.abs(Math.sin(u*9))*30*cl((t-54.7)*3);for(const x of[j[0],e[0]])trait(rr(x-190,1190,380,600,60),11,I,motif('#D9A46A','bois',1.3));
   const hx=k(t,[[a,518],[54.75,600],[55.5,570]]),hy=k(t,[[a,1300],[54.75,720],[55.5,600]]),r=lerp(132,26,de);
   perso('jo',{x:j[0],y:j[1]-b,s:j[2],gr:1,v:visage(t,[[0,'grand'],[54.75,'rire']]),...dit('jo'),dx:7,lx:.9,ly:.5,tr:6-Math.sin(u*9)*5,g:t<54.7?[...H(...j,150,TY-20),'p',10]:[44,120+Math.sin(t*14)*10,'o',-14],d:t<54.7?[...H(...j,424,1552),'p',0]:[250,118+Math.cos(t*14)*10,'o',14]});
   perso('elle',{x:e[0],y:e[1]-b,s:e[2],v:visage(t,[[0,'joie'],[54.75,'rire']]),dx:-7,lx:-.8,ly:.4,tr:4+Math.sin(u*9)*6,g:[...H(e[0],e[1]-b,e[2],hx,hy),'p',null,88,t<54.45?'bas':-1],d:t<54.7?[238,350,'p',170]:[262,108+Math.sin(t*14)*10,'o',14],dev:'g'});
   table(TY);const ny=1522;if(de<.97)G(()=>noeud(0,0,r,{n:Math.round(lerp(27,9,de)),w:12}),540,lerp(ny,TY-26,de),-u*u*620);
   const q=RS.get(SCN+'elle').x,mx=(q[0]-150)*e[2]+e[0],my=(q[1]-392)*e[2]+e[1]-b,p=[];for(let i=0;i<=16;i++){const f=i/16;p.push([lerp(548,mx+8,f)+Math.sin(f*9+t*10)*lerp(8,120,de)*Math.sin(f*PI),lerp(lerp(ny-40,TY-40,de),my+10,f)+Math.cos(f*8+t*8)*lerp(6,90,de)*Math.sin(f*PI)]);}fil(p,13);
   G(()=>ops(D.p.elle.main,'peau'),mx,my,0,-e[2]*1.04,e[2]*1.04);
  });return;}
 if(t<60.05){formes(t);return;}
 /* le vôtre */
 const b=60.05,f=C;fond(f);rayons(f,540,1000,t,14,.5);cam([540,k(t,[[b,960],[60.4,945]]),punch(t,b,.22,.3)*k(t,[[b,1],[60.3,1],[60.45,1.1,'out'],[62.6,1.03]]),0],()=>{const j=saut(t,60.42,.4)*60+saut(t,61.2,.36)*34;
  if(t>60.4)for(let i=0;i<40;i++){const u=t-60.4,g=hz(i)*2*PI,sp=600+hz(i+2)*900,X=540+Math.cos(g)*sp*Math.min(u,1.2)*(1.3-u*.35),Z=1000+Math.sin(g)*sp*u*.9+620*u*u;G(()=>{c.fillStyle=motif([Y,R,LI,VE,W,B][i%6],'papier');c.fillRect(-16,-9*Math.abs(Math.cos(u*6+i)),32,18*Math.abs(Math.cos(u*6+i)));},X,Z,u*400*(hz(i+5)-.5)+i*30);}
  /* les trois formes autour d'elle */
  [['tableau',165,520,-10],['tel',905,470,9],['liste',190,900,-6]].forEach(([n,x,y,r],i)=>{const u=E.back(cl((t-60.15-i*.08)/.3));if(u>0)objet(n,x,y+Math.sin(t*2.4+i*2)*14,r+Math.sin(t*2+i)*4,Math.max(.01,u)*2,{n:3});});
  perso('elle',{x:540,y:1840-j,s:4.2,mou:.5,...dit('elle'),v:visage(t,[[0,'grand'],[60.3,'joie'],[61.0,'rire'],[62.1,'joie']],.14),tr:Math.sin(t*5)*4,dy:t<60.4?5:-3,ly:t<60.4?1:0,ty:t>60.42&&t<60.8?-6:0,g:[66,312,'p',-10],d:[234,312,'p',10],
   tenu:()=>G(()=>{tablette();const q=E.back(cl((t-60.42)/.22));if(q>0)G(()=>{const p=new Path2D();p.arc(0,0,33,0,7);ombreP(p,.16,3,5);trait(p,4,I,motif(VE,'papier'));trait('M-15 1 L-4 13 L17 -12',8,W);},74,-60,-8,Math.max(.01,q));},150,304,Math.sin(t*5)*1.5,E.back(cl((t-b)/.3))*1.0)});
 });}
function tablette(){const p=rr(-90,-66,180,132,12);ombreP(p,.18,4,8);trait(p,4,I,'#3A3553');trait(rr(-80,-56,160,112,5),2.6,I,motif(W,'papier'));c.fillStyle=motif(C,'papier');c.fillRect(-79,-55,158,22);trait('M-68 -44 L-20 -44',4,B);[[R,-52],[Y,0],[VE,52]].forEach(([q,x],i)=>{trait(rr(x-22,-24,44,34,6),2.6,I,motif(q,'papier'));rond(x,-12,6,W,2.2);trait(`M${x-11} 7 C${x-9} -2 ${x+9} -2 ${x+11} 7`,2.2,I);});for(let i=0;i<2;i++){trait(rr(-72,20+i*17,11,11,2),2.4,I,VE);trait(`M-54 ${26+i*17} L${i?20:48} ${25+i*17}`,3.4,B);}}
/* le fil dessine : un planning, une appli, une fiche */
function tourRR(x,y,w,h,r){const o=[],C2=[[x+w-r,y+r,-90],[x+w-r,y+h-r,0],[x+r,y+h-r,90],[x+r,y+r,180]];C2.forEach(([a,b,g],i)=>{for(let j=0;j<=5;j++){const u=(g+j*18)*PI/180;o.push([a+Math.cos(u)*r,b+Math.sin(u)*r]);}const[na,nb,ng]=C2[(i+1)%4],v=ng*PI/180,F=[na+Math.cos(v)*r,nb+Math.sin(v)*r],Q=o[o.length-1];for(let j=1;j<12;j++)o.push([lerp(Q[0],F[0],j/12),lerp(Q[1],F[1],j/12)]);});o.push(o[0]);return o;}
function formes(t){const f=BP;fond(f);rayons(f,540,960,t,12,.6);const a=55.62;
 /* contour : x,y,l,h,r interpolés */
 const K=k(t,[[57.3,[90,430,900,1060,26]],[57.75,[90,430,900,1060,26]],[58.42,[90,430,900,1060,26]],[58.62,[250,300,580,1240,84],'back'],[59.05,[250,300,580,1240,84]],[59.25,[150,380,780,1140,20],'back'],[60.05,[150,380,780,1140,20]]]);const[x,y,w,h,r]=K,pt=[];
 const N=160,per=(u)=>{const P=2*(w+h);let q=((u%1)+1)%1*P;if(q<w)return[x+q,y];q-=w;if(q<h)return[x+w,y+q];q-=h;if(q<w)return[x+w-q,y+h];q-=w;return[x,y+h-q];};
 /* avant de se poser, le fil danse */
 const po=k(t,[[a,0],[56.35,0],[57.2,1]]);
 cam([540,960,k(t,[[a,1.12],[56.4,1,'out'],[59.9,1.02],[60.05,.9,'in']]),k(t,[[a,-4],[56.6,0,'out']])],()=>{
  const pl=cl((t-57.0)/.3);if(pl>0){const p=rr(x,y,w,h,r);dec(()=>{ombreP(p,.13,16,22);c.fillStyle=motif(W,'papier',.8);c.fill(p);},pl);
   c.save();c.clip(p);
   if(t<58.5){const o=1-cl((t-58.42)/.08);dec(()=>{c.fillStyle=motif(C,'papier',.8);c.fillRect(x,y,w,170);const qui=['boucles','casq','mamie','cuis','jeune','cost','queue','turban','raides'],cs=[R,Y,VE,LI,R,Y,VE,Y,LI];
     for(let i=0;i<9;i++){const d=57.42+[0,4,8,2,6,1,5,7,3][i]*.055,q=E.back(cl((t-d)/.26));if(q>0){const X=x+w/6+(i%3)*w/3,Z=y+170+148+Math.floor(i/3)*296;G(()=>{const z=rr(-126,-126,252,252,28);c.fillStyle=motif(cs[i],'papier',.8);c.fill(z);c.save();c.clip(rr(-126,-140,252,266,28));perso(qui[i],{id:'f',x:0,y:336,s:1.42,ombre:0,gr:i,v:V[i%2?'grand':'rire'],tr:Math.sin(t*5+i)*5});c.restore();},X,Z,(1-q)*-20,Math.max(.01,q));}}
     for(const[A,Bb]of[[[x,y+170],[x+w,y+170]],[[x+w/3,y+170],[x+w/3,y+h]],[[x+2*w/3,y+170],[x+2*w/3,y+h]],[[x,y+466],[x+w,y+466]],[[x,y+762],[x+w,y+762]]])fil([A,Bb],10,0);
     trait(`M${x+60} ${y+66} L${x+460} ${y+64} M${x+60} ${y+116} L${x+280} ${y+114}`,20,B);},o);}
   else if(t<59.1){const o=1-cl((t-59.05)/.05);dec(()=>{c.fillStyle=motif(B,'toile',.8);c.fillRect(x,y,w,230);trait(rr(540-90,y+34,180,26,13),0,I,'#16307F');c.fillStyle=W;c.font='62px "Young Serif"';c.textAlign='center';c.fillText('Bonjour !',540,y+168);
     for(let i=0;i<4;i++){const q=E.back(cl((t-58.55-i*.07)/.24));if(q>0)G(()=>{const z=rr(-235,-88,470,176,30);ombreP(z,.10,5,8);trait(z,6,I,motif([Y,R,VE,LI][i],'papier',.8));trait(rr(-200,-44,88,88,20),5,I,W);if(t>58.72+i*.07)trait('M-180 2 L-160 24 L-128 -20',13,B);trait(`M-80 -22 L${[150,90,170,120][i]} -24 M-80 22 L${[60,110,40,80][i]} 20`,11,I);},540,y+350+i*215,0,Math.max(.01,q));}},o);}
   else dec(()=>{trait(`M${x+70} ${y+120} L${x+470} ${y+118}`,26,B);[[250,1],[430,0],[610,1]].forEach(([d,q],i)=>{const u=cl((t-59.2-i*.1)/.22);if(u>0){trait(`M${x+70} ${y+d-34} L${x+70+190*u} ${y+d-34}`,11,ton(W,.4));trait(rr(x+70,y+d,Math.max(12,640*u),88,14),6,I,motif(i===1?CR:BP,'papier',.8));if(u>=1)trait(`M${x+104} ${y+d+46} L${x+[420,320,500][i]} ${y+d+43}`,12,I);}});
     for(let i=0;i<3;i++){const u=E.back(cl((t-59.5-i*.07)/.2));if(u>0)G(()=>{trait(rr(-34,-34,68,68,14),6,I,W);if(i<2)trait('M-18 0 L-4 15 L22 -18',12,B);trait(`M60 2 L${[330,250,380][i]} 0`,12,I);},x+104,y+800+i*92,0,Math.max(.01,u));}},1);
   c.restore();}
  /* les vieux outils tournent et se font avaler par le fil */
  ['mail','carnet','tel','liste','postit','tableau','bulle'].forEach((n,i)=>{const u=cl((t-a-i*.05)/1.25);if(u<1){const g=i/7*2*PI+u*u*7+.4,q=lerp(620,20,E.in(u)*.6+u*.4);objet(n,540+Math.cos(g)*q*.82,940+Math.sin(g)*q*1.15,u*u*400+i*20,Math.max(.01,2.1*(1-u*u)*cl(u*8+.3)),{n:3});}});
  /* le brin */
  const P=[];for(let i=0;i<=N;i++){const u=i/N,q=per(u*1.0+.62),s=u*2*PI,da=[540+Math.sin(s*2+t*2.2)*430*(.75+.25*Math.sin(s*3)),900+Math.sin(s*3+t*1.7)*520*(.7+.3*Math.cos(s*2+t))],e=E.io(cl(po*1.5-u*.5));P.push([lerp(da[0],q[0],e),lerp(da[1],q[1],e)]);}
  const n=Math.max(3,Math.round(N*E.out(cl((t-a+.12)/.7))));fil(po>=1?tourRR(x,y,w,h,r):P.slice(0,n+1),17,W,-t*90);
 });}
/* 9. Vous retrouvez les gens */
function s9(t){const a=62.6,f=Y;fond(f);rayons(f,540,900,t,14,.34);
 const hb=p=>Math.abs(Math.sin((t-69)*5.2+p))*18*cl((t-68.9)*2),cm=[k(t,[[a,540],[64.6,540],[65.05,600],[68.1,620],[69.2,540]]),k(t,[[a,960],[64.6,960],[65.05,1000],[68.1,1010],[69.4,950]]),punch(t,a,.1)*k(t,[[a,1.05],[64.5,1.1],[65.05,1.2,'io'],[68.1,1.29,'lin'],[69.1,.98,'io'],[71.6,1.04]]),0];
 cam([540,960,lerp(1,cm[2],.35),0],()=>{plinthe(1330,f);guirlande(250,f,t);lampes(t,110,f);});
 cam(cm,()=>{
  for(let i=0;i<14;i++){const d=68.5+i*.2,u=t-d;if(u>0&&u<2.4)dec(()=>coeur(540+(hz(i)-.5)*980+Math.sin(u*3+i)*30,760-u*430,(1.4+hz(i+3)*1.7)*E.back(cl(u/.3)),[RO,R,W,LI][i%4],Math.sin(u*3+i)*14),1-cl((u-1.8)/.6));}
  const P2=[['queue',545,1000,2.5,69.55,0,'grand'],['cost',215,1090,2.6,69.3,-1,'rire'],['raides',885,1090,2.6,69.4,1,'grand'],['jeune',60,1390,2.8,69.0,-1,'rire'],['cuis',1030,1390,2.8,69.1,1,'rire']];
  for(const[n,x,y,s,d,co,v]of P2)if(t>d){const u=arrive(t,d,.5),L=[24,112+Math.sin(t*9+x)*12,'o'],Q=[276,112+Math.cos(t*9+x)*12,'o'];perso(n,{x:lerp(x+co*700,x,co?u:1),y:lerp(co?y:y+1200,y,u)-hb(x),s,mou:.5,gr:x,v:V[v],tr:-co*6+Math.sin(t*5+x)*5,dx:-co*7,lx:-co,ly:.4,g:co<=0?L:[70,360],d:co>=0?Q:[230,360]});}
  if(t>68.85)perso('casq',{x:lerp(1800,925,arrive(t,68.85,.5)),y:1700-hb(2),s:3.1,mou:.5,gr:3,v:V.rire,tr:-5+Math.sin(t*5.5)*4,dx:-7,lx:-1,g:[70,350],d:[270,100+Math.sin(t*9)*12,'o']});
  if(t>68.7)perso('boucles',{x:lerp(-700,165,arrive(t,68.7,.5)),y:1780-hb(1),s:3.2,mou:.5,gr:1,v:visage(t,[[0,'grand'],[69.3,'rire']]),tr:8+Math.sin(t*5)*4,dx:8,lx:1,g:[30,110+Math.sin(t*9+1)*12,'o'],d:[230,330,'p']});
  perso('elle',{x:k(t,[[64.4,540],[64.95,400,'out'],[68.1,400],[68.5,440],[69.4,520]]),y:1830-hb(0)*.8,s:k(t,[[64.4,4.1],[64.95,3.7]]),mou:.5,v:visage(t,[[a,'grand'],[63.4,'espoir'],[64.85,'surpris'],[65.4,'espoir'],[66.4,'tendre'],[67.2,'joie'],[68.2,'tendre'],[69.5,'rire']],.18),...dit('elle'),
    tr:Math.sin(t*2.5)*2+(t<64.8?0:t<68.1?6:t<69.5?12:3),dx:t<63.1?0:t<63.8?-8:t<64.5?8:t<69.2?11:t<70.4?-7:7,lx:t<63.1?0:t<63.8?-1:t<69.2?1:t<70.4?-1:.7,ly:t<64.7?0:t<69.2?.5:0,dy:t<64.7?0:t<69.2?4:0,
    g:t<68.1?[74,360,'p',null]:[30,286,'p',null],d:t<66.7?[230,360,'p',null]:t<68.1?[172,272,'o',-38,80]:[300,272,'p',null,88],
    tenu:()=>{if(t<64.1)G(()=>tablette(),150,k(t,[[a,322],[63.4,330],[64.1,640,'in']]),0,1);}});
  const mx=k(t,[[64.5,1700],[64.95,860,'out'],[68.1,850],[68.5,775],[69.4,830]]);
  if(t>64.45)perso('mamie',{x:mx,y:1960-hb(.7)*.7-saut(t,67.85,.4)*46,s:3.6,mou:.5,gr:5,v:visage(t,[[0,'espoir'],[66.6,'fige'],[67.4,'joie'],[68.3,'tendre'],[69.7,'rire']],.22),...dit('mamie'),tr:(t<66.3?-8:t<68.1?-6:t<69.5?-14:-8)+Math.sin(t*2.5)*2,dx:-9,lx:-.9,ly:t<69?-.5:-.2,dy:-3,
    g:t<66.45?[20+(t<65.8?Math.max(0,Math.sin(t*17))*-14:0),268,'o',-62]:t<68.1?[74,322,'p',20]:[30,276,'p',20],d:t<67.3?[226,352,'p',null]:t<68.1?[232,310,'p',null]:[150,322,'p',null]});
 });}
/* 10. C'est quoi, votre nœud ? */
function s10(t){const a=71.6;fond(C);cam([540,960,1,0],()=>{plinthe(1420,C);});rayons(C,540,1000,t,14,.35);
 cam([540,k(t,[[a,960],[72.3,960],[73.3,990]]),punch(t,a,.15)*k(t,[[a,1],[72.3,1],[73.1,1.05]]),0],()=>{const av=k(t,[[72.25,0],[72.9,1]]);
  perso('jo',{x:540,y:lerp(2700,2010,arrive(t,a,.4)),s:4.15+av*.1,mou:.4,v:visage(t,[[0,'sourire'],[71.85,'malin'],[72.6,'sourire'],[73.45,'grand'],[74.2,'malin'],[74.6,'grand']],.2),...dit('jo'),tr:t<71.85?0:t<72.5?-7:t<74.1?6:-3,dx:t<71.85?0:t<72.5?-5:3,ly:t<72.2?.8:0,cl:t>74.1&&t<74.26?.08:undefined,g:[104-av*2,316-av*18,'p',-14],d:[196+av*2,316-av*18,'p',14],tenu:()=>{const q=RS.get(SCN+'jo').x;G(()=>noeud(0,0,49+av*4,{n:25,w:4.6}),150,(q[1]+q[3])/2-4,Math.sin(t*2)*5);}});});
 if(t>73.3){const q=arrive(t,73.3,.4);c.save();c.globalAlpha=cl((t-73.3)/.12);G(()=>{c.font='94px "Young Serif"';c.textAlign='center';c.fillStyle=I;c.fillText('joseph-beurier.fr',0,0);},540,262,0,lerp(.7,1,q));c.restore();
  const f=E.io(cl((t-73.6)/.8)),p=new Path2D();for(let i=0;i<=90*f;i++){const g=(-200+i/90*385)*PI/180,x=540+Math.cos(g)*(478+i*.11),y=232+Math.sin(g)*(108+i*.12);i?p.lineTo(x,y):p.moveTo(x,y);}if(f>0)fil(p,14,0);}}
const SC=[[0,s1],[3.2,s2],[10.1,s3],[21.7,s4],[26.95,s5],[37,s6],[42.5,s7],[54.1,s8],[62.6,s9],[71.6,s10]];
let LAST=-9;
function image(x){DT=x-LAST;if(DT<=0||DT>.06){RS.clear();DT=0;}LAST=x;RT=x;let i=0;SC.forEach((q,j)=>{if(x>=q[0]-1e-6)i=j;});SCN=i;c.setTransform(1,0,0,1,MG,MG);c.globalAlpha=1;c.lineCap=c.lineJoin='round';SC[i][1](x);c.setTransform(1,0,0,1,MG,MG);tirage(x);}
/* pour voir une image isolée : on laisse les ressorts se poser */
const vue=x=>{for(let i=36;i>0;i--)if(x-i/60>=0)sansTirage(x-i/60);image(x);},sansTirage=x=>{const q=tirage_;tirage_=0;image2(x);tirage_=q;};let tirage_=1;
function image2(x){DT=x-LAST;if(DT<=0||DT>.06){RS.clear();DT=0;}LAST=x;RT=x;let i=0;SC.forEach((q,j)=>{if(x>=q[0]-1e-6)i=j;});SCN=i;c.setTransform(1,0,0,1,MG,MG);c.globalAlpha=1;c.lineCap=c.lineJoin='round';SC[i][1](x);}
const prep3=async()=>{await pret();PA=await(await fetch('parole.json')).json();};
