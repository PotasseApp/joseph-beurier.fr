from base import *
G='cartes'
def paire(n,t,x,y,w,h,r,v):
  planche(n+'-recto',t+', recto',G,x,y,w,h,*r);planche(n+'-verso',t+', verso',G,x+round(w*PX)+40,y,w,h,*v)
w,h=85,55
# 1. le coeur
p=Pose(41.5,1.6,40.8);c=p.coeur()[::-1]
r=art(w,h,moi_salut(p)+fl(c+[(47,40.4),(38,44.5),(27,46.6),(14,43.6),(-3,46)],1.05))+ti(6,7.5,40,17,'Joseph Beurier')+tx(6,22.4,37,8.6,"J'aide les équipes à démêler leur organisation, puis on construit l'outil qui va avec.")
v=art(w,h,fl([(88,46),(72,43.4),(54,47.4),(34,44.4),(14,47.6),(5.4,43),(3.6,32),(3.7,20)]+ell(28.6,12.6,25,6.3,math.pi,1.03),1.05))+tx(9,9,42,13.5,SITE,ex='font-weight: 700')+tx(9,24,46,9,f'{MAIL}<br>{TEL}<br>{OU}',lh=1.5)+qr(61,7,18)
paire('C1-Coeur','1. Le cœur (85 × 55 mm)',0,0,w,h,(W,r),(W,v))
# 2. le noeud, plein bleu
kn=nd(57,27,18,20,.4)
r=art(w,h,fl([(-3,37),(12,34),(28,38),(38,30)]+kn+[(70,38),(78,31),(88,34)],1.5,W))+ti(6,7,36,15.5,'Un sac de nœuds, ça se dénoue',W,lh=1.1)
v=art(w,h,fl([(-3,34),(8,31.6),(20,34.6),(34,32.4)]+boucle(42,33.4,3.1)+[(52,33.2),(66,31.6),(88,33.6)],1.5))+ti(6,7,60,17,'Joseph Beurier')+tx(6,16.4,72,8.6,'Outils sur mesure pour les équipes et les bénévoles')+tx(6,38,40,8.8,f'<strong>{SITE}</strong><br>{MAIL}',lh=1.45)+tx(42,38,37,8.8,f'{TEL}<br>{OU}',al='right',lh=1.45)
paire('C2-Noeud','2. Le nœud (85 × 55 mm)',0,340,w,h,(BL,r),(W,v))
# 3. la nuit
p=Pose(43,3,40);co,ma=joseph('pense','tient',objet='x',mains=2,dx=-5)
hy=p.p(0,312)[1];h1,h2=p.p(66,0)[0],p.p(234,0)[0]
r=art(w,h,p.g(co)+fl([(-3,43),(12,45.6),(28,42.4),(42,45.4),(h1,hy)]+nd(63,hy-1,7.4,20)+[(h2,hy),(88,hy+1)],1.05,BL,NU)+p.g(ma),1)+ti(6,7,42,17,'Je cherche<br>le bon bout',W,lh=1.1)+tx(6,24.5,34,8.6,'Joseph Beurier<br>Outils sur mesure pour les équipes',c=W)
v=art(w,h,fl([(-3,hy),(10,hy-2),(26,hy+1.4),(44,hy-1.4),(60,hy+1),(74,hy-1),(88,hy+1)],1.05,JA))+tx(6,8,52,13.5,SITE,c=JA,ex='font-weight: 700')+tx(6,17.6,52,9,f'{MAIL}<br>{TEL}<br>{OU}',c=W,lh=1.5)+qr(61,8,18,NU)
paire('C3-Nuit','3. La nuit (85 × 55 mm)',0,680,w,h,(NU,r),(NU,v))
# 4. la carte a ecrire
r=art(w,h,''.join(f'<path d="M{6*K:.0f} {q*K:.0f} H{79*K:.0f}" stroke="{EN}" stroke-width="{.28*K:.1f}" stroke-dasharray="1 {1.3*K:.0f}" stroke-linecap="round"></path>' for q in(31,39,47)))+ti(6,6,76,17.5,"C'est quoi, votre nœud ?",ex='white-space: nowrap; ')+tx(6,15.6,74,8.4,'Écrivez-le ici, en deux lignes, même en vrac.')
p=Pose(47.5,8.4,36.6)
v=art(w,h,p.g(joseph('sourire','menton',dx=-6))+fl([(-3,48.4),(8,46.6),(20,49.4),(32,46.8),(44,49.2),(51,47)],1.05))+tx(6,7,50,8.8,'Prenez-le en photo, envoyez-le-moi.<br>On cherche le bon bout ensemble.')+tx(6,18.6,46,9,f'<strong>{MAIL}</strong><br>{TEL}<br>{SITE}',lh=1.5)+tx(6,35.4,44,8.4,'Joseph Beurier<br>'+OU)
paire('C4-Ecrire','4. La carte à écrire (85 × 55 mm)',0,1020,w,h,(JA,r),(JA,v))
# 5. carree
w=h=65
q=[(32.5+a*.62,30+b*.62) for a,b in COEUR]
r=art(w,h,fl([(-3,43),(1,42)]+q+[(64,42),(68,43)],1.7))+tx(6,53,53,9.4,SITE,al='center',ex='font-weight: 700')
v=art(w,h,fl([(-3,43),(12,45.4),(26,42),(40,45),(54,42),(68,43)],1.7,W))+ti(6,7,53,17,'Joseph Beurier',W)+tx(6,16.4,50,9,"J'aide les équipes à démêler leur organisation, puis on construit l'outil qui va avec.",c=W)+tx(6,48.6,53,8.8,f'{MAIL}<br>{TEL}',c=W,lh=1.45)
paire('C5-Carree','5. La carrée (65 × 65 mm)',860,0,w,h,(W,r),(BL,v))
# 6. pliante : 170 x 55 ouverte
w,h=170,55
r=art(w,h,f'<rect x="{85*K:.0f}" y="0" width="{85*K:.0f}" height="{55*K:.0f}" fill="{PA}"></rect>'+fl([(-3,46),(14,44),(32,47.4),(54,44.4),(74,47),(92,44),(106,40)]+nd(127,35,12.5,20,.4)+[(146,42),(158,45),(173,43)],1.2))+tx(8,8,62,13.5,SITE,ex='font-weight: 700')+tx(8,17.6,62,9,f'{MAIL}<br>{TEL}<br>{OU}',lh=1.5)+qr(60,8,17)+ti(91,7,74,18,'Vous avez un nœud ?',al='center')
P4=[Pose(8+i*41,10.6,33.6) for i in range(4)];hy=P4[0].p(0,312)[1]
A4=[gens('accueil',objet='',mood='grand',mains=2,dx=5),gens('affaires',objet='',mood='sourire',mains=2,dx=5),gens('planete',objet='',mood='grand',mains=2,dx=0,tilt=0),joseph('grand','tient',objet='x',mains=2,dx=-5)]
def outil(P_):
  X_=P_.p;q=lambda *a:[X_(*z) for z in a]
  fond=f'<g transform="translate({n1(P_.x*K)} {n1(P_.y*K)}) scale({P_.e*K:.4f})">'+cuire(F('M72 248 L230 246 L232 366 L70 368 Z',W)+re_(72,248,158,30,C)+re_(84,292,62,28,Y)+re_(156,291,62,28,'#4A5478')+re_(84,330,62,28,VE)+re_(156,329,62,28,R))+'</g>'
  dr=lambda pts,w,c:f'<path d="{"M"+" L".join(n1(a*K)+" "+n1(b*K) for a,b in pts)}" fill="none" stroke="{c}" stroke-width="{n1(w*K)}" stroke-linejoin="round" stroke-linecap="round"></path>'
  cadre=q((40,316),(70,312),(72,248),(230,246),(232,366),(70,368),(71,278),(231,276),(231,312),(260,316))
  return fond,(lambda w,c=BL:dr(cadre,w,c)),X_(40,316),X_(260,316)
fo,cad,o1,o2=outil(P4[3])
pts=[(-3,hy+1)]
for P_ in P4[:3]:pts+=[P_.p(66,312),P_.p(150,320),P_.p(234,312),P_.p(290,322)]
r2=art(w,h,''.join(P_.g(a[0]) for P_,a in zip(P4,A4))+fl(pts+[o1],1.0,BL,W,1.2)+fo+cad(1.0)+fl([o2,(173,hy+1)],1.0)+''.join(P_.g(a[1]) for P_,a in zip(P4,A4)))+ti(0,3.4,170,15,'Ça se dénoue. Et le même fil devient votre outil.',al='center')
planche('C6-Pliante-exterieur','6. La pliante, extérieur : dos et couverture (170 × 55 mm ouverte)',G,860,340,w,h,W,r)
planche('C6-Pliante-interieur','6. La pliante, intérieur',G,860,620,w,h,W,r2)
# 7. marque-page
w,h=50,150
p=Pose(3,2,43);c=p.coeur()
r=art(w,h,moi_salut(p)+fl(c+[(35,42.6),(44,47),(46.4,56),(45.6,96),(46,112),(38,119),(24,117),(10,120),(4.6,126),(4,132)]+ell(25,136,20.8,6,math.pi,1.03),1.15))+ti(6,62,38,18,'Un sac de nœuds, ça se dénoue',lh=1.12)+tx(6,88,36,8.8,"J'aide les équipes à démêler leur organisation.")+tx(5,133.2,40,10.4,SITE,al='center',ex='font-weight: 700')
v=art(w,h,fl([(25,-3),(23,10),(28,20),(25,30)]+nd(25,46,16,20,.4)+[(24,66),(28,76),(23,88),(25.6,94),(27,100),(31,102),(34,98.5),(31,95),(27,97.6),(25,103),(24.6,110),(27,118),(25,126)],1.3,W))+tx(5,128,40,9.4,f'<strong>{SITE}</strong><br>{MAIL}',c=W,al='center',lh=1.45,ex='font-size: 11px')
paire('C7-Marque-page','7. Le marque-page (50 × 150 mm)',1660,0,w,h,(W,r),(BL,v))
