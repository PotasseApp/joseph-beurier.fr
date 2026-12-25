let PA={},RT=0;const parle=(q)=>PA[q]?.p[Math.floor(RT*30)]||0,ko=(q)=>PA[q]?.k[Math.floor(RT*30)]||0;
const saut=(t,a,d=.5)=>{const u=cl((t-a)/d);return u<=0||u>=1?0:Math.sin(u*PI)*(1-u*.3);};      /* petit bond */
const arrive=(t,a,d=.45)=>E.back(cl((t-a)/d));
const punch=(t,a,z=.12,d=.3)=>1+z*(1-E.out(cl((t-a)/d)));
const dec=(d,o=1)=>{c.save();c.globalAlpha*=o;d();c.restore();};
function coeur(x,y,s,f=RO,r=0){G(()=>trait('M0 16 C-24 -2 -26 -20 -13 -23 C-5 -25 0 -18 0 -13 C0 -18 6 -25 14 -23 C27 -19 24 -2 0 16 Z',3,I,f),x,y,r,s);}
/* le planning farceur, avec des jambes */
function coureur(x,y,s,t,o={}){const f=o.f??5.2,ph=t*f*PI;G(()=>{for(const j of[0,1]){const a=ph+j*PI,X=j?20:-20,fx=X+Math.sin(a)*30,fy=108-Math.max(0,Math.cos(a))*26,q=new Path2D();q.moveTo(X,52);q.quadraticCurveTo(X+18+Math.sin(a)*10,82,fx,fy);c.lineWidth=13;c.strokeStyle=W;c.stroke(q);c.lineWidth=7;c.strokeStyle=B;c.stroke(q);c.beginPath();c.ellipse(fx+8,fy+3,15,7.5,0,0,7);c.fillStyle=B;c.fill();}
  feuille(0,-4+Math.abs(Math.sin(ph))*-7,o.r??5,1,'',W,{cases:o.cases||3});
  G(()=>{for(const X of[-13,15]){rond(X,-30,10.5,W,3);rond(X+(o.lx??-3.5),-30,4.6,I,0);}if(o.nar)trait('M-15 -12 C-8 2 14 2 20 -13 Z',3,I,'#3A1D2E');else trait('M-13 -12 C-6 -4 12 -4 17 -13',3.2);},0,-4+Math.abs(Math.sin(ph))*-7,o.r??5);
  },x,y,0,s);}
/* papiers qui volent : déterministes */
const papiers=(t,a,n,g)=>{for(let i=0;i<n;i++){const z=g(i,t-a);if(z)feuille(z[0],z[1],z[2],z[3],z[4]||'',[W,C,Y,W,R,W][i%6],{sx:z[5]??1,cases:i%3==1?i+1:0});}};
const L=['v1','v2','v3','final','final 2','v2 bis'];
const PEUPLE=[['boucles',-1],['casq',1],['jeune',-1],['cuis',1],['cost',-1],['queue',1]];

/* 1. Pour les gens */
function s1(t){fond(C);const z=k(t,[[0,1.42],[1.5,1.04,'out'],[3.3,1]]),b=(p)=>Math.abs(Math.sin(t*5.2+p))*14;
 cam([540,k(t,[[0,760],[1.5,960,'out']]),z,k(t,[[0,-3],[1.6,0,'out']])],()=>{
  perso('casq',{x:905,y:1610-b(1),s:3,t,gr:3,v:V.rire,tr:-6+br(t,1.4)*4,dx:-7,g:[70,360],d:[262,70+Math.sin(t*9)*8,'o'],});
  perso('jeune',{x:175,y:1560-b(2),s:2.9,t,gr:2,v:V.grand,tr:6,dx:7,lx:.7,g:[38,86+Math.sin(t*8)*9,'o']});
  const surp=visage(t,[[0,'rire'],[1.55,'grand'],[2.62,'surpris'],[2.95,'fige']],.12);
  perso('elle',{x:540,y:1800-b(0)*(t<2.6?1:.2),s:4,t,v:surp,tr:t<2.6?Math.sin(t*4.2)*5:k(t,[[2.6,0],[2.75,-6,'out']]),dx:k(t,[[0,-6],[.7,-6],[1.0,7],[2.5,7],[2.65,3]]),lx:k(t,[[0,-.8],[.7,-.8],[1,.8],[2.5,.8],[2.7,.9]]),ly:k(t,[[2.5,0],[2.7,.5]]),g:[-14,250,'p',10,96],d:[300,262,'p',-10,96]});
  perso('boucles',{x:120,y:1960-b(1.6),s:3.3,t,gr:1,v:visage(t,[[0,'grand'],[1.1,'rire']]),tr:8+br(t,1.6,2)*4,dx:8,lx:.8,ly:-.4,d:[176,300,'p']});
  perso('mamie',{x:930,y:2010-b(.6),s:3.3,t,gr:5,v:visage(t,[[0,'tendre'],[1.4,'rire']]),tr:-9+br(t,1.3,1)*3,dx:-8,g:[128,300,'p'],d:[180,310,'p']});
  /* le planning saute dans l'image */
  if(t>2.45){const u=arrive(t,2.45,.35);coureur(lerp(560,590,u),lerp(2200,1500,u)-saut(t,2.8,.35)*80,2.9,t,{r:-4,lx:-2,f:3,nar:1});}
 });}
/* 2. Courir après un planning, en laissant les gens derrière */
function s2(t){const a=3.2,u=t-a;fond(LI);
 c.save();c.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<9;i++){const w=260+hz(i)*420,X=((hz(i+9)*1700-u*(1900+hz(i+3)*900))%1900+1900)%1900-450;c.beginPath();c.roundRect(X,130+i*180+hz(i+5)*60,w,16,8);c.fill();}c.restore();
 const z=punch(t,a,.18,.35);cam([540+Math.sin(u*21)*5,960+Math.sin(u*33)*8,z*k(t,[[a,1],[5.8,1.05],[6.2,1.0],[8.6,1.1]]),-2],()=>{
  const pas=Math.abs(Math.sin(u*13));
  coureur(k(t,[[a,520],[3.7,850,'out'],[4.9,800],[5.5,880],[6.9,830],[7.6,890],[8.6,1500,'in']]),570+Math.sin(u*2.5)*50,2.7,t,{r:9,f:6.4,nar:u%1.1<.6,cases:3+Math.floor(u*2.2)});
  const v=visage(t,[[0,'effort'],[4.2,'joie'],[4.75,'effort'],[5.35,'crie'],[5.9,'effort'],[6.75,'surpris'],[7.05,'inquiet'],[8.0,'effort']],.14),reg=k(t,[[6.6,0],[6.85,1,'out'],[7.75,1],[8,0]]);
  perso('elle',{x:k(t,[[a,-300],[3.65,330,'out'],[4.9,390],[5.4,300],[6.5,350],[8.6,520]]),y:1600-pas*58,s:3.6,t,r:12-reg*4,v,parle:parle('elle'),ko:ko('elle'),tr:-7+Math.sin(u*13)*4+reg*6,dx:lerp(9,4,reg),dy:reg*5,lx:lerp(1,.5,reg),ly:lerp(-.2,1,reg),ty:pas*5,ch:-8+Math.sin(u*26)*5,
   g:[lerp(214,60,reg)+Math.sin(u*13)*24,lerp(214,250,reg)-Math.cos(u*13)*20,'o',lerp(60,-20,reg),92],d:[306+Math.sin(u*13+1)*16,150+Math.cos(u*13)*16,'o',52,92],dev:reg<.5?'g':''});
  /* ceux qu'elle laisse derrière */
  const gens=[['casq',.35,'grand','inquiet'],['boucles',1.15,'grand','surpris']];
  for(const[n,d,v1,v2]of gens){const x=1500-(u-d)*1350;if(x>-500&&x<1600){const q=x<470;perso(n,{x,y:2130,s:3,t,gr:d*5,v:visage(t,[[0,v1],[a+d+.72,v2]],.12),r:q?-5:3,tr:q?8:-6,dy:-5,ly:-.9,dx:q?8:-7,lx:q?.9:-.9,g:q?[60,330]:[2,96+Math.sin(t*16)*10,'o'],d:[250,340,'p']});}}
  const mx=k(t,[[5.55,1500],[5.95,760,'out'],[7.7,660,'lin'],[8.5,-600,'in']]);
  if(t>5.5)perso('mamie',{x:mx,y:2110-pas*(t<7.7?20:0),s:3.3,t,gr:4,v:visage(t,[[0,'espoir'],[7.35,'neutre'],[7.7,'triste']],.25),parle:parle('mamie'),ko:ko('mamie'),tr:k(t,[[5.9,-8],[7.3,-6],[7.8,7]]),dx:k(t,[[7.5,-6],[8,7]]),lx:k(t,[[7.5,-.6],[8,1]]),ly:-.9,dy:-6,g:[k(t,[[5.8,40],[7.2,24],[7.8,84]]),k(t,[[5.8,150],[7.2,104],[7.8,330]])+(t<7.3?Math.sin(t*9)*8:0),t<7.6?'o':'p',t<7.6?-14:null],d:[214,350,'p']});
  for(let i=0;i<5;i++){const q=(u*3+i*.2)%1;c.globalAlpha=(1-q)*.8;rond(120-q*420-i*20,1700-q*130-hz(i)*60,(22+hz(i+2)*30)*(.4+q),W,0);c.globalAlpha=1;}
 });}
/* 3. La bonne version */
function s3(t){const a=6.35,rage=k(t,[[12.72,0],[12.85,1,'out'],[13.7,1],[14.3,0]]);fond(R);if(rage){c.globalAlpha=rage;c.fillStyle=RO;c.fillRect(0,0,1080,1920);c.globalAlpha=1;}
 const z=k(t,[[a,1.14],[a+.3,1,'out'],[9,1],[9.3,.96],[11.7,1],[12.65,1.3],[12.8,1.72,'out'],[13.35,1.62],[13.75,.95,'io']]),sh=rage?secoue(t,rage*13):[0,0];
 cam([540+sh[0],k(t,[[a,960],[11.7,940],[12.7,820],[12.8,745],[13.35,760],[13.75,970]])+sh[1],z,k(t,[[a,2],[a+.3,0,'out'],[11.7,0],[12.8,-4]])],()=>{
  const v=visage(t,[[0,'grand'],[6.98,'surpris'],[7.35,'neutre'],[8.05,'surpris'],[8.4,'fige'],[8.85,'inquiet'],[9.35,'effort'],[10.42,'espoir'],[10.8,'agace'],[11.0,'espoir'],[11.45,'agace'],[11.8,'fige'],[12.76,'crie'],[13.72,'triste'],[14.0,'las']],.1);
  const vole=(DV)=>{if(t>12.8){papiers(t,12.8,28,(i,u)=>{if((i%2===0)===!!DV)return null;const an=(200+hz(i)*140)*PI/180,sp=1500+hz(i+3)*1300,X=540+Math.cos(an)*sp*u*(1-u*.3)*.8+Math.sin(u*5+i)*50,XX=DV?540+(i%4<2?1:-1)*Math.max(350,Math.abs(X-540)):X,Yy=1650+Math.sin(an)*sp*u+1500*u*u*(.55+hz(i+8)*.3);return Yy<2300?[XX,Yy,(hz(i+1)-.5)*900*u+i*40,2.5+hz(i+2)*1.6,L[i%6],Math.cos(u*7+i)]:null;});}};vole(0);
  if(rage>.05){eclats(540,760,400,560,11,190,350,16,W,0);}
  /* chercher : la tête file d'une feuille à l'autre */
  const ch=t>9.1&&t<10.4?Math.sin(t*15):0;
  const g=k(t,[[a,[66,300,'p',-10]],[8.95,[66,300,'p',-10]],[9.15,[90,350,'p',10]],[10.85,[70,350,'p',10]],[11.05,[62,196,'p',-60],'back'],[11.45,[62,196,'p',-60]],[11.6,[-40,70,'o',-40],'out'],[11.85,[80,300,'p',0]],[12.1,[84,262,'p',0]],[12.75,[84,236,'p',0]],[12.86,[14,46,'o',-22],'out'],[13.4,[4,40,'o',-22]],[13.85,[88,352,'p',20]]]),
   d=k(t,[[a,[234,300,'p',10]],[8.95,[234,300,'p',10]],[9.15,[214,350,'p',-10]],[10.32,[230,350,'p',-10]],[10.5,[244,190,'p',60],'back'],[10.82,[244,190,'p',60]],[10.97,[346,62,'o',40],'out'],[11.25,[232,345,'p',0]],[11.85,[222,300,'p',0]],[12.1,[218,262,'p',0]],[12.75,[218,236,'p',0]],[12.86,[288,40,'o',22],'out'],[13.4,[298,34,'o',22]],[13.85,[214,352,'p',-20]]]);
  if(ch){g[0]+=Math.sin(t*17)*26;g[1]-=Math.max(0,Math.cos(t*17))*52;d[0]+=Math.cos(t*17)*26;d[1]-=Math.max(0,-Math.cos(t*17))*52;}
  const ta=k(t,[[13.7,0],[14.1,1]]);
  perso('elle',{x:540+k(t,[[10.36,0],[10.5,-120,'out'],[10.85,-120],[11.05,120,'out'],[11.5,120],[11.75,0]]),y:1830+ta*40,s:4.3,sy:1-ta*.02,t,v,parle:rage>.3?Math.max(parle('elle'),.75+Math.sin(t*50)*.15):parle('elle'),ko:ko('elle'),tr:ch*9+(t<9?Math.sin(t*3)*2:0)+(rage?Math.sin(t*60)*2.5*rage:0)+k(t,[[10.4,0],[10.5,9],[10.78,9],[10.9,-4],[11.05,-9],[11.45,-9],[11.6,0],[13.7,0],[14.1,-7]]),
   dx:ch*9+k(t,[[10.4,0],[10.5,7],[10.8,7],[11.05,-7],[11.45,-7],[11.7,0]]),dy:k(t,[[a,3],[9,3],[9.2,6],[10.3,6],[10.5,-1],[11.8,2],[12.7,3],[12.8,-4],[13.7,-4],[14.1,7]]),lx:ch+k(t,[[10.4,0],[10.5,1],[10.8,1],[11.05,-1],[11.45,-1],[11.7,0]]),ly:k(t,[[a,.9],[9,.9],[9.2,1],[10.3,1],[10.45,-.2],[11.7,.6],[12.7,1],[12.8,0],[14,1]]),
   ty:k(t,[[12.7,0],[12.8,-9,'out'],[13.6,-9],[14,8]]),ts:rage?1.06:1,ch:rage?Math.sin(t*50)*7:ch*-9,g,d,
   tenu:()=>{ /* le planning qu'elle tient, puis la feuille « final 2 » */
     if(t<9.05){const n=t<7.0?3:t<7.12?90+Math.floor(t*30):t<8.1?11:t<8.75&&Math.floor(t*12)%2?90+Math.floor(t*14):21,p=1+.13*(saut(t,7,.3)+saut(t,8.1,.3)+saut(t,8.42,.3));feuille(150,292+Math.sin(t*40)*(t>7&&t<7.25||t>8.1&&t<8.8?2.5:0),k(t,[[a,-3],[7,2],[8.1,-5],[8.45,5],[8.8,0]]),1.62*p,'',W,{cases:n});}
     if(t>11.85&&t<12.8)feuille(150,k(t,[[11.85,360],[12.15,274,'back'],[12.6,262],[12.8,420,'in']]),Math.sin(t*55)*k(t,[[12.1,0],[12.7,3]]),1.5,'final 2',R);
   },
   tenu2:()=>{if(t>10.36&&t<=10.86)feuille(k(t,[[10.36,226],[10.5,262,'back']]),k(t,[[10.36,360],[10.5,140,'back']]),9,1.15,'v2',C,{croix:cl((t-10.68)/.14)});
    if(t>10.92&&t<=11.48)feuille(k(t,[[10.92,80],[11.05,38,'back']]),k(t,[[10.92,360],[11.05,146,'back']]),-9,1.15,'final',Y,{croix:cl((t-11.3)/.14)});},
   fin:()=>{if(t>13.95){c.globalAlpha=cl((t-13.95)*3)*cl((14.7-t)*3);c.fillStyle=W;for(let i=0;i<3;i++){c.beginPath();c.arc(168+(t-13.95)*46+i*13,176-(t-13.95)*10-i*3,8+i*3+(t-13.95)*7,0,7);c.fill();}c.globalAlpha=1;}}});
  /* feuilles rejetées */
  if(t>10.86&&t<11.7){const u=t-10.86;feuille(902+u*1300,746-u*900+u*u*1500,9+u*600,4.94,'v2',C,{croix:1});}
  if(t>11.48&&t<12.3){const u=t-11.48;feuille(178-u*1300,772-u*900+u*u*1500,-9-u*600,4.94,'final',Y,{croix:1});}
  /* le tas devant elle */
  const tas=k(t,[[8.85,0],[9.2,1,'out'],[12.76,1],[12.8,0]]);
  if(tas>0)for(let i=0;i<13;i++){const X=60+i*82+hz(i)*40,q=ch?Math.sin(t*17+i*2)*26:0,Yy=lerp(2300,1800-(i%3)*66+hz(i+7)*50,tas);feuille(X+q,Yy-Math.max(0,q),(hz(i+4)-.5)*56+q*.5,3.1,L[i%6],[W,C,Y,W,R,W][(i*5)%6]);}
  /* tout s'envole */
  vole(1);
  if(t>9&&t<10.3)papiers(t,9,7,(i,u)=>{const q=u*1.6-i*.13;return q>0&&q<1?[lerp(i%2?1300:-220,540+(hz(i)-.5)*600,q),lerp(500+hz(i+2)*700,1750,q)-Math.sin(q*PI)*420,q*400*(i%2?-1:1),2.8,L[i%6]]:null;});
 });}
/* 4. Quelqu'un attend */
function s4(t){const a=14.95;fond('#C5CEEA');
 cam([k(t,[[a,560],[19.3,480]]),k(t,[[a,980],[19.3,930]]),k(t,[[a,1.04],[19.3,1.24,'lin']]),0],()=>{
  c.fillStyle='#B3BEE2';c.fillRect(-300,1500,1800,900);
  /* fenêtre */
  c.fillStyle='#DDE4F7';c.fillRect(640,190,330,430);trait('M640 190 L970 186 L972 620 L638 622 Z M805 188 L805 621 M639 400 L971 398',11);
  c.lineWidth=5;c.strokeStyle='rgba(255,255,255,.9)';for(let i=0;i<16;i++){const q=((t*1.1+hz(i))%1);const X=655+hz(i+4)*300;c.beginPath();c.moveTo(X,210+q*370);c.lineTo(X-6,238+q*370);c.stroke();}
  /* pendule */
  const s=Math.floor(t),tic=E.el(cl((t-s)/.35));rond(270,330,128,W,12);for(let i=0;i<12;i++){const g=i*PI/6;c.lineWidth=7;c.strokeStyle=I;c.beginPath();c.moveTo(270+Math.cos(g)*100,330+Math.sin(g)*100);c.lineTo(270+Math.cos(g)*112,330+Math.sin(g)*112);c.stroke();}
  const ai=(g,l,w,f=I)=>{c.lineWidth=w;c.strokeStyle=f;c.beginPath();c.moveTo(270,330);c.lineTo(270+Math.cos(g)*l,330+Math.sin(g)*l);c.stroke();};ai(-PI/2+(t-a)*.55,58,13);ai(-PI/2+(t-a)*3.2,84,10);ai(-PI/2+(s+tic)*PI/6,92,5,RO);rond(270,330,10,I,0);
  /* la chaise vide */
  trait('M800 1010 C800 960 1000 955 1004 1010 L1012 1420 L794 1424 Z',12,I,'#8F9FD6');trait('M850 1080 L850 1400 M905 1076 L905 1400 M960 1080 L960 1400',10);
  /* elle */
  const v=visage(t,[[0,'sourire'],[16.55,'espoir'],[17.75,'neutre'],[18.05,'triste']],.35);
  perso('mamie',{x:345,y:1700,s:3.8,t,gr:.4,v,parle:parle('mamie')*.8,ko:ko('mamie'),cl:t>17.35&&t<17.5?.1:t>15.6&&t<15.72?.1:1,dx:k(t,[[a,4],[16.5,4],[16.7,10,'out'],[17.8,10],[18.5,1]]),lx:k(t,[[a,.2],[16.5,.2],[16.65,1],[17.8,1],[18.4,0]]),ly:k(t,[[16.65,-.2],[17.8,-.1],[18.4,1]]),dy:k(t,[[17.8,0],[18.6,7]]),tr:k(t,[[a,-3],[16.5,-3],[16.75,7,'back'],[17.8,6],[18.7,-8]]),ty:k(t,[[16.5,0],[16.7,-6,'back'],[17.8,-6],[18.7,7]]),sy:k(t,[[16.5,1],[16.75,1.015],[17.8,1.015],[18.7,.985]]),
   g:[112,352,'p',10],d:[k(t,[[a,188],[16.6,188],[16.9,252],[17.8,252],[18.6,186]]),k(t,[[a,352],[16.6,352],[16.9,318],[17.8,318],[18.6,352]]),'p',-10]});
  /* la table et les deux tasses */
  trait('M-80 1560 L1180 1548 L1180 1660 L-80 1672 Z',12,I,W);c.fillStyle='#8F9FD6';c.fillRect(-80,1672,1260,700);
  const tasse=(x,f,vap)=>{G(()=>{trait('M-52 -78 L52 -78 L44 -10 C42 2 34 4 24 4 L-24 4 C-36 4 -42 0 -44 -12 Z',10,I,f);trait('M50 -62 C92 -70 90 -14 45 -20',10);if(vap>0){c.globalAlpha=vap;for(const X of[-20,16]){const p=[];for(let i=0;i<6;i++)p.push([X+Math.sin(i*1.4+t*3+X)*11,-98-i*20]);c.lineWidth=8;c.strokeStyle=W;c.stroke(lisse(p));}c.globalAlpha=1;}},x,1572,0,1.25);};
  tasse(520,Y,k(t,[[a,1],[18.4,0]]));tasse(800,R,k(t,[[a,1],[17.6,0]]));
  /* une feuille retombe */
  const u=t-15.0;if(u<3.2)feuille(930-u*110+Math.sin(u*2.6)*120,-120+u*560,Math.sin(u*2.6)*30,2.1,'final 2',R,{sx:Math.cos(u*1.7)*.4+.6});
 });
 /* la feuille qui couvre l'écran ouvre la scène */
 const q=cl((t-a)/.42);if(q<1){feuille(540+q*300,lerp(960,3300,E.in(q)),-6+q*24,30,'',W);}}
/* 5. On bricole, on rattrape, on s'énerve */
function s5(t){
 if(t<20.27){const a=19.3;fond(Y);cam([540,960,punch(t,a,.3,.28)*k(t,[[a,1],[20.27,1.08]]),-4],()=>perso('turban',{x:540,y:1840,s:4.4,t,v:V.effort,tr:Math.sin(t*16)*5,dy:4,ly:1,lx:Math.sin(t*16)*.6,g:[74+Math.sin(t*16)*5,304,'p',-10],d:[232,k(t,[[a,300],[19.55,232],[19.75,318,'out'],[19.92,232],[20.12,322,'out']]),'p',10],
   tenu:()=>{feuille(118,300,-9,1.35,'v1');feuille(188,302,8,1.35,'v2',C);for(const[X,Z,r,d]of[[150,272,-24,19.72],[154,322,18,20.08]])if(t>d)G(()=>{c.fillStyle=LI;c.fillRect(-46,-11,92*cl((t-d)/.08),22);c.lineWidth=3;c.strokeStyle=I;c.strokeRect(-46,-11,92*cl((t-d)/.08),22);},X,Z,r);}}));return;}
 if(t<20.93){const a=20.27;fond(VE);cam([540,960,punch(t,a,.3,.25)*k(t,[[a,1],[20.93,1.06]]),4],()=>{const u=t-a;perso('cuis',{x:540+Math.sin(u*14)*70,y:1850,s:4.2,t,r:Math.sin(u*14)*8,v:visage(t,[[0,'surpris'],[20.6,'fige']]),tr:Math.sin(u*14+1)*10,ly:-1,lx:Math.sin(u*14),dy:-5,g:[-6+Math.sin(u*14)*22,120,'o',-25],d:[306+Math.sin(u*14)*22,104,'o',25]});
   for(let i=0;i<9;i++){const X=120+i*105+Math.sin(u*9+i)*50,q=(u*1.35+hz(i)*.8)%1.1;feuille(X,-150+q*1500,Math.sin(u*8+i)*50,3.1,L[i%6],[W,Y,C,W,R,W][i%6]);}});return;}
 if(t<21.62){const a=20.93;fond(R);cam([540+secoue(t,9)[0],900+secoue(t,9)[1],punch(t,a,.35,.22)*k(t,[[a,1.05],[21.62,1.22]]),-3],()=>{eclats(540,640,330,520,5,215,325,15,RO,t*26);perso('boucles',{x:540,y:1830,s:4.5,t,v:V.crie,parle:.6+.4*parle('boucles'),tr:Math.sin(t*46)*3,ts:1.04,ly:0,ch:Math.sin(t*46)*6,g:[104,134,'p',-60],d:[198,130,'p',60]});});return;}
 /* chacun tire de son côté */
 const a=21.62,sr=k(t,[[a,0],[23.3,.35],[24.05,.5],[24.35,1,'out'],[25.3,1]]),nuit=k(t,[[23.4,0],[24.3,1]]);fond(LI);c.globalAlpha=nuit;c.fillStyle=NU;c.fillRect(0,0,1080,1920);c.globalAlpha=1;
 const u=RT-26.3,pc=parle('cost'),pr=parle('raides'),ti=Math.sin(u*6.3)*.75+Math.sin(u*2.3)*.5+(pr-pc)*.5,cx=540+ti*58*(1-nuit*.75),Y0=1500,sh=secoue(RT,k(t,[[23.2,0],[24.1,6],[24.35,20],[25.3,4]]));
 const vc=RT<28.9?['crie','effort']:RT<30.6?['agace','crie']:['effort','effort'];
 cam([lerp(540,cx,nuit)+sh[0],k(t,[[a,960],[23.2,980],[24.3,Y0]])+sh[1],punch(t,a,.2)*k(t,[[a,1],[23.2,1.06],[24.3,2.35,'io'],[25.3,2.75]]),ti*2],()=>{
  if(nuit<1)perso('elle',{x:540,y:1400,s:3.1,t:RT,v:V[RT<27.3?'inquiet':RT<30?'fige':'crie'],dx:-ti*9,lx:cl(RT<28.9?-1:RT<30.6?1:-ti*2,-1,1),ly:.5,tr:ti*7,g:[2,180+ti*14,'o',-14],d:[298,180-ti*14,'o',14]});c.globalAlpha=nuit;c.fillStyle=NU;c.fillRect(-1500,-1500,4000,5000);c.globalAlpha=1;
  const p=(n,m,v,pa,q)=>perso(n,{x:m?905:175,y:2040,s:3.7,m,t:RT,gr:m,r:(m?1:-1)*(7+(m?-1:1)*ti*8),v:V[v],parle:pa,ko:ko(q),dx:8,lx:1,ly:pa>.1?-.1:.2,tr:2+Math.sin(u*15+m)*3+pa*5,g:[200,252,'p',0,72],d:[250,254,'p',180,58,-1],dev:'gd'});
  const mg=[175+(196-150)*3.7,905-(196-150)*3.7],r=lerp(170,62,sr);
  p('cost',0,vc[0],pc,'cost');p('raides',1,vc[1],pr,'raides');
  const w=lerp(15,12,nuit),yb=(m)=>Y0+16;
  fil([[mg[0]+40,yb()],[(mg[0]+cx)/2,Y0+4],[cx,Y0]],w);fil([[cx,Y0],[(mg[1]+cx)/2,Y0+4],[mg[1]-40,yb()]],w);
  G(()=>noeud(0,0,r,{w:lerp(13,9,sr),n:27,sans:1,fond:W}),cx,Y0,ti*8);
  if(sr>.4)eclats(cx,Y0,r+34+Math.sin(RT*40)*6,r+34+lerp(10,70,sr),12,14,344,9,Y);
 });}
/* 6. Le soir, il rentre avec vous */
function s6(t){const a=25.35;fond(NU);cam([560,k(t,[[a,960],[29.9,1010]]),k(t,[[a,1.08],[29.9,1.26,'lin']]),0],()=>{
  for(let i=0;i<26;i++){c.globalAlpha=.35+.65*Math.abs(Math.sin(t*1.3+i*2));rond(hz(i)*1180-50,hz(i+40)*560-40,3+hz(i+8)*5,W,0);}c.globalAlpha=1;
  rond(850,250,110,Y,0);rond(805,215,98,NU,0);
  /* tête de lit, oreillers */
  trait('M-60 1000 C-60 700 200 640 540 640 C880 640 1140 700 1140 1000 L1140 2200 L-60 2200 Z',12,I,'#2B3F86');
  trait('M30 1010 C10 850 80 790 280 800 C500 790 560 830 556 1000 C560 1190 500 1230 290 1226 C90 1232 40 1180 30 1010 Z',11,I,'#DDE4F7');
  trait('M590 1010 C574 850 640 800 820 804 C1010 796 1060 850 1054 1010 C1060 1180 1000 1226 820 1222 C640 1226 596 1180 590 1010 Z',11,I,'#DDE4F7');
  const v=visage(t,[[0,'las'],[25.7,'tendre'],[27.05,'surpris'],[27.5,'fige'],[28.5,'las'],[29.0,'triste']],.18);
  perso('elle',{x:350,y:1920,s:3.7,t,parle:parle('elle')*.75,ko:ko('elle'),v:t>25.6&&t<27?{...v,oe:-.0+.05,bh:2,bb:2.4,bc:2,ro:0}:v,dx:k(t,[[26.9,0],[27.15,9,'out'],[28.4,9],[28.8,0]]),lx:k(t,[[26.9,0],[27.1,1],[28.4,1],[28.8,0]]),ly:k(t,[[28.4,0],[28.8,-.9]]),tr:k(t,[[a,0],[26.9,0],[27.15,8,'back'],[28.4,8],[29,-3]]),g:[84,262,'p',-6],d:[218,262,'p',6]});
  /* le nœud roule jusqu'à l'oreiller */
  const x=k(t,[[26.45,1330],[27.45,800,'out']]),y=k(t,[[26.45,1080],[27.45,1010]])-saut(t,26.7,.45)*110-saut(t,27.1,.3)*30,ro=(800-x)/150,re=1+.035*Math.sin(t*2.4);
  if(t>26.4)G(()=>noeud(0,0,172*re,{n:27,w:13,sans:1,fond:'#26408F'}),x,y,-ro*57);
  /* le fil les relie */
  if(t>27.5){const q=E.io(cl((t-27.5)/.9)),p=[[700,1080],[660,1190],[600,1255],[520,1262],[430+0,1260]];c.save();c.beginPath();c.rect(lerp(700,360,q),900,500,600);c.clip();fil(p,12);c.restore();}
  /* couverture */
  trait('M-60 1330 C200 1290 420 1340 620 1312 C800 1290 980 1330 1140 1300 L1140 2300 L-60 2300 Z',12,I,LI);trait('M-60 1420 C200 1380 420 1430 620 1402 C800 1380 980 1420 1140 1390',9);
  for(const g of[0,1])G(()=>ops(D.p.elle.main),g?596:104,1335,g?-70:70,g?-3.7:3.7,3.7);
 });}
/* 7. Joseph */
function s7(t){const a=29.75;fond(VE);
 if(t<36.55){cam([540,k(t,[[a,960],[33.3,960],[33.7,1000]]),punch(t,a,.12,.4)*k(t,[[a,1],[33.3,1.06],[33.6,1.0],[36.5,1.1]]),0],()=>{
   const non=t>35.15&&t<36.2?Math.sin((t-35.15)*15)*(1-cl((t-35.9)/.3)):0,kn=t>33.25;
   const v=visage(t,[[0,'grand'],[31.2,'sourire'],[33.35,'surpris'],[33.75,'malin'],[34.95,'neutre'],[35.2,'sourire'],[35.35,'tendre'],[36.2,'malin']],.18);
   const tb=k(t,[[33.42,-250],[33.62,300,'in']])-saut(t,33.62,.28)*40,ec=k(t,[[34.95,0],[35.15,1,'out'],[35.5,1],[35.8,0]]);
   const g=k(t,[[a,[62,372,'p',null]],[31.3,[62,372,'p',null]],[31.6,[52,196,'o',-10],'back'],[33.2,[52,196,'o',-10]],[33.5,[84,316,'p',-8]],[36.6,[84,316,'p',-8]]]),d=k(t,[[a,[240,128,'o',8]],[31.15,[240,128,'o',8]],[31.5,[240,360,'p',null]],[32.05,[240,360,'p',null]],[32.3,[238,196,'o',10],'back'],[33.2,[238,196,'o',10]],[33.5,[218,316,'p',8]],[36.6,[218,316,'p',8]]]);
   if(t<31.3){d[0]+=Math.sin(t*13)*15;d[3]=8+Math.sin(t*13)*16;}if(kn){g[0]-=ec*16;d[0]+=ec*16;}
   perso('jo',{x:540,y:lerp(2900,1840,arrive(t,a,.5))-saut(t,33.6,.3)*-22,s:4.3,t,v,parle:t>30&&t<36.1?parle('jo'):0,ko:ko('jo'),tr:Math.sin(t*2.2)*3+non*4+k(t,[[33.7,0],[34.1,6],[34.9,6],[35.1,0]]),dx:non*11+k(t,[[31.4,0],[31.6,-7],[32.1,-7],[32.35,7],[33.1,7],[33.3,0]]),lx:k(t,[[31.4,0],[31.6,-1],[32.1,-1],[32.3,1],[33.1,1],[33.3,0]]),ly:k(t,[[33.1,0],[33.35,-1],[33.6,1],[34.2,1],[34.45,0]]),dy:k(t,[[33.2,0],[33.35,-4],[33.65,5],[34.2,5],[34.45,0]]),g,d,
    tenu:()=>{if(kn)noeud(150,tb,46+ec*-6,{t,n:25,w:4.4,sans:1,fond:W});},
    fin:()=>{const h=(d,x,y,f)=>{const u=E.back(cl((t-d)/.3))*(1-cl((t-33.15)/.15));if(u>.01)G(f,x,y+Math.sin(t*4+x)*4,0,Math.max(.01,u));};
      h(31.65,54,128,()=>coeur(0,0,1.25));h(32.4,232,126,()=>{trait('M-36 -18 C-20 -26 -8 -24 0 -16 C8 -24 20 -26 36 -18 L36 24 C20 16 8 18 0 26 C-8 18 -20 16 -36 24 Z',3.2,I,W);trait('M0 -16 L0 26 M-27 -8 C-20 -11 -14 -11 -8 -8 M-27 4 C-20 1 -14 1 -8 4 M9 -8 C15 -11 21 -11 27 -8 M9 4 C15 1 21 1 27 4',2.6,B);});}});
  });return;}
 /* je m'assois avec vous */
 const b=36.55,pz=k(t,[[b,1.02],[37.8,1],[38.9,1.17,'io'],[40.6,1.24]]);
 cam([540,k(t,[[37.8,960],[38.9,1090]]),pz*punch(t,b,.1),0],()=>{
  const as=k(t,[[b,-420],[36.95,0,'in'],[37.1,26,'out'],[37.3,0]]),so=saut(t,36.95,.3),co=t>37.85&&t<38.6,bo=t>38.65,tir=E.back(cl((t-38.62)/.2));
  perso('jo',{x:235,y:1800+as,s:3.3,sy:1-so*.04,t:t+1,v:visage(t,[[0,'sourire'],[37.8,'neutre'],[38.66,'surpris'],[38.95,'grand'],[39.3,'tendre'],[40.1,'grand']],.18),parle:parle('jo')*.9,ko:ko('jo'),
   dx:k(t,[[36.9,4],[37.05,9],[37.8,9],[38,6],[39.2,6],[39.35,10]]),lx:1,ly:k(t,[[37.8,0],[38,1],[38.7,1],[38.9,0],[40.0,0],[40.1,1]]),dy:k(t,[[37.8,0],[38,6],[38.7,6],[38.9,0]]),tr:k(t,[[37,-4],[37.8,2],[38.2,10],[40.6,6]])+(co?Math.sin(t*6+1)*2:0),
   g:[70,366,'p',null],d:[k(t,[[37.1,238],[37.5,222]])+(co?Math.cos(t*10)*8:0),k(t,[[37.1,366],[37.5,352]]),'p',150,64]});
  const PX=(x)=>(x-845)/3.3+150,PY=(y)=>(y-1800)/3.3+392,ph=k(t,[[39.0,0],[39.35,1,'back']]),fx=lerp(585,592,tir),fy=lerp(1520,1330,tir);
  perso('elle',{x:845,y:1800-so*24,s:3.3,t,v:visage(t,[[0,'las'],[37.05,'surpris'],[37.3,'espoir'],[37.95,'neutre'],[38.62,'surpris'],[39.0,'joie'],[39.7,'grand'],[40.1,'joie']],.18),parle:parle('elle'),ko:ko('elle'),
   dx:k(t,[[b,-2],[37,-2],[37.2,-9,'out'],[37.8,-9],[38,-6],[39.5,-6],[39.65,-10],[40.0,-10],[40.1,-5]]),lx:k(t,[[37,-.2],[37.15,-1]]),ly:k(t,[[b,1],[37,1],[37.15,-.1],[37.8,-.1],[38,1],[39.5,1],[39.6,-.1],[40,-.1],[40.1,1]]),dy:k(t,[[b,5],[37,5],[37.2,0],[37.9,0],[38.1,6],[39.5,6],[39.6,0],[40,0],[40.1,5]]),tr:k(t,[[b,7],[37,7],[37.2,-3,'back'],[37.9,-3],[38.2,-10],[40.6,-8]])+(co?Math.sin(t*7)*2:0),ty:k(t,[[b,9],[37,9],[37.2,0],[38.6,0],[38.75,-7,'back'],[39.4,0]]),
   g:[62,372,'p'],d:[234,366,'p',null],sansg:t>=39,dev:'g'});
  /* le nœud entre eux, et le bout qui dépasse */
  const nx=540,ny=1590;G(()=>noeud(0,0,150,{t,n:27,w:12,sans:1,fond:W}),nx,ny,co?Math.sin(t*5)*16:0);
  if(bo){const w=Math.sin(t*22)*18*(1-cl((t-38.7)/1.2));fil([[560,1560],[626+w,1490],[566-w,1410],[fx+4,fy]],12);if(t<39.4){c.globalAlpha=1-cl((t-39.2)/.2);eclats(592,1318,56,100+Math.sin(t*26)*8,7,195,345,11,W);c.globalAlpha=1;}}
  /* sa main vient pincer le bout */
  if(t<39)G(()=>ops(D.p.elle.main),595,1690,-150,3.3);else{const q={...D.p.elle},h=[lerp(PX(595),PX(fx+14),ph),lerp(PY(1690),PY(fy+10),ph),'p',lerp(-150,185,ph),70];c.save();c.translate(845,1800);c.scale(3.3,3.3);c.translate(-150,-392);bras(q,-1,h);main(q,-1,h,0);c.restore();}
 });}
/* 8. Ça vient ! Le même fil devient l'outil */
function s8(t){const a=40.6;
 if(t<42.05){fond(VE);const u=t-a,de=k(t,[[40.7,0],[41.3,.35],[41.95,1,'io']]);cam([540,k(t,[[a,1090],[41.4,1030],[42.05,960]]),k(t,[[a,1.24],[41.3,1.08,'io'],[42.05,1.0]]),Math.sin(u*9)*1.5],()=>{
   const j=Math.abs(Math.sin(u*9))*26*cl((t-41.2)*3);
   const gx=k(t,[[a,78],[41.2,104],[41.9,84]]),gy=k(t,[[a,252],[41.2,40],[41.9,6]]);
   perso('jo',{x:235,y:1800-j*.8,s:3.3,t:t+1,v:visage(t,[[0,'grand'],[41.35,'rire']]),parle:parle('jo')*.8,ko:ko('jo'),dx:6,lx:.9,ly:.6,tr:6-Math.sin(u*9)*5,g:[k(t,[[41.2,70],[41.5,40]]),k(t,[[41.2,366],[41.5,110]]),t>41.3?'o':'p',null],d:[222,352,'p',150,64]});
   perso('elle',{x:845,y:1800-j,s:3.3,t,v:visage(t,[[0,'joie'],[41.35,'rire']]),dx:-5,lx:-.8,ly:.6,tr:4+Math.sin(u*9)*6,g:[gx,gy,'p',null,96],d:[258,k(t,[[41.2,360],[41.5,86]]),t>41.3?'o':'p',null],dev:'g'});
   const hx=845+(gx-150)*3.3,hy=1800-j+(gy-392)*3.3,r=lerp(150,30,de);
   const p=[];for(let i=0;i<=14;i++){const f=i/14;p.push([lerp(545,hx,f)+Math.sin(f*9+t*10)*lerp(10,120,de)*Math.sin(f*PI),lerp(1560,hy,f)+Math.cos(f*8+t*8)*lerp(6,110,de)*Math.sin(f*PI)]);}fil(p,13);
   if(de<.97)G(()=>noeud(0,0,r,{n:Math.round(lerp(27,9,de)),w:12,sans:1,fond:W}),540,1590,-u*u*700);
   if(t>41.3)eclats(540,820,420,640,14,0,336,12,Y);
  });return;}
 if(t<44.42){ /* le fil dessine le planning */
  fond(BP);const u=t-42.05;cam([540,960,k(t,[[42.05,1.25],[42.6,1,'out'],[44,1.04],[44.42,.8,'in']]),k(t,[[42.05,-5],[42.7,0,'out']])],()=>{
   const x=85,y=380,w=910,h=1120,pt=[[-60,y+h*.6],[x,y+h*.6],[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y+h*.6]],tr=[[[x,y+190],[x+w,y+190]],[[x+w/3,y+190],[x+w/3,y+h]],[[x+2*w/3,y+190],[x+2*w/3,y+h]],[[x,y+500],[x+w,y+500]],[[x,y+810],[x+w,y+810]]];
   const f=cl((t-42.45)/.25);if(f>0){c.globalAlpha=f;c.fillStyle=W;c.fillRect(x,y,w,h);c.fillStyle=C;c.fillRect(x,y,w,190);c.globalAlpha=1;}
   const cs=[R,Y,VE,LI,R,Y,VE,Y,LI],qui=['boucles','casq','mamie','cuis','jeune','cost','queue','turban','raides'];for(let i=0;i<9;i++){const d=43.05+[0,4,8,2,6,1,5,7,3][i]*.075,q=E.back(cl((t-d)/.28));if(q>0){const X=x+w/6+(i%3)*w/3,Z=y+190+155+Math.floor(i/3)*310;G(()=>{c.beginPath();c.roundRect(-128,-128,256,256,28);c.fillStyle=cs[i];c.fill();c.save();c.beginPath();c.roundRect(-128,-142,256,270,28);c.clip();perso(qui[i],{x:0,y:342,s:1.44,t:t+i,gr:i,v:V[i%2?'grand':'rire'],tr:Math.sin(t*5+i)*5});c.restore();},X,Z,(1-q)*-20,Math.max(.01,q));}}
   const trace=(L,u,w=17)=>{if(u<=0)return null;let T=0;const l=[];for(let i=1;i<L.length;i++){const d=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);l.push(d);T+=d;}let r=T*cl(u);const q=new Path2D();q.moveTo(...L[0]);let e=L[0];for(let i=0;i<l.length&&r>0;i++){const v=Math.min(1,r/l[i]);e=[lerp(L[i][0],L[i+1][0],v),lerp(L[i][1],L[i+1][1],v)];q.lineTo(...e);r-=l[i];}c.lineWidth=w+12;c.strokeStyle=W;c.stroke(q);c.lineWidth=w;c.strokeStyle=B;c.stroke(q);return cl(u)<1?e:null;};
   tr.forEach((l,i)=>{trace(l,E.io(cl((t-42.72-i*.07)/.3)),12);});trace(pt,E.io(cl((u+.12)/.95)));
   const q=cl((t-42.95)/.2);if(q>0){c.lineWidth=22;c.strokeStyle=B;c.beginPath();c.moveTo(x+60,y+72);c.lineTo(x+60+420*q,y+70);c.moveTo(x+60,y+128);c.lineTo(x+60+230*q,y+126);c.stroke();}
  });return;}
 /* un planning. Le bon ! */
 const b=44.42;fond(C);cam([540,k(t,[[b,960],[45.3,940]]),punch(t,b,.25,.3)*k(t,[[b,1],[45.35,1],[45.5,1.12,'out'],[46.7,1.04]]),0],()=>{
  const j=saut(t,45.5,.4)*60;if(t>45.5){c.save();for(let i=0;i<34;i++){const u=t-45.5,g=hz(i)*2*PI,sp=600+hz(i+2)*900,X=540+Math.cos(g)*sp*Math.min(u,1)*(1.3-u*.4),Z=1000+Math.sin(g)*sp*u+700*u*u;G(()=>{c.fillStyle=[Y,R,LI,VE,W,B][i%6];c.fillRect(-16,-9,32,18);},X,Z,u*600*(hz(i+5)-.5)+i*30);}c.restore();}
  perso('elle',{x:540,y:1840-j,s:4.2,t,parle:parle('elle'),ko:ko('elle'),v:visage(t,[[0,'grand'],[44.75,'sourire'],[45.45,'joie'],[45.95,'rire'],[46.5,'grand']],.14),tr:Math.sin(t*5)*4+k(t,[[b,0],[44.9,7],[45.4,7],[45.6,-4],[46.7,3]]),dy:k(t,[[b,5],[45.35,5],[45.5,-4]]),ly:k(t,[[b,1],[45.35,1],[45.45,0]]),ty:-saut(t,45.5,.4)*5,g:[58,k(t,[[b,300],[46.5,300],[46.75,330]]),'p',-10],d:[242,k(t,[[b,300],[46.5,300],[46.75,330]]),'p',10],
   tenu:()=>{const s=E.back(cl((t-b)/.3)),y=k(t,[[46.5,296],[46.75,326]]);G(()=>{outil();const q=E.back(cl((t-45.42)/.22));if(q>0)G(()=>{rond(0,0,33,VE,4);trait('M-15 1 L-4 13 L17 -12',8,W);},64,-52,-8,Math.max(.01,q));},150,y,Math.sin(t*5)*1.5,lerp(1.6,1.12,s));}});
 });}
function outil(){trait('M-82 -58 L80 -60 L83 60 L-84 62 Z',0,B,W);c.fillStyle=C;c.fillRect(-81,-58,162,24);const cs=[R,Y,VE,LI,0,R,Y,VE,LI];for(let i=0;i<9;i++)if(cs[i]){c.fillStyle=cs[i];c.beginPath();c.roundRect(-74+(i%3)*54,-28+Math.floor(i/3)*31,42,22,4);c.fill();}
 const q='M-82 -58 L80 -60 L83 60 L-84 62 Z M-82 -33 L81 -35 M-83 -1 L82 -2 M-83 30 L82 29 M-28 -34 L-28 61 M26 -34 L27 60';c.lineWidth=9;c.strokeStyle=W;c.stroke(p2(q));c.lineWidth=5;c.strokeStyle=B;c.stroke(p2(q));}
/* 9. Vous retrouvez les gens (temps réel) */
function s9(){const t=RT,a=57.8;fond(Y);const hug=k(t,[[63.35,0],[63.75,1,'back']]);
 const hb=p=>Math.abs(Math.sin((t-64)*5.2+p))*18*cl((t-63.9)*2);
 cam([k(t,[[a,540],[59.9,540],[60.3,600],[63.3,620],[64.4,540]]),k(t,[[a,960],[59.9,960],[60.3,1000],[63.3,1010],[64.6,950]]),punch(t,a,.1)*k(t,[[a,1.05],[59.8,1.1],[60.3,1.22,'io'],[63.3,1.32,'lin'],[64.3,.98,'io'],[66.8,1.04]]),0],()=>{
  c.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<14;i++){const g=i/14*2*PI+t*.12;c.beginPath();c.moveTo(540,900);c.lineTo(540+Math.cos(g)*1900,900+Math.sin(g)*1900);c.lineTo(540+Math.cos(g+.22)*1900,900+Math.sin(g+.22)*1900);c.fill();}
  for(let i=0;i<14;i++){const d=63.7+i*.2,u=t-d;if(u>0&&u<2.4)dec(()=>coeur(540+(hz(i)-.5)*980+Math.sin(u*3+i)*30,760-u*430,(1.4+hz(i+3)*1.7)*E.back(cl(u/.3)),[RO,R,W,LI][i%4],Math.sin(u*3+i)*14),1-cl((u-1.8)/.6));}
  const P2=[['queue',545,1000,2.5,64.75,0,'grand'],['cost',215,1090,2.6,64.5,-1,'rire'],['raides',885,1090,2.6,64.6,1,'grand'],['jeune',60,1390,2.8,64.2,-1,'rire'],['cuis',1030,1390,2.8,64.3,1,'rire']];
  for(const[n,x,y,s,d,co,v]of P2){const u=arrive(t,d,.5);if(t>d){const L=[k(t,[[d,60],[d+.5,16]]),k(t,[[d,330],[d+.5,96]])+Math.sin(t*9+x)*10,'o'],Q=[284,k(t,[[d,330],[d+.5,96]])+Math.cos(t*9+x)*10,'o'];perso(n,{x:lerp(x+co*700,x,co?u:1),y:lerp(co?y:y+1200,y,u)-hb(x),s,t,gr:x,v:V[v],tr:-co*6+Math.sin(t*5+x)*5,dx:-co*7,lx:-co,ly:.4,g:co<=0?L:[62,360],d:co>=0?Q:[238,360]});}}
  const bo=arrive(t,63.9,.5),ca=arrive(t,64.05,.5);
  if(t>64.05)perso('casq',{x:lerp(1800,925,ca),y:1700-hb(2),s:3.1,t,gr:3,v:V.rire,tr:-5+Math.sin(t*5.5)*4,dx:-7,lx:-1,g:[70,350],d:[270,90+Math.sin(t*9)*9,'o']});
  if(t>63.9)perso('boucles',{x:lerp(-700,165,bo),y:1780-hb(1),s:3.2,t,gr:1,v:visage(t,[[0,'grand'],[64.4,'rire']]),tr:8+Math.sin(t*5)*4,dx:8,lx:1,g:[24,100+Math.sin(t*9+1)*9,'o'],d:[230,300,'p']});
  perso('elle',{x:k(t,[[59.7,540],[60.2,400,'out'],[63.3,400],[63.7,440],[64.6,520]]),y:1830-hb(0)*.8,s:k(t,[[59.7,4.1],[60.2,3.7]]),t,v:visage(t,[[a,'grand'],[58.7,'espoir'],[60.05,'surpris'],[60.6,'espoir'],[61.6,'tendre'],[62.4,'joie'],[63.4,'tendre'],[64.7,'rire']],.18),parle:parle('elle'),ko:ko('elle'),
    tr:Math.sin(t*2.5)*2+k(t,[[60,0],[60.25,6,'back'],[61.6,8],[63.3,4],[63.7,12],[64.8,3]]),dx:k(t,[[a,0],[58.4,0],[58.7,-7],[59.1,-7],[59.4,7],[59.8,7],[60.1,10,'out'],[64.4,10],[64.8,-6],[65.6,-6],[65.9,6]]),lx:k(t,[[58.4,0],[58.6,-1],[59.1,-1],[59.3,1],[64.4,1],[64.7,-1],[65.6,-1],[65.8,.7]]),ly:k(t,[[59.9,0],[60.1,.6],[64.4,.5],[64.7,0]]),dy:k(t,[[59.9,0],[60.2,4],[64.4,4],[64.7,0]]),
    g:[k(t,[[58.5,66],[63.3,66],[64.4,4,'back']]),k(t,[[a,340],[63.3,366],[64.4,250,'back']]),'p',null,92],
    d:[k(t,[[a,234],[61.9,236],[62.2,262,'back'],[63.3,250],[63.7,322,'back']]),k(t,[[a,340],[61.9,366],[62.2,196,'back'],[63.3,190],[63.7,262,'back']]),t>62&&t<63.4?'o':'p',t>62&&t<63.4?20:null,92],
    tenu:()=>{if(t<59.2)G(()=>outil(),150,k(t,[[a,320],[58.5,330],[59.2,620,'in']]),0,1.12);}});
  /* elle revient, et cette fois on a le temps */
  const mx=k(t,[[59.75,1700],[60.15,850,'out'],[63.3,840],[63.7,770],[64.6,830]]);
  if(t>59.7)perso('mamie',{x:mx,y:1960-hb(.7)*.7-saut(t,63.0,.4)*50,s:3.6,t,gr:5,v:visage(t,[[0,'espoir'],[61.9,'fige'],[62.7,'joie'],[63.5,'tendre'],[64.9,'rire']],.22),parle:parle('mamie'),ko:ko('mamie'),tr:k(t,[[59.8,-10],[61.5,-6],[61.8,-9],[63.3,-6],[63.7,-14],[64.8,-8]])+Math.sin(t*2.5)*2,dx:-8,lx:-.9,ly:k(t,[[63.3,-.5],[64,-.2]]),dy:-3,
    g:[k(t,[[59.8,40],[60.1,14],[62.6,70],[63.3,60],[63.7,16]])+(t<61?Math.max(0,Math.sin(t*17))*-12:0),k(t,[[59.8,280],[60.1,268],[61.7,272],[62.0,320],[63.3,300],[63.7,262]]),t<61.7?'o':'p',t<61.7?-62:20],d:[k(t,[[62.6,226],[62.9,236],[63.7,150]]),k(t,[[62.6,352],[62.9,300],[63.7,316]]),'p',null]});
 });}
/* 10. C'est quoi, votre nœud ? */
function s10(t){const a=50.65;fond(C);cam([540,k(t,[[a,960],[51.3,960],[52.4,990]]),punch(t,a,.15)*k(t,[[a,1],[51.3,1],[52.2,1.05]]),0],()=>{
  const v=visage(t,[[0,'sourire'],[50.95,'malin'],[51.7,'sourire'],[52.55,'grand'],[53.3,'malin'],[53.9,'grand']],.2),av=k(t,[[51.35,0],[52.0,1,'back']]);
  perso('jo',{x:540,y:lerp(2700,2010,arrive(t,a,.4)),s:4.15+av*.1,t,v,parle:t<52.75?parle('jo'):0,ko:ko('jo'),tr:k(t,[[a,0],[51.0,-6,'back'],[51.6,-6],[52.1,6],[53.2,6],[53.6,-3]]),dx:k(t,[[a,0],[51,-4],[51.6,-4],[52,3]]),lx:0,ly:k(t,[[a,.8],[51,.8],[51.3,0]]),cl:t>53.25&&t<53.42?.08:1,g:[k(t,[[a,96],[52.0,86]]),k(t,[[a,322],[52,302]]),'p',-8],d:[k(t,[[a,206],[52,216]]),k(t,[[a,322],[52,302]]),'p',8],
   tenu:()=>G(()=>noeud(0,0,46+av*5,{t,n:25,w:4.4,sans:1,fond:W}),150,k(t,[[a,304],[52,284]])+Math.sin(t*3)*2,Math.sin(t*2)*5)});
 });
 const q=arrive(t,52.45,.4);if(t>52.45){c.save();c.globalAlpha=cl((t-52.45)/.12);G(()=>{c.font='100px "Young Serif"';c.textAlign='center';c.fillStyle=I;c.fillText('joseph-beurier.fr',0,0);},540,262,0,lerp(.7,1,q));c.restore();
  const f=E.io(cl((t-52.75)/.8)),p=new Path2D();for(let i=0;i<=80*f;i++){const g=(-200+i/80*385)*PI/180,x=540+Math.cos(g)*(478+i*.12),y=232+Math.sin(g)*(108+i*.14);i?p.lineTo(x,y):p.moveTo(x,y);}if(f>0){c.lineWidth=15;c.strokeStyle=B;c.stroke(p);}}}
const RE={s3:[[8.6,6.35],[9.39,7.0],[10.43,8.1],[10.75,8.42],[11.15,9.05],[12.95,10.3],[13.6,10.7],[13.95,10.9],[14.15,11.05],[14.75,11.3],[15.1,11.52],[15.4,11.85],[16.6,12.72],[16.75,12.85],[17.75,13.7],[19,14.95]],
 s4:[[19,14.95],[20.65,16.55],[22.9,17.7],[23.2,18.0],[24,19.3]],s5:[[24,19.3],[26.32,21.62],[30.7,23.2],[31,23.4],[31.75,24.05],[32.1,24.35],[33,25.35]],
 s6:[[33,25.35],[34.45,26.45],[35.45,27.45],[36,28.05],[37.6,28.5],[38.15,29.3],[38.6,29.75]],s7:[[38.6,29.75],[47.3,38.45],[48.1,38.62],[48.7,39.0],[49.6,39.4],[50.2,40.1],[50.75,40.6]],
 s8:[[50.75,40.6],[56.05,45.9],[57.4,46.4],[57.8,46.75]],s10:[[66.8,50.65],[70.8,54.65]]};
const SC=[[0,s1],[3.2,s2],[8.6,s3,RE.s3],[19,s4,RE.s4],[24,s5,RE.s5],[33,s6,RE.s6],[38.6,s7,RE.s7],[50.75,s8,RE.s8],[57.8,s9],[66.8,s10,RE.s10]];
const plan=(x,L)=>{if(!L)return x;for(let i=1;i<L.length;i++)if(x<=L[i][0]||i===L.length-1)return lerp(L[i-1][1],L[i][1],(x-L[i-1][0])/(L[i][0]-L[i-1][0]));};
function image(x){RT=x;let f=SC[0];for(const q of SC)if(x>=q[0]-1e-6)f=q;const t=plan(x,f[2]);c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.lineCap=c.lineJoin='round';f[1](t);c.setTransform(1,0,0,1,0,0);
 /* le nœud s'ouvre sur la lumière : passage de la nuit à Joseph */
 if(x>38.1&&x<38.6){const u=E.in((x-38.1)/.5);rond(842,960,u*1600,VE,0);fil([[842,960],[900,760],[820,520],[900,-50]],16);}
}
const prep3=async()=>{await pret();PA=await(await fetch('parole.json')).json();};
