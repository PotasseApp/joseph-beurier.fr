from base import *
JET=lambda y,w,c=EN,x=8:tx(x,y,w,7,'Ne pas jeter sur la voie publique.',c=c)
def pi(P_,k,mood,**o):
  return joseph(mood,'tient',objet='x',mains=2,dx=-5) if k=='jo' else gens(k,objet='',mood=mood,mains=2,**o)
COL_=P('M88 44 C76 30 96 22 84 6 M150 34 C140 18 162 12 152 -6 M210 44 C200 30 222 22 212 8 M60 78 L42 66 M240 78 L258 66',s='#E0432F',w=5)+O(126,152,8,'#FF7F6B').replace(f'stroke="{I}"','stroke="none"')+O(175,152,8,'#FF7F6B').replace(f'stroke="{I}"','stroke="none"')
def outil(P_):
  q=lambda *a:[P_.p(*z) for z in a]
  fond=P_.g(F('M72 248 L230 246 L232 366 L70 368 Z',W)+re_(72,248,158,30,C)+re_(84,292,62,28,Y)+re_(156,291,62,28,'#4A5478')+re_(84,330,62,28,VE)+re_(156,329,62,28,R))
  c=q((40,316),(70,312),(72,248),(230,246),(232,366),(70,368),(71,278),(231,276),(231,312),(260,316))
  return fond,(lambda w,co=BL:f'<path d="M'+' L'.join(n1(a*K)+' '+n1(b*K) for a,b in c)+f'" fill="none" stroke="{co}" stroke-width="{n1(w*K)}"></path>'),c[0],c[-1]
sit=lambda k,x,y,w:Pose(x,y,w*300/480).g(re.sub(r'<path d="M0 392[^>]*></path>','',SIT[k]))
G='flyers'
# ---- F1 A5 de main en main
w,h=148,210
P4=[Pose(9,35,53),Pose(84,35,53),Pose(9,117,53),Pose(84,117,53)]
A4=[pi(P4[0],'accueil','pense',dx=5),pi(P4[1],'affaires','inquiet',dx=5),pi(P4[2],'planete','crie',dx=0,tilt=0),pi(P4[3],'jo','grand')]
y1=P4[0].p(0,312)[1];y2=P4[2].p(0,312)[1];cx=[p_.p(150,0)[0] for p_ in P4]
l1=[(-4,y1+3),P4[0].p(66,312)]+nd(cx[0],y1-1,12.5)+[P4[0].p(234,312),(74,y1+2),P4[1].p(66,312)]+nd(cx[1],y1-1,9.5)+[P4[1].p(234,312),(144,y1+1),(152,y1+3)]
l2=[(-4,y2+3),P4[2].p(66,312)]+nd(cx[2],y2-1,5)+[P4[2].p(234,312),(74,y2+2)]
fo,cad,o1,o2=outil(P4[3])
r=art(w,h,''.join(P_.g(a[0]) for P_,a in zip(P4,A4))+P4[2].g(COL_)+fl(l1,1.5,BL,W,1.8)+fl(l2+[o1],1.5,BL,W,1.8)+fo+cad(1.5)+fl([o2,(144,y2+2),(152,y2+3)],1.5)+''.join(P_.g(a[1]) for P_,a in zip(P4,A4)))
r+=ti(10,8,128,34,'Un sac de nœuds,<br>ça se dénoue',al='center',lh=1.04)
for P_,t_ in zip(P4,('Un nœud arrive.','On le passe au suivant.',"Quelqu'un s'énerve.",'On le dénoue ensemble.')):r+=tx(P_.x-8.5,P_.y+71,70,12.5,t_,al='center')
r+=tx(10,198.4,128,13,SITE,al='center',ex='font-weight: 700')
v=art(w,h,''.join(sit(k,x_,y_,56) for k,x_,y_ in(('ecoute',10,30),('montre',82,30),('essaie',10,102),('tourne',82,102)))+fl([(-4,76.4),(8,76.2),(40,76.8),(68,76),(100,76.8),(152,76)],1.5)+fl([(-4,148.2),(8,148.2),(40,148.8),(68,148),(100,148.8),(152,148)],1.5))
v+=ti(10,10,128,27,"Comment je m'y prends",al='center')
for x_,y_,a_,b_ in((10,79,"J'écoute","Tout le monde, pas seulement la personne qui m'a appelé."),(82,79,'Je montre',"Une première version, vite. C'est vous qui tranchez."),(10,151,'On essaie','Dans vos vraies journées. Je corrige, vous réessayez.'),(82,151,'Ça tourne sans moi',"L'outil est à vous, avec une notice et une formation.")):v+=ti(x_,y_,60,14,a_,tag='h2')+tx(x_,y_+6.4,57,10,b_,lh=1.32)
v+=f'<div style="position: absolute; left: 0; top: {n1(174*PX)}px; width: 100%; height: {n1(36*PX)}px; background: {JA}"></div>'+tx(10,179.5,96,12.5,'<strong>Le premier échange est gratuit.</strong>')+tx(10,186,98,10.5,f'{MAIL}<br>{SITE}<br>Joseph Beurier, {OU}',lh=1.4)+qr(114,179,24)+JET(203.6,70,x=10)
planche('F1-Main-recto','1. De main en main, recto (A5, 148 × 210 mm)',G,0,0,w,h,W,r);planche('F1-Main-verso','1. De main en main, verso',G,599,0,w,h,W,v)
# ---- F2 A5 jaune, le geant
p=Pose(6,43,136);co,ma=pi(p,'jo','pense');hy=p.p(0,312)[1]
r=art(w,h,p.g(co)+fl([(-4,hy-4),(14,hy+3),p.p(66,312)]+nd(74,hy-3,30)+[p.p(234,312),(136,hy+4),(152,hy-3)],2.6,BL,W,3)+p.g(ma))+ti(4,9,140,51,"C'est quoi,<br>votre nœud\u00a0?",al='center',lh=1,ex='white-space: nowrap; ')
v=art(w,h,sit('seule',8,32,56)+sit('versions',8,82,56)+sit('quivient',8,130,56)+fl([(-4,78.4),(6,78),(36,78.8),(64,78),(100,79),(152,78)],1.4)+fl([(-4,128.2),(6,128),(36,128.6),(64,128),(100,129),(152,128)],1.4)+fl([(-4,176.2),(6,176),(36,176.6),(64,176),(100,177),(152,176)],1.4))
v+=ti(10,10,128,25,'Les trois que je croise souvent',al='center')
for y_,a_,b_ in((42,'Tout passe par une seule personne',"Elle n'ose plus partir en vacances."),(93,'Il existe quatre versions du planning',"La bonne, c'est « final 2 ». Enfin, normalement."),(141,'Personne ne sait qui vient','Alors on cuisine pour cinquante, au cas où.')):v+=ti(74,y_,64,16.5,a_,tag='h2',lh=1.12)+tx(74,y_+14.6,62,11,b_)
v+=tx(10,181.5,100,12.5,'<strong>On cherche le bon bout ensemble.</strong>')+tx(10,188,98,10.5,f'{MAIL}<br>{SITE}',lh=1.4)+qr(114,180.5,23)+JET(203.6,70,x=10)
planche('F2-Question-recto','2. La question, recto (A5)',G,1278,0,w,h,JA,r);planche('F2-Question-verso','2. La question, verso',G,1877,0,w,h,W,v)
# ---- F3 A6 nuit
w,h=105,148
p=Pose(17,38,82);c=p.coeur()
r=art(w,h,moi_salut(p)+fl([(-4,116),(6,113),(16,117)]+[c[0]]+c[1:]+[(84,113),(92,121),(100,117),(109,120)],1.5),1)+ti(8,9,89,30,'Un sac de nœuds, ça se dénoue',W,al='center')
v=art(w,h,fl([(-4,117),(10,120)]+nd(26,113,9.5)+[(38,119),(52,115)]+boucle(62,117,4.6)+[(76,118),(92,115),(109,118)],1.5,JA))+ti(9,10,87,18,"J'aide les équipes et les bénévoles à démêler leur organisation.",W,lh=1.15)+tx(9,39,85,11,"Un planning que personne ne comprend, des listes en quatre versions, une déclaration qui fait peur : on regarde d'où ça vient, puis on construit ensemble l'outil qui va avec.",c=W,lh=1.42)+tx(9,72,64,10.4,f'<strong style="color: {JA}">Le premier échange est gratuit.</strong>',ex='white-space: nowrap; ')+tx(9,79,60,10.5,f'{MAIL}<br>{SITE}<br>{OU}',c=W,lh=1.45)+qr(73,73,23,NU)+tx(9,139.4,80,7,'Ne pas jeter sur la voie publique.',c=W)
planche('F3-Nuit-recto','3. La nuit, recto (A6, 105 × 148 mm)',G,0,960,w,h,NU,r);planche('F3-Nuit-verso','3. La nuit, verso',G,437,960,w,h,NU,v)
# ---- F4 long
w,h=99,210
p=Pose(13,3,68);c=p.coeur()
r=art(w,h,moi_salut(p)+fl(c+[(68,66),(84,70),(92,81),(93,100),(92,116),(80,121),(50,119),(18,122),(7,128),(6,144),(8,154),(22,157.6),(56,155),(84,158),(92.6,166),(91,176),(74,181),(40,178.6),(20,181),(11.5,186)]+ell(49.5,194.6,40,8.2,math.pi,1.03),1.6))
r+=ti(10,98,80,26,'Un sac de nœuds, ça se dénoue',lh=1.05)+tx(14,127.4,76,12.5,"Un planning que personne ne comprend, des listes en quatre versions, une déclaration qui fait peur.")+tx(10,162.4,76,12.5,"On regarde d'où ça vient.<br>L'outil, c'est après.")+tx(8,191,83,15,SITE,al='center',ex='font-weight: 700')
v=art(w,h,fl([(-4,55),(6,53.6)]+boucle(20,54.4,5)+[(34,54),(60,55.4),(103,53.6)],1.5)+fl([(-4,96),(8,97.6),(14,95)]+nd(22,92,8,9)+[(34,96),(60,97.4),(103,95.6)],1.5)+fl([(-4,141),(6,142),(12,139)]+nd(24,134.6,12.5)+[(38,140),(62,142.6),(103,140.6)],1.5))
v+=ti(9,9,82,24,'Du petit rangement au grand ménage',lh=1.06)
for y_,a_,b_ in((34,'Ranger','On garde vos outils, on remet de l’ordre dedans.'),(74,'Réorganiser','On change la façon de faire, et on relie ce qui existe.'),(113,'Repenser','On repart de vos besoins et on construit l’outil qui va avec.')):v+=ti(44,y_,48,17,a_,tag='h2')+tx(44,y_+7,48,10.5,b_,lh=1.32)
v+=f'<div style="position: absolute; left: 0; top: {n1(150*PX)}px; width: 100%; height: {n1(60*PX)}px; background: {PA}"></div>'+tx(9,155,82,10.5,"Dans tous les cas, l'outil est à vous et la formation est comprise.")+tx(9,168.6,60,10,'<strong>Le premier échange est gratuit.</strong>',ex='white-space: nowrap; ')+tx(9,175.6,58,10,f'{MAIL}<br>{SITE}<br>{OU}',lh=1.42)+qr(67,169,23)+JET(202.6,70,x=9)
planche('F4-Long-recto','4. Le fil, recto (format long, 99 × 210 mm)',G,1278,960,w,h,W,r);planche('F4-Long-verso','4. Le fil, verso',G,1692,960,w,h,W,v)
# ---- cartes postales A6 paysage
G='postales';w,h=148,105
for i,(k,t_,bg) in enumerate((('seule','Tout passe par une seule personne',PA),('versions','La bonne version, c’est « final 2 »',CH),('quivient','Personne ne sait qui vient',W))):
  s=106;y0=103-392*s/480
  r=art(w,h,sit(k,21,y0+1.5,s)+fl([(-4,102.4),(20,101.8),(60,102.6),(110,101.8),(152,102.6)],1.5))+ti(4,7,140,20.5 if k!='quivient' else 25,t_,al='center',ex='white-space: nowrap; ')
  planche(f'P{i+1}-Postale','Carte postale '+str(i+1)+' (148 × 105 mm)',G,(i%2)*640,(i//2)*520,w,h,bg,r)
trait=lambda x1,y1,x2,y2,e=.3,d='':f'<path d="M{x1*K:.0f} {y1*K:.0f} L{x2*K:.0f} {y2*K:.0f}" fill="none" stroke="{EN}" stroke-width="{e*K:.1f}" {d}></path>'
v=art(w,h,''.join(trait(84,y_,140,y_) for y_ in(56,66,76,86))+f'<path d="M{118*K:.0f} {8*K:.0f} h{22*K:.0f} v{27*K:.0f} h{-22*K:.0f} Z" fill="none" stroke="{EN}" stroke-width="{.3*K:.1f}"></path>'+fl([(76,-4),(74.6,10),(76.6,24),(75,38)]+[(76.4,50)]+[(76.2,62),(74.6,78),(76.4,94),(75,109)],1.1))+ti(8,9,60,16,'Ça vous dit quelque chose ?')+tx(8,24,60,10.5,"C'est un nœud. Chaque équipe a le sien, et ça se dénoue.",lh=1.4)+tx(8,38.5,60,10.5,"Racontez-moi le vôtre en deux lignes, même en vrac. Le premier échange est gratuit.",lh=1.4)+tx(8,66,42,9,f'<strong>Joseph Beurier</strong><br>{SITE}<br>{MAIL}<br>{OU}',lh=1.42)+qr(50,80,19)
planche('P4-Postale-dos','Le dos, commun aux trois',G,640,520,w,h,W,v)
# ---- affiches
G='affiches';w,h=210,297
p=Pose(35,58,140);co,ma=pi(p,'planete','crie',dx=0,tilt=0);hy=p.p(0,312)[1]
nb=10;lw=w/nb;yl=241
r=art(w,h,p.g(co)+p.g(COL_)+fl([(-5,hy+4),(16,hy-2),(40,hy+3),p.p(66,312)]+nd(105,hy-2,12.5)+[p.p(234,312),(172,hy+3),(194,hy-3),(215,hy+2)],2.8,BL,W,3.2)+p.g(ma)+f'<rect x="0" y="{218*K:.0f}" width="{w*K:.0f}" height="{80*K:.0f}" fill="{JA}"></rect>'+''.join(trait(i*lw,yl,i*lw,h,.35,f'stroke-dasharray="{1.6*K:.0f} {1.6*K:.0f}"') for i in range(1,nb))+trait(0,yl,w,yl,.35))
r+=ti(5,12,200,53,'Ne tirez plus dessus',al='center',ex='white-space: nowrap; ')+tx(18,35,174,17,"Un planning, des listes, une organisation qui coince ?<br>On cherche le bon bout ensemble.",al='center',lh=1.3)+tx(12,222.5,186,16.5,f'<strong>{SITE}</strong>',al='left')+tx(12,230,186,12.5,'Outils sur mesure pour les équipes et les bénévoles. Le premier échange est gratuit.')
for i in range(nb):r+=f'<div style="position: absolute; left: {n1((i*lw+3.2)*PX)}px; top: {n1((yl+3)*PX)}px; width: {n1((lw-6)*PX)}px; height: {n1((h-yl-6)*PX)}px; writing-mode: vertical-rl; font-size: 16.5px; line-height: 1.3; text-align: center; display: flex; flex-direction: column; justify-content: center"><span style="font-weight: 700">{SITE}</span><span>{MAIL}</span></div>'
planche('A1-Languettes','1. À languettes (A4, 210 × 297 mm)',G,0,0,w,h,W,r)
w,h=297,420
pp=[Pose(1+i*72.5,268,78) for i in range(4)]
aa=[gens('accueil',objet='',mood='grand',mains=2,dx=5),gens('affaires',objet='',mood='surpris',mains=2,dx=5),gens('planete',objet='',mood='grand',mains=2,dx=0,tilt=0),pi(pp[3],'jo','grand')]
hy=pp[0].p(0,312)[1]
fi=[(304,104),(286,100),(266,108),(246,126)]+nd(148,158,92,20,.4,.8)+[(60,206),(26,224),(-2,250),(-12,290),(-6,330),pp[0].p(66,312)]
for q in pp[:3]:fi+=[q.p(66,312),q.p(150,320),q.p(234,312)]
fo,cad,o1,o2=outil(pp[3])
r=art(w,h,''.join(q.g(a[0]) for q,a in zip(pp,aa))+fl(fi+[o1],3.4,BL,W,3.6)+fo+cad(3)+fl([o2,(303,hy+2)],3.4)+''.join(q.g(a[1]) for q,a in zip(pp,aa)))+ti(14,14,269,78,'Un sac de nœuds,<br>ça se dénoue',al='center',lh=1.02)
r+=f'<div style="position: absolute; left: 0; top: {n1(376*PX)}px; width: 100%; height: {n1(44*PX)}px; background: {JA}"></div>'+tx(16,384,200,25,f'<strong>{SITE}</strong>')+tx(16,397,220,18,"J'aide les équipes et les bénévoles à démêler leur organisation.")+qr(248,381,34)
planche('A2-Grand-noeud','2. Le grand nœud (A3, 297 × 420 mm)',G,874,0,w,h,W,r)
