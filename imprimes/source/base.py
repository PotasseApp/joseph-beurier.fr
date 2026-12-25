import sys,re,math,json,pathlib,os
LA=pathlib.Path(__file__).resolve().parent;DESSINS=LA.parent.parent/'dessins'
sys.path.insert(0,str(DESSINS))
src=open(DESSINS/'fabriquer.py').read().split("def scene(k,l)")[0].split("# ---------- ouverture")[0].replace("pathlib.Path(__file__).parent",'DESSINS')
exec(src)
from kit import *
import segno
PX=3.7795;K=PX*4     # K : unites de dessin par mm
SER="'Young Serif', Georgia, serif";SAN="'Atkinson Hyperlegible Next', Atkinson, Arial, sans-serif"
BL,PA,JA,EN,NU,CO,CH='#1B3FBF','#E6EEFF','#FFC93C','#1E1B2B','#14235C','#FF9A86','#FFF3D1'
def ferme(b):return re.sub(r'<(\w+)((?:[^<>"]|"[^"]*")*)/>',r'<\1\2></\1>',b)
def nuit_(b,fond=NU):
  def f(m):
    h=m[0].upper()
    if h in('#1E1B2B','#1E1B2C'):return '#FFFFFF'
    if h=='#1B3FBF':return JA
    if h in('#E0432F','#FF7F6B'):return CO
    return fond
  return re.sub(r'#[0-9A-Fa-f]{6}\b',f,b)
n1=lambda v:f'{v:.1f}'
def suite(p):
  o=f'M{n1(p[0][0])} {n1(p[0][1])}'
  for i in range(len(p)-1):
    a,b,c,d=p[max(i-1,0)],p[i],p[i+1],p[min(i+2,len(p)-1)];l=math.dist(b,c) or 1
    def t(u,v):
      x,y=v[0]-u[0],v[1]-u[1];q=math.hypot(x,y) or 1;z=min(1,2.2*l/q)/6;return x*z,y*z
    m,n=t(a,c),t(b,d);o+=f'C{n1(b[0]+m[0])} {n1(b[1]+m[1])} {n1(c[0]-n[0])} {n1(c[1]-n[1])} {n1(c[0])} {n1(c[1])}'
  return o
def fl(p,w=1.1,c=BL,halo=None,hw=1.6):
  d=suite([(x*K,y*K) for x,y in p]);a=f'fill="none" stroke-linecap="round" stroke-linejoin="round"'
  return (f'<path d="{d}" {a} stroke="{halo}" stroke-width="{n1((w+hw)*K)}"></path>' if halo else '')+f'<path d="{d}" {a} stroke="{c}" stroke-width="{n1(w*K)}"></path>'
def nd(x,y,r,tours=20,seed=0,ry=1):
  N=tours*8;o=[]
  for j in range(N+1):
    i=j*tours/N;o.append((x+math.cos(i*2.35+seed)*r*(.62+.42*math.sin(i*1.3)),y+ry*math.sin(i*2.35+seed)*r*(.56+.42*math.cos(i*.9))))
  return o
def boucle(x,y,r,sens=1):return [(x+sens*(r*math.sin(a*math.pi/5)-r*.5+a*r*.1),y-r+r*math.cos(a*math.pi/5)) for a in range(11)]
def bz(a,b,c,d,n=9):return [tuple((1-t)**3*a[i]+3*(1-t)**2*t*b[i]+3*(1-t)*t*t*c[i]+t**3*d[i] for i in(0,1)) for t in [j/n for j in range(n)]]
CP=[(-42,18),(-20,24),(-4,18),(0,10),(22,-6),(26,-24),(12,-28),(4,-30),(0,-22),(0,-18),(0,-22),(-4,-30),(-12,-28),(-26,-24),(-22,-6),(0,10),(4,18),(20,24),(42,18)]
COEUR=sum((bz(*CP[i:i+4]) for i in range(0,18,3)),[])+[(42,18)]
class Pose:  # un dessin pose en mm : largeur de 300 unites
  def __init__(s,x,y,w):s.x,s.y,s.e=x,y,w/300
  def p(s,a,b):return (s.x+a*s.e,s.y+b*s.e)
  def g(s,b):return f'<g transform="translate({n1(s.x*K)} {n1(s.y*K)}) scale({s.e*K:.4f})">{cuire(b)}</g>'
  def coeur(s,k=1.15,cy=252):return [s.p(150+a*k,cy+b*k) for a,b in COEUR]
def moi_salut(P_,**k):return P_.g(joseph('grand','salut',dx=-5,tilt=-3,**k))
def art(w,h,b,nuit=0):
  b=ferme(b)
  if nuit:b=nuit_(b)
  return f'<svg aria-hidden="true" viewBox="0 0 {n1(w*K)} {n1(h*K)}" style="position: absolute; left: 0; top: 0; width: 100%; height: 100%; stroke-linecap: round; stroke-linejoin: round">{b}</svg>'
def tx(x,y,w,s,t,f=SAN,c=EN,al='left',lh=1.35,ex='',tag='div'):
  t=re.sub(r'^<br>|<br>$','',t.replace('<br><br>','<br>'))
  return f'<{tag} style="position: absolute; left: {n1(x*PX)}px; top: {n1(y*PX)}px; width: {n1(w*PX)}px; margin: 0; font-family: {f}; font-weight: 400; font-size: {n1(s*4/3)}px; line-height: {lh}; color: {c}; text-align: {al}; {ex}">{t}</{tag}>'
def ti(x,y,w,s,t,c=EN,al='left',lh=1.06,ex='',tag='h1'):return tx(x,y,w,s,t,SER,c,al,lh,'text-wrap: balance; '+ex,tag)
def qr(x,y,m,c=EN,fond=None):
  q=segno.make('https://joseph-beurier.fr',error='m');mt=list(q.matrix);n=len(mt)
  d=''.join(f'M{i} {j}h1v1h-1z' for j,l in enumerate(mt) for i,v in enumerate(l) if v)
  return f'<svg role="img" aria-label="QR code vers joseph-beurier.fr" viewBox="-2 -2 {n+4} {n+4}" shape-rendering="crispEdges" style="position: absolute; left: {n1(x*PX)}px; top: {n1(y*PX)}px; width: {n1(m*PX)}px; height: {n1(m*PX)}px"><rect x="-2" y="-2" width="{n+4}" height="{n+4}" fill="{fond or W}"></rect><path d="{d}" fill="{c}"></path></svg>'
B_={};ORD=[]
def planche(nom,titre,page,x,y,w,h,bg,inner):
  Wd,Hd=round(w*PX),round(h*PX)
  body=f'<div style="position: relative; width: {Wd}px; height: {Hd}px; overflow: hidden; background: {bg}; color: {EN}; font-family: {SAN}">{inner}</div>'
  B_[nom]=dict(w=w,h=h,titre=titre,page=page,html=body);ORD.append(nom)
SITE='joseph-beurier.fr';MAIL='joseph.beurier@etik.com';TEL=(LA/'telephone.txt').read_text().strip() if (LA/'telephone.txt').exists() else '';OU='Sarthe, Mayenne, Doubs'
def ell(cx,cy,rx,ry,a0=math.pi,tour=1.12,n=15):
  return [(cx+math.cos(a0+2*math.pi*tour*i/n)*rx*(1+.03*i/n),cy+math.sin(a0+2*math.pi*tour*i/n)*ry*(1+.05*i/n)) for i in range(n+1)]
