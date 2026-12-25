import math,random,re
I='#1E1B2B';B='#1B3FBF';Y='#FFC93C';R='#FF9A86';C='#CFE0FF';W='#FFFFFF';V='#7C9BF0';N='#2B2740';G='#C9CBD6';M='#B7E0C0'
PEAUX=['#F6D3B8','#F2C7A5','#D79A6E','#B57A50','#8E5A3C']
def P(d,f='none',s=I,w=3.2):return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"></path>'
def O(x,y,r,f,s=I,w=3.2):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}" stroke="{s}" stroke-width="{w}"></circle>'
def fil(d,w=5):return P(d,'none',W,w+7)+P(d,'none',B,w)
def T(b,x=0,y=0,s=1,r=0,m=0):return f'<g transform="translate({x} {y}) scale({s})'+(f' rotate({r} 150 200)' if r else '')+(' translate(300 0) scale(-1 1)' if m else '')+f'">{b}</g>'
def L(b):return f'<g filter="url(#encre)">{b}</g>'
FILT='<svg aria-hidden="true" width="0" height="0" style="position: absolute"><filter id="encre" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="1" seed="4" result="n"></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="8" xChannelSelector="R" yChannelSelector="G"></feDisplacementMap></filter></svg>'
def svg(b,vb,label,extra='',f=1):return f'<svg role="img" aria-label="{label}" viewBox="{vb}" style="display: block; width: 100%; height: auto; overflow: visible; {extra}">{L(b) if f else b}</svg>'
cx,cy=150,126
def visage(m='sourire',dx=0,barbe=0):
  x,y=cx+dx,cy+3
  yeux=f'<circle cx="{x-15}" cy="{y}" r="3.7" fill="{I}"></circle><circle cx="{x+17}" cy="{y-1}" r="3.7" fill="{I}"></circle>'
  nez=P(f'M{x+2} {y+1} C{x+8} {y+8} {x+9} {y+14} {x+1} {y+15}',w=2.6)
  s=P(f'M{x-22} {y-12} C{x-18} {y-16} {x-12} {y-16} {x-8} {y-13} M{x+11} {y-14} C{x+15} {y-17} {x+21} {y-17} {x+25} {y-12}',w=2.6)
  h=30 if barbe else 27
  bo={'sourire':P(f'M{x-10} {y+h-1} C{x-3} {y+h+7} {x+9} {y+h+7} {x+15} {y+h-2}',w=2.8),
   'grand':P(f'M{x-13} {y+h-3} C{x-8} {y+h+14} {x+14} {y+h+14} {x+18} {y+h-4} Z',W,w=2.8),
   'inquiet':P(f'M{x-9} {y+h+4} C{x-4} {y+h-3} {x+1} {y+h+6} {x+6} {y+h} C{x+9} {y+h-3} {x+12} {y+h} {x+14} {y+h+3}',w=2.8),
   'agace':P(f'M{x-10} {y+h+5} C{x-3} {y+h-4} {x+9} {y+h-4} {x+15} {y+h+4}',w=2.8),
   'surpris':P(f'M{x+2} {y+h-5} C{x+10} {y+h-5} {x+10} {y+h+9} {x+2} {y+h+9} C{x-6} {y+h+9} {x-6} {y+h-5} {x+2} {y+h-5} Z',I,w=2.4),
   'pense':P(f'M{x-4} {y+h+2} C{x+2} {y+h-1} {x+8} {y+h} {x+13} {y+h-3}',w=2.8)}
  if m=='inquiet':s=P(f'M{x-24} {y-11} C{x-19} {y-15} {x-14} {y-18} {x-9} {y-20} M{x+11} {y-21} C{x+16} {y-19} {x+21} {y-16} {x+26} {y-12}',w=2.6)
  if m=='agace':s=P(f'M{x-25} {y-18} L{x-7} {y-10} M{x+9} {y-11} L{x+27} {y-19}',w=3)
  if m=='surpris':s=P(f'M{x-23} {y-18} C{x-18} {y-24} {x-12} {y-24} {x-7} {y-20} M{x+11} {y-21} C{x+16} {y-25} {x+22} {y-24} {x+26} {y-18}',w=2.6)
  if m=='pense':s=P(f'M{x-23} {y-12} C{x-18} {y-15} {x-13} {y-15} {x-8} {y-12} M{x+11} {y-19} C{x+15} {y-24} {x+21} {y-24} {x+26} {y-18}',w=2.6)
  if m=='ferme':yeux=P(f'M{x-21} {y} C{x-17} {y+5} {x-12} {y+5} {x-9} {y} M{x+12} {y-1} C{x+15} {y+4} {x+20} {y+4} {x+24} {y-1}',w=2.8)
  if m=='crie':
    s=P(f'M{x-26} {y-20} L{x-6} {y-9} M{x+8} {y-10} L{x+28} {y-21}',w=3.6)
    bo['crie']=P(f'M{x-12} {y+h-6} C{x-6} {y+h-10} {x+12} {y+h-10} {x+17} {y+h-7} C{x+18} {y+h+16} {x-12} {y+h+16} {x-12} {y+h-6} Z',I,w=2.6)+P(f'M{x-6} {y+h+8} C{x} {y+h+3} {x+6} {y+h+3} {x+11} {y+h+8}',R,R,w=3)
  return f'<g class="oeil">{yeux}</g>'+nez+s+bo.get(m,bo['sourire'])
def cou(p):return P(f'M{cx-15} {cy+36} C{cx-14} {cy+54} {cx-16} {cy+62} {cx-22} {cy+70} L{cx+24} {cy+70} C{cx+17} {cy+60} {cx+16} {cy+50} {cx+17} {cy+36}',p)
def crane(p):return P(f'M{cx-37} {cy-8} C{cx-39} {cy+20} {cx-26} {cy+47} {cx+1} {cy+48} C{cx+28} {cy+47} {cx+40} {cy+20} {cx+38} {cy-8} C{cx+37} {cy-38} {cx+20} {cy-50} {cx} {cy-50} C{cx-21} {cy-50} {cx-36} {cy-36} {cx-37} {cy-8} Z',p)
def buste(f,bas=392):
  t=cy+62
  return P(f'M{cx-24} {t} C{cx-54} {t+8} {cx-78} {t+18} {cx-86} {t+52} C{cx-93} {t+92} {cx-95} {t+150} {cx-96} {bas} L{cx+97} {bas} C{cx+97} {t+150} {cx+93} {t+92} {cx+87} {t+52} C{cx+79} {t+18} {cx+54} {t+8} {cx+25} {t} C{cx+12} {t+14} {cx-10} {t+14} {cx-24} {t} Z',f)
# cheveux -> (derriere, devant)
def cheveux(k,h):
  a,z='',''
  frange=P(f'M{cx-39} {cy+2} C{cx-46} {cy-36} {cx-24} {cy-58} {cx} {cy-58} C{cx+26} {cy-58} {cx+46} {cy-36} {cx+40} {cy+2} C{cx+36} {cy-16} {cx+24} {cy-30} {cx+4} {cy-30} C{cx-18} {cy-30} {cx-34} {cy-18} {cx-39} {cy+2} Z',h)
  if k=='chignon':a=P(f'M{cx-14} {cy-54} C{cx-34} {cy-66} {cx-24} {cy-96} {cx+2} {cy-94} C{cx+28} {cy-94} {cx+34} {cy-66} {cx+14} {cy-54} Z',h);z=frange
  if k=='court':z=P(f'M{cx-38} {cy+8} C{cx-54} {cy-4} {cx-50} {cy-30} {cx-36} {cy-38} C{cx-34} {cy-58} {cx-8} {cy-66} {cx+4} {cy-58} C{cx+24} {cy-66} {cx+44} {cy-50} {cx+42} {cy-34} C{cx+56} {cy-24} {cx+52} {cy} {cx+39} {cy+8} C{cx+40} {cy-8} {cx+34} {cy-20} {cx+24} {cy-28} C{cx+8} {cy-20} {cx-20} {cy-20} {cx-28} {cy-24} C{cx-36} {cy-14} {cx-37} {cy-4} {cx-38} {cy+8} Z',h)
  if k=='boucles':
    a=''.join(O(round(cx+math.cos(math.radians(d))*50),round(cy-16+math.sin(math.radians(d))*46),19,h) for d in range(150,400,25))
    z=f'<path d="M{cx-40} {cy-6} C{cx-44} {cy-52} {cx+46} {cy-52} {cx+41} {cy-6} C{cx+30} {cy-26} {cx+14} {cy-30} {cx} {cy-28} C{cx-16} {cy-30} {cx-30} {cy-24} {cx-40} {cy-6} Z" fill="{h}"></path>'+P(f'M{cx-37} {cy-8} C{cx-26} {cy-26} {cx-12} {cy-22} {cx-4} {cy-29} C{cx+8} {cy-20} {cx+28} {cy-26} {cx+38} {cy-8}')
  if k=='carre':a=P(f'M{cx-34} {cy-40} C{cx-62} {cy-16} {cx-54} {cy+30} {cx-52} {cy+52} L{cx+53} {cy+52} C{cx+56} {cy+28} {cx+62} {cy-16} {cx+34} {cy-40} Z',h);z=P(f'M{cx-39} {cy} C{cx-46} {cy-36} {cx-24} {cy-58} {cx} {cy-58} C{cx+26} {cy-58} {cx+46} {cy-36} {cx+40} {cy} C{cx+36} {cy-12} {cx+34} {cy-18} {cx+31} {cy-22} L{cx-30} {cy-20} C{cx-34} {cy-16} {cx-37} {cy-10} {cx-39} {cy} Z',h)
  if k=='queue':a=P(f'M{cx+20} {cy-50} C{cx+66} {cy-70} {cx+84} {cy-20} {cx+62} {cy+34} C{cx+58} {cy+6} {cx+48} {cy-12} {cx+30} {cy-24} Z',h);z=frange
  if k=='foulard':a='';z=P(f'M{cx-38} {cy+30} C{cx-58} {cy-20} {cx-40} {cy-64} {cx+2} {cy-64} C{cx+44} {cy-64} {cx+60} {cy-20} {cx+39} {cy+30} C{cx+48} {cy+56} {cx+30} {cy+72} {cx} {cy+72} C{cx-30} {cy+72} {cx-48} {cy+56} {cx-38} {cy+30} Z M{cx-31} {cy-8} C{cx-34} {cy+18} {cx-22} {cy+42} {cx+1} {cy+43} C{cx+24} {cy+42} {cx+34} {cy+18} {cx+32} {cy-8} C{cx+28} {cy-30} {cx+16} {cy-38} {cx} {cy-38} C{cx-18} {cy-38} {cx-28} {cy-28} {cx-31} {cy-8} Z',h).replace('fill=','fill-rule="evenodd" fill=')
  if k=='chauve':z=P(f'M{cx-37} {cy-4} C{cx-48} {cy-6} {cx-46} {cy-22} {cx-37} {cy-24} M{cx+38} {cy-4} C{cx+49} {cy-6} {cx+47} {cy-22} {cx+38} {cy-24}',h)
  if k=='casquette':z=P(f'M{cx-40} {cy-18} C{cx-42} {cy-50} {cx-20} {cy-64} {cx+2} {cy-64} C{cx+28} {cy-64} {cx+44} {cy-46} {cx+42} {cy-18} C{cx+62} {cy-18} {cx+76} {cy-12} {cx+74} {cy-6} C{cx+50} {cy-10} {cx+10} {cy-16} {cx-40} {cy-18} Z',h)
  if k=='raides':a=P(f'M{cx-34} {cy-40} C{cx-60} {cy-10} {cx-50} {cy+50} {cx-56} {cy+92} L{cx+57} {cy+92} C{cx+50} {cy+50} {cx+60} {cy-10} {cx+34} {cy-40} Z',h);z=P(f'M{cx-39} {cy+4} C{cx-46} {cy-36} {cx-24} {cy-58} {cx} {cy-58} C{cx+26} {cy-58} {cx+46} {cy-36} {cx+40} {cy+4} C{cx+34} {cy-20} {cx+14} {cy-36} {cx+2} {cy-44} C{cx-8} {cy-32} {cx-32} {cy-18} {cx-39} {cy+4} Z',h)
  if k=='raie':z=P(f'M{cx-39} {cy} C{cx-48} {cy-34} {cx-34} {cy-58} {cx-14} {cy-60} C{cx+22} {cy-70} {cx+50} {cy-40} {cx+40} {cy} C{cx+37} {cy-12} {cx+35} {cy-20} {cx+31} {cy-26} C{cx+10} {cy-26} {cx-6} {cy-32} {cx-16} {cy-42} C{cx-22} {cy-30} {cx-34} {cy-22} {cx-39} {cy} Z',h)
  if k=='turban':z=P(f'M{cx-42} {cy-14} C{cx-60} {cy-50} {cx-34} {cy-88} {cx+2} {cy-88} C{cx+40} {cy-88} {cx+62} {cy-50} {cx+43} {cy-14} C{cx+30} {cy-34} {cx+14} {cy-40} {cx+1} {cy-40} C{cx-14} {cy-40} {cx-30} {cy-34} {cx-42} {cy-14} Z',h)+P(f'M{cx+1} {cy-40} C{cx-16} {cy-56} {cx-34} {cy-60} {cx-47} {cy-54} M{cx+1} {cy-40} C{cx+16} {cy-58} {cx+34} {cy-62} {cx+48} {cy-56} M{cx-20} {cy-46} C{cx-4} {cy-66} {cx+16} {cy-76} {cx+34} {cy-74}','none',W if h==B else I,2.6)
  if k=='crete':z=P(f'M{cx-38} {cy-6} C{cx-42} {cy-40} {cx-22} {cy-55} {cx} {cy-55} C{cx+24} {cy-55} {cx+44} {cy-40} {cx+39} {cy-6} C{cx+36} {cy-22} {cx+28} {cy-32} {cx} {cy-33} C{cx-26} {cy-32} {cx-34} {cy-20} {cx-38} {cy-6} Z','#C9A58E')+P(f'M{cx-14} {cy-48} C{cx-34} {cy-74} {cx-22} {cy-92} {cx-12} {cy-84} C{cx-10} {cy-104} {cx+8} {cy-104} {cx+8} {cy-88} C{cx+20} {cy-98} {cx+34} {cy-84} {cx+16} {cy-48} C{cx+6} {cy-44} {cx-4} {cy-44} {cx-14} {cy-48} Z',h)
  if k=='tresses':a=''.join(P(f'M{cx+x} {cy-10} C{cx+x+d} {cy+20} {cx+x-d} {cy+50} {cx+x+d} {cy+84}','none',I,15)+P(f'M{cx+x} {cy-10} C{cx+x+d} {cy+20} {cx+x-d} {cy+50} {cx+x+d} {cy+84}','none',h,9) for x,d in((-46,-6),(-34,4),(36,-4),(48,6)));z=frange
  if k=='ras':z=P(f'M{cx-38} {cy-6} C{cx-42} {cy-40} {cx-22} {cy-55} {cx} {cy-55} C{cx+24} {cy-55} {cx+44} {cy-40} {cx+39} {cy-6} C{cx+36} {cy-22} {cx+28} {cy-32} {cx} {cy-33} C{cx-26} {cy-32} {cx-34} {cy-20} {cx-38} {cy-6} Z',h)
  return a,z
def barbe(h):return P(f'M{cx-38} {cy+8} C{cx-38} {cy+34} {cx-22} {cy+66} {cx+5} {cy+66} C{cx+30} {cy+64} {cx+40} {cy+32} {cx+38} {cy+8} C{cx+37} {cy+22} {cx+31} {cy+29} {cx+25} {cy+28} C{cx+20} {cy+19} {cx+9} {cy+18} {cx+4} {cy+21} C{cx-2} {cy+18} {cx-12} {cy+19} {cx-16} {cy+29} C{cx-25} {cy+31} {cx-35} {cy+24} {cx-38} {cy+8} Z',h)
LUN=f'<g fill="{W}" fill-opacity=".6" stroke="{I}" stroke-width="3"><circle cx="{cx-14}" cy="{cy+3}" r="13"></circle><circle cx="{cx+20}" cy="{cy+2}" r="13"></circle><path d="M{cx-1} {cy+2} L{cx+7} {cy+1}"></path></g>'
SOL=P(f'M{cx-36} {cy-40} C{cx-30} {cy-54} {cx-6} {cy-52} {cx-3} {cy-42} C{cx-6} {cy-30} {cx-32} {cy-28} {cx-36} {cy-40} Z M{cx+5} {cy-43} C{cx+10} {cy-54} {cx+34} {cy-53} {cx+38} {cy-40} C{cx+32} {cy-28} {cx+8} {cy-31} {cx+5} {cy-43} Z M{cx-3} {cy-43} L{cx+5} {cy-43}',R)
# joseph : cheveux ondules en arriere
JH='#C98F4A'
def jo_chev(k):
  z=P(f'M{cx-38} {cy+4} C{cx-50} {cy-24} {cx-36} {cy-60} {cx-4} {cy-62} C{cx+30} {cy-66} {cx+50} {cy-34} {cx+38} {cy+4} C{cx+36} {cy-14} {cx+32} {cy-26} {cx+20} {cy-34} C{cx+6} {cy-40} {cx-16} {cy-38} {cx-26} {cy-28} C{cx-34} {cy-18} {cx-36} {cy-8} {cx-38} {cy+4} Z',JH)+P(f'M{cx-24} {cy-34} C{cx-20} {cy-48} {cx-8} {cy-54} {cx+2} {cy-55} M{cx+10} {cy-40} C{cx+14} {cy-50} {cx+20} {cy-52} {cx+27} {cy-48}',w=2.4)
  if k=='long':a=P(f'M{cx-34} {cy-34} C{cx-62} {cy-14} {cx-44} {cy+6} {cx-56} {cy+24} C{cx-68} {cy+42} {cx-52} {cy+52} {cx-62} {cy+72} C{cx-46} {cy+78} {cx-32} {cy+72} {cx-24} {cy+60} L{cx+26} {cy+60} C{cx+36} {cy+72} {cx+48} {cy+78} {cx+62} {cy+70} C{cx+52} {cy+54} {cx+68} {cy+42} {cx+57} {cy+24} C{cx+46} {cy+6} {cx+62} {cy-14} {cx+34} {cy-36} Z',JH)
  elif k=='chignon':a=P(f'M{cx+8} {cy-54} C{cx-6} {cy-76} {cx+12} {cy-92} {cx+28} {cy-86} C{cx+46} {cy-82} {cx+48} {cy-58} {cx+32} {cy-50} Z',JH)
  else:a=P(f'M{cx-34} {cy-30} C{cx-54} {cy-8} {cx-48} {cy+16} {cx-46} {cy+34} L{cx-30} {cy+30} M{cx+34} {cy-30} C{cx+54} {cy-8} {cx+50} {cy+16} {cx+47} {cy+34} L{cx+30} {cy+30}',JH)
  return a,z
def manche(d,f):
  return P(d,'none',I,37)+P(d,'none',f,30.6)
def main(x,y,p,fl=1,r=0):return f'<g transform="translate({x} {y}) rotate({r}) scale({fl} 1)">'+P('M-14 10 C-18 0 -12 -12 0 -13 C8 -14 17 -10 17 -4 C17 0 12 1 7 0 C14 1 18 4 16 8 C15 11 10 11 6 9 C10 12 10 17 5 18 C-3 20 -11 18 -14 10 Z',p,w=3)+'</g>'
def paume(x,y,p,fl=1,r=0):return f'<g transform="translate({x} {y}) rotate({r}) scale({fl} 1)">'+P('M-10 14 C-16 4 -20 -2 -24 -6 C-22 -12 -16 -10 -11 -4 C-12 -14 -13 -22 -9 -23 C-5 -23 -4 -16 -3 -9 C-3 -18 -2 -27 2 -27 C6 -26 6 -17 5 -9 C8 -17 11 -23 15 -21 C18 -19 15 -8 13 0 C12 8 11 12 9 15 Z',p,w=3)+'</g>'
ARAIGNEE=P('M-3 -4 C-8 -11 -13 -10 -15 -4 M-4 -1 C-10 -4 -14 -1 -16 4 M-4 2 C-9 2 -12 6 -13 11 M-2 4 C-5 7 -6 10 -6 14 M3 -4 C8 -11 13 -10 15 -4 M4 -1 C10 -4 14 -1 16 4 M4 2 C9 2 12 6 13 11 M2 4 C5 7 6 10 6 14','none',I,2)+f'<ellipse cx="0" cy="3" rx="5.4" ry="6.4" fill="{I}"></ellipse><circle cx="0" cy="-5" r="3.6" fill="{I}"></circle>'
LYS=f'<path d="M0 -15 C6 -8 5 -1 2 4 L-2 4 C-5 -1 -6 -8 0 -15 Z M-3 4 C-5 -5 -14 -8 -14 0 C-14 5 -9 5 -9 1 C-7 1 -6 3 -5 5 Z M3 4 C5 -5 14 -8 14 0 C14 5 9 5 9 1 C7 1 6 3 5 5 Z M-8 5 L8 5 L8 8 L-8 8 Z M-2 8 L2 8 C2 11 4 13 7 14 C3 15 1 15 0 13 C-1 15 -3 15 -7 14 C-4 13 -2 11 -2 8 Z" fill="{I}"></path>'
TATOU={'tient':((46,285,80),(255,284,14)),'menton':((118,329,8),(207,262,-24)),'salut':((49,326,85),(285,186,6)),'ecarte':((19,264,60),(284,262,6)),'tel':((118,329,8),(258,192,-34)),'tire':((128,325,8),(255,290,14))}
def ancre(q,dessin,s):
  v=lambda c:[tuple(map(float,x)) for x in re.findall(r'(-?[\d.]+) (-?[\d.]+)',c)]
  a,b,c,e=v(q[0]);fin=v(q[1])[-1];main_=(q[2],q[3])
  B_=lambda t:tuple((1-t)**3*a[i]+3*(1-t)**2*t*b[i]+3*(1-t)*t*t*c[i]+t**3*e[i] for i in(0,1))
  T_=[i/200 for i in range(201)];pr=lambda o:min(T_,key=lambda t:math.dist(B_(t),o))
  t0=pr(fin);lon=[0]
  t1=1.0
  pts=[B_(t0+(t1-t0)*i/60) for i in range(61)]
  for i in range(60):lon.append(lon[-1]+math.dist(pts[i],pts[i+1]))
  k=min(range(61),key=lambda i:abs(lon[i]-lon[-1]*.5));p0,p1=pts[max(k-4,0)],pts[min(k+4,60)]
  an=math.degrees(math.atan2(p1[1]-p0[1],p1[0]-p0[0]))+90
  an=(an+90)%180-90
  return f'<g transform="translate({pts[k][0]:.1f} {pts[k][1]:.1f}) rotate({an:.0f}) scale({s})">'+dessin+'</g>'
POSES={
 'poing':(('M70 242 C44 292 46 326 58 352','M70 242 C56 268 50 284 50 298',62,370,1,30,main),('M230 240 C284 246 292 190 276 138','M230 240 C258 244 272 236 280 218',274,116,1,0,main)),
 'tient':(('M70 240 C38 268 36 296 52 306','M70 240 C54 254 50 260 48 265',66,312,1,-10,main),('M230 240 C262 268 264 296 248 306','M230 240 C246 254 250 260 252 265',234,312,-1,10,main)),
 'tire':(('M70 242 C62 306 120 334 184 324','M70 242 C66 278 78 300 96 312',201,320,1,0,main),('M230 240 C262 268 262 300 246 312','M230 240 C250 258 256 272 256 284',235,320,-1,0,main)),
 'menton':(('M70 242 C48 304 96 340 156 334','M70 242 C60 282 70 304 90 318',172,332,1,0,main),('M230 242 C258 316 214 300 190 222','M230 242 C244 280 240 290 226 288',184,200,-1,-60,main)),
 'salut':(('M70 242 C44 292 46 326 58 352','M70 242 C56 268 50 284 50 298',62,370,1,30,main),('M230 240 C284 246 292 190 276 138','M230 240 C258 244 272 236 280 218',276,112,1,8,paume)),
 'ecarte':(('M70 242 C34 290 14 280 12 236','M70 242 C52 268 40 276 30 274',10,212,1,-12,paume),('M230 242 C266 290 286 280 288 236','M230 242 C248 268 260 276 270 274',290,212,-1,12,paume)),
 'tel':(('M70 242 C48 304 96 340 156 334','M70 242 C60 282 70 304 90 318',172,332,1,0,main),('M230 242 C290 290 270 190 214 150','M230 242 C256 268 266 258 264 238',206,140,-1,-30,main)),
 'pointe':(('M70 242 C62 306 110 326 150 318','M70 242 C66 278 78 300 96 312',166,316,1,0,main),('M230 240 C262 268 262 300 246 312','M230 240 C250 258 256 272 256 284',235,320,-1,0,main)),
}
_n=0
def personne(peau=1,chev='court',ch=I,haut=Y,mood='sourire',dx=0,tilt=0,pose='tient',objet='',acc='',avant='',barb=0,jo=None,court=0,lun=0,sol=0,mains=1,moods=None,tatouage=0,bc=None,bas=392):
  p=PEAUX[peau] if isinstance(peau,int) else peau
  a,z=jo_chev(jo) if jo else cheveux(chev,ch)
  f=''.join(f'<g class="m m-{v}">{visage(v,dx,barb)}</g>' for v in moods) if moods and isinstance(moods[0],str) else ''.join(f'<g style="opacity: {{{{ {k} }}}}">{visage(v,dx,barb)}</g>' for k,v in moods) if moods else visage(mood,dx,barb)
  global _n
  _n=(_n+1)%7; dl=f'{-_n*1.3:.1f}s'
  t=lambda s:f'<g transform="translate({cx} {cy+60}) rotate({tilt})"><g class="tete" style="animation-delay: {dl}"><g transform="translate({-cx} {-cy-60})">{s}</g></g></g>'
  tete=t(crane(p)+(barbe(JH if jo else (bc or ch)) if barb else '')+z+(SOL if sol else '')+(f'<g transform="translate({dx} 0)">{LUN}</g>' if lun else '')+f+avant)
  g,d=POSES[pose]
  def bras(q):
    full,sh,*_=q
    return (manche(full,p)+manche(sh,haut)) if court else manche(full,haut)
  hm=''.join(q[6](q[2],q[3],p,q[4],q[5]) for q in(g,d) if q[2] is not None)
  if tatouage:
    t1=ancre(g,ARAIGNEE,.86);t2=ancre(d,LYS,.8)
    hm+=t1+('' if pose=='salut' else t2)
  else:t2=''
  if pose in('salut','poing'):
    hd=d[6](d[2],d[3],p,d[4],d[5]);hm=hm.replace(hd,'')
    _b=bras;coucou='<g transform="translate(244 250)"><g class="coucou"><g transform="translate(-244 -250)">'+_b(d)+hd+(t2 if pose=='salut' else '')+'</g></g></g>'
    bras=lambda q:coucou if q is d else _b(q)
  corps=t(a)+cou(p)+buste(haut,bas)+acc+(bras(d)+bras(g) if pose!='menton' and pose!='tel' else bras(g))+tete+(bras(d) if pose in('menton','tel') else '')
  return corps+objet+(hm if mains else '') if mains!=2 else (corps,hm)
def cr(p):
  o=f'M{p[0][0]:.0f} {p[0][1]:.0f}'
  for i in range(len(p)-1):
    a,q,c,d=p[max(i-1,0)],p[i],p[i+1],p[min(i+2,len(p)-1)]
    o+=f' C{q[0]+(c[0]-a[0])/6:.0f} {q[1]+(c[1]-a[1])/6:.0f} {c[0]-(d[0]-q[0])/6:.0f} {c[1]-(d[1]-q[1])/6:.0f} {c[0]:.0f} {c[1]:.0f}'
  return o
def noeud(x,y,r,n=17,seed=0):
  return [(x+math.cos(i*2.35+seed)*r*(.62+.42*math.sin(i*1.3)),y+math.sin(i*2.35+seed)*r*(.56+.42*math.cos(i*.9))) for i in range(n)]

OBJV=P('M24 336 C24 314 40 302 58 302 C78 302 92 318 92 336 C92 356 78 370 58 370 C40 370 24 356 24 336 M58 336 L82 288 L136 286 L108 338 L58 336 M108 338 L76 276 M64 276 L88 275 M136 286 L164 336 M132 270 L136 286 M120 268 L140 270 M198 336 C198 356 182 370 164 370 C146 370 130 356 130 336 C130 316 146 302 164 302 C182 302 198 316 198 336','none',B,9).replace('translate','translate')
def impr(d,s=1,y=226):return f'<g transform="translate(150 {y}) scale({s})">{d}</g>'
IMP={
 'uni':'',
 'noeud':P('M-40 14 C-18 16 24 8 18 -12 C12 -28 -12 -28 -18 -12 C-24 8 18 16 40 14','none',B,6),
 'coeur':P('M-42 18 C-20 24 -4 18 0 10 C22 -6 26 -24 12 -28 C4 -30 0 -22 0 -18 C0 -22 -4 -30 -12 -28 C-26 -24 -22 -6 0 10 C4 18 20 24 42 18','none',B,6),
 'sourire':O(0,-4,28,Y)+f'<circle cx="-9" cy="-10" r="3.4" fill="{I}"></circle><circle cx="10" cy="-10" r="3.4" fill="{I}"></circle>'+P('M-14 2 C-8 14 10 14 15 1','none',I,3),
 'montagne':O(18,-20,10,Y)+P('M-38 20 L-12 -18 L2 2 L12 -10 L38 20 Z',C)+P('M-20 -6 L-12 -18 L-5 -8','none',I,3),
 'main':P('M-10 24 C-18 10 -24 4 -28 -2 C-26 -10 -18 -8 -12 0 C-14 -14 -15 -26 -10 -27 C-5 -28 -4 -18 -3 -8 C-3 -20 -2 -32 3 -32 C8 -31 7 -20 6 -8 C10 -18 14 -26 18 -24 C22 -21 18 -8 15 4 C14 14 12 20 10 24 Z',W)+P('M-40 16 C-24 22 20 8 40 14','none',B,5),
 'velo':f'<g transform="translate(-74 -152) scale(.49)">{OBJV}</g>',
 'texte':f'<text x="0" y="-6" text-anchor="middle" font-family="Young Serif, Georgia, serif" font-size="25" fill="{B}">Ça se</text><text x="0" y="20" text-anchor="middle" font-family="Young Serif, Georgia, serif" font-size="25" fill="{B}">dénoue</text>',
 'pelote':P(cr([(-44,16)]+noeud(0,-4,34,15)+[(44,16)]),'none',B,4)}
def joseph(mood='sourire',pose='tient',cheveu='chignon',haut=W,imp='uni',**k):
  k.setdefault('sol',1);k.setdefault('tatouage',1)
  if haut==W:k.setdefault('acc',impr(IMP[imp],.95 if pose in('tient','menton','tire') and k.get('objet') else 1.15,224 if k.get('objet') or pose in('menton','tire') else 252))
  return personne(peau=1,jo=cheveu,haut=haut,mood=mood,pose=pose,barb=1,court=1,**k)
TABLIER=P(f'M{cx-42} {cy+92} L{cx+44} {cy+91} L{cx+56} 392 L{cx-54} 392 Z M{cx-42} {cy+92} C{cx-36} {cy+82} {cx-32} {cy+74} {cx-30} {cy+65} M{cx+44} {cy+91} C{cx+38} {cy+82} {cx+34} {cy+74} {cx+32} {cy+65}',W)
COL=P(f'M{cx-24} {cy+62} C{cx-30} {cy+74} {cx-22} {cy+84} {cx-4} {cy+88} L{cx+1} {cy+76} L{cx+6} {cy+88} C{cx+24} {cy+84} {cx+32} {cy+74} {cx+25} {cy+62}',W)
BANDEAU=P(f'M{cx-41} {cy-22} C{cx-22} {cy-44} {cx+22} {cy-44} {cx+42} {cy-22} C{cx+40} {cy-32} {cx+38} {cy-38} {cx+34} {cy-42} C{cx+14} {cy-58} {cx-14} {cy-58} {cx-34} {cy-42} C{cx-38} {cy-37} {cx-40} {cy-30} {cx-41} {cy-22} Z',Y)
BRET=P(f'M{cx-50} {cy+72} C{cx-52} {cy+110} {cx-48} {cy+130} {cx-46} 392 M{cx+50} {cy+72} C{cx+52} {cy+110} {cx+48} {cy+130} {cx+46} 392')
def sol(w=300):return P(f'M0 392 C{w*.2:.0f} 390 {w*.4:.0f} 394 {w*.6:.0f} 391 C{w*.8:.0f} 390 {w*.9:.0f} 393 {w} 392')
def F(d,f):return f'<path d="{d}" fill="{f}"></path>'
def re_(x,y,w,h,f,r=3):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}"></rect>'
# objets traces par le fil (entre a gauche, sort a droite, y=320)
OBJ={}
OBJ['marmite']=F('M86 280 L214 280 L208 352 C206 362 200 366 190 366 L110 366 C100 366 94 362 92 352 Z',C)+fil('M0 320 C24 318 44 336 88 300 L86 280 L214 280 L208 352 C206 362 200 366 190 366 L110 366 C100 366 94 362 92 352 L88 300 M212 300 C250 336 276 320 300 320')+'<g class="vapeur">'+P('M124 266 C114 254 134 246 124 232 M152 266 C142 254 162 246 152 230 M180 266 C170 254 190 246 180 232','none',B,5)+'</g>'
OBJ['planning']=F('M72 246 L228 243 L231 360 L70 362 Z',W)+F('M72 246 L228 243 L229 268 L72 270 Z',C)+re_(82,280,34,26,R)+re_(133,280,34,26,Y)+re_(133,322,34,26,R)+re_(184,321,34,26,Y)+fil('M0 320 C22 320 46 326 70 316 L72 246 L228 243 L231 360 L70 362 L70 316 M72 270 L229 268 M71 314 L230 312 M123 269 L122 361 M176 268 L177 360 M230 316 C252 326 278 320 300 320')
OBJ['plante']=F('M108 312 L192 312 L182 372 L118 372 Z',R)+F('M150 262 C130 262 118 250 116 232 C136 232 149 244 150 262 Z M150 246 C152 226 164 214 184 214 C184 234 170 246 150 246 Z',Y)+fil('M0 320 C30 320 60 346 88 326 C94 318 100 312 108 312 L192 312 L182 372 L118 372 L108 312 M150 312 L150 262 C130 262 118 250 116 232 C136 232 149 244 150 262 L150 246 C152 226 164 214 184 214 C184 234 170 246 150 246 M192 312 C206 312 250 338 300 320')
OBJ['cle']=F('M150 262 C178 262 190 282 188 300 C186 318 170 328 152 328 C130 328 114 314 114 296 C114 276 130 262 150 262 Z M150 280 C140 280 134 288 134 296 C134 304 142 310 151 310 C162 310 168 302 168 294 C168 286 160 280 150 280 Z',Y).replace('fill=','fill-rule="evenodd" fill=')+fil('M0 320 C40 320 84 330 118 312 C108 284 128 262 150 262 C178 262 190 282 188 300 C186 318 170 328 152 328 C138 328 126 322 118 312 M150 280 C140 280 134 288 134 296 C134 304 142 310 151 310 C162 310 168 302 168 294 C168 286 160 280 150 280 Z M150 328 L150 382 M150 380 L172 380 M150 362 L168 362 M184 314 C214 334 260 320 300 320')
OBJ['tasse']=F('M100 284 L190 284 L182 348 C180 358 174 362 164 362 L126 362 C116 362 110 358 108 348 Z',W)+F('M145 344 C126 330 122 318 130 310 C137 304 144 309 145 315 C147 309 155 304 161 310 C168 318 163 330 145 344 Z',R)+fil('M0 320 C36 320 70 334 104 314 L100 284 L190 284 L182 348 C180 358 174 362 164 362 L126 362 C116 362 110 358 108 348 L104 314 M188 298 C222 292 222 336 184 334 M212 314 C240 326 270 320 300 320')+P('M130 270 C122 260 138 252 130 242 M158 270 C150 260 166 252 158 242','none',B,5)
OBJ['micro']=F('M150 236 C172 236 180 252 178 268 C176 286 164 294 150 294 C134 294 122 284 122 266 C122 248 134 236 150 236 Z',Y)+F('M138 294 L162 294 L158 376 L143 376 Z',W)+fil('M0 320 C40 320 90 336 141 318 L138 294 C124 290 121 278 122 264 C122 248 134 236 150 236 C172 236 180 252 178 268 C176 284 170 290 162 294 L138 294 M162 294 L158 376 L143 376 L141 318 M124 258 L177 256 M124 274 L176 272 M160 322 C200 334 260 320 300 320')
OBJ['marteau']=F('M92 252 L188 246 L190 278 L94 284 Z',C)+F('M134 282 L156 280 L164 374 L142 376 Z',Y)+fil('M0 320 C40 320 90 334 137 318 L134 282 L94 284 L92 252 L188 246 L190 278 L156 280 L164 374 L142 376 L137 318 M188 248 C208 246 216 256 222 270 L190 270 M160 324 C200 336 260 320 300 320')
OBJ['livre']=F('M70 272 C96 260 126 262 150 276 C174 262 204 260 230 270 L230 356 C204 346 174 348 150 362 C126 348 96 348 70 358 Z',W)+fil('M0 320 C24 320 48 326 70 318 L70 272 C96 260 126 262 150 276 C174 262 204 260 230 270 L230 356 C204 346 174 348 150 362 C126 348 96 348 70 358 L70 318 M150 276 L150 362 M88 288 C104 282 120 284 134 290 M88 308 C104 302 120 304 134 310 M168 290 C182 284 198 282 214 286 M168 310 C182 304 198 302 214 306 M230 318 C252 326 278 320 300 320')
OBJ['calcul']=F('M94 246 L206 244 L208 368 L92 370 Z',W)+re_(108,258,86,26,C)+''.join(re_(108+i*32,296+j*24,22,16,(Y,R,C)[(i+j)%3]) for i in range(3) for j in range(3))+fil('M0 320 C30 320 60 328 93 316 L94 246 L206 244 L208 368 L92 370 L93 316 M108 284 L194 283 M207 318 C240 328 270 320 300 320')
OBJ['ecran']=F('M72 250 L228 248 L230 360 L70 362 Z',C)+fil('M0 320 C22 320 46 326 70 316 L72 250 L228 248 L230 360 L70 362 L70 316 M230 316 C252 326 278 320 300 320')+P('M118 308 L142 330 L186 280','none',B,9)
OBJ['tel']=F('M122 252 L180 250 L182 354 L120 356 Z',W)+re_(132,268,38,22,C)+re_(132,298,38,14,Y)+re_(132,320,38,14,R)+fil('M0 320 C30 320 90 336 121 318 L122 252 L180 250 L182 354 L120 356 L121 318 M181 318 C210 334 270 320 300 320')
OBJ['noeud']=fil('M0 320 C30 324 60 330 84 318')+fil(cr([(84,318)]+noeud(150,306,58,21)+[(216,318)]))+fil('M216 318 C240 330 270 320 300 320')
OBJ['corrige']=F('M86 246 L214 244 L216 364 L84 366 Z',W)+fil('M0 320 C30 320 56 326 85 316 L86 246 L214 244 L216 364 L84 366 L85 316 M215 316 C244 328 270 320 300 320')+P('M104 272 L170 270 M104 294 L190 292 M104 316 L150 315',w=3)+P('M100 296 C130 286 160 300 196 288 M196 288 C160 296 130 304 102 300','none','#E0432F',4)+P('M160 330 L174 344 L200 316','none',B,6)
def noir_sans(b): # aplats sans contour
  return re.sub(r'(<(?:path|circle) [^>]*fill="(?!none)[^"]+"[^>]*?) stroke="#1E1B2B" stroke-width="[\d.]+"',r'\1',b).replace(f'stroke="{I}" stroke-width="37"','stroke="none" stroke-width="0"')
def recol(b,m):
  return re.sub(r'#[0-9A-Fa-f]{6}',lambda k:m.get(k[0].upper(),m.get('*',k[0])) ,b)
def bulle(x,y,w,h,f=W,g=1):
  q=x+w*(.25 if g else .75)
  return P(f'M{x+20} {y} L{x+w-20} {y+2} C{x+w+4} {y+2} {x+w+2} {y+h} {x+w-22} {y+h} L{q+26} {y+h} L{q+(-14 if g else 22)} {y+h+26} L{q} {y+h} L{x+20} {y+h} C{x-4} {y+h} {x-2} {y} {x+20} {y} Z',f)
def feuille(x,y,t,r=0,f=W):return f'<g transform="rotate({r} {x+45} {y+55})">'+P(f'M{x} {y} L{x+88} {y-2} L{x+90} {y+112} L{x-2} {y+114} Z',f)+f'<text x="{x+44}" y="{y+40}" text-anchor="middle" font-family="Young Serif, Georgia, serif" font-size="25" fill="{I}">{t}</text>'+P(f'M{x+14} {y+62} L{x+74} {y+61} M{x+14} {y+78} L{x+74} {y+77} M{x+14} {y+94} L{x+50} {y+93}','none',B,3)+'</g>'
def env(x,y,f=Y):return P(f'M{x} {y} L{x+64} {y-2} L{x+66} {y+42} L{x-1} {y+44} Z M{x} {y} L{x+33} {y+26} L{x+64} {y-2}',f)
GS=sol(480)
cuisiniere=lambda **k:personne(4,'chignon',I,R,acc=TABLIER,avant=BANDEAU,**k)
coord=lambda **k:personne(0,'court',G,Y,acc=COL,lun=1,**k)
jardin=lambda **k:personne(2,'boucles','#5B2E22',V,acc=BRET,**k)
accueil=lambda **k:personne(3,'foulard',Y,M,**k)
SIT={}
SIT['seule']=(fil('M-10 70 C60 40 90 150 150 190')+fil('M-10 230 C40 190 90 260 150 250')+fil('M490 60 C420 30 400 150 330 190')+fil('M490 220 C440 190 400 260 330 250')+fil(cr([(150,60)]+noeud(246,46,38,17)+[(330,70),(400,20),(490,10)]))
  +T(personne(3,'carre','#5B2E22',R,pose='tel',mood='inquiet'),90,0)+GS+bulle(6,84,96,54,Y)+P('M26 110 L80 109','none',I,3)+env(8,250,C)+env(404,86,R)+bulle(384,236,92,54,W,0)+P('M404 262 L454 261','none',I,3))
SIT['versions']=T(personne(1,'queue','#B5472F',V,pose='ecarte',mood='surpris'),90,0)+GS+feuille(30,290,'v1',-7)+feuille(136,284,'v2',4,'#CFE0FF')+feuille(244,286,'final',-3,Y)+feuille(350,288,'final 2',7,R)
SIT['quivient']=T(coord(pose='ecarte',mood='inquiet',dx=6),-6,78,.8)+T(personne(3,'casquette',B,N,barb=1,bc='#C65F3A',pose='ecarte',mood='surpris',dx=-6),246,78,.8)+GS+fil('M204 60 C196 16 282 10 280 56 C280 86 242 84 242 116',7)+O(242,142,6,B,B)
SIT['ecoute']=T(cuisiniere(pose='ecarte',mood='inquiet',dx=8),-6,78,.8)+T(joseph('ferme','menton',dx=-6),246,78,.8)+GS+bulle(128,4,150,96)+P(cr(noeud(203,52,34,17)),'none',B,4.5)
SIT['montre']=T(joseph('grand','tient',objet=OBJ['ecran'].replace('M0 320 C22 320 46 326 70 316','M70 316'),dx=8),0,78,.8)+T(coord(pose='menton',mood='sourire',dx=-7),236,78,.8)+GS
SIT['essaie']=T(jardin(objet=OBJ['tel'],mood='pense'),0,78,.8)+T(joseph('surpris','menton',dx=-9,cheveu='chignon'),236,78,.8)+GS+bulle(166,14,132,62,Y,1)+f'<text x="232" y="54" text-anchor="middle" font-family="Young Serif, Georgia, serif" font-size="25" fill="{I}">Ça coince</text>'
SIT['corrige']=T(joseph('pense','tient',objet=OBJ['corrige'],dx=0),90,0)+GS
SIT['tourne']=T(cuisiniere(objet=OBJ['marmite'],mood='grand'),-8,148,.62)+T(coord(objet=OBJ['planning'],mood='sourire'),160,148,.62)+T(jardin(objet=OBJ['plante'],mood='grand'),328,148,.62)+GS
SIT['tire']=T(personne(2,'court',I,W,pose='tire',mood='agace',dx=6),-22,78,.8)+T(personne(4,'raides',I,Y,pose='tire',mood='agace',dx=6),262,78,.8,m=1)+GS+fil('M166 334 L214 334')+fil(cr(noeud(240,334,28,21)))+fil('M266 334 L314 334')+P('M206 290 L196 274 M240 286 L240 266 M274 290 L284 274')
SIT['relie']=T(accueil(mood='grand',pose='tire',dx=6),-22,78,.8)+T(personne(0,'chauve',I,R,lun=1,pose='tire',mood='grand',dx=6),262,78,.8,m=1)+GS+fil('M-10 340 C60 330 110 340 166 334 C200 350 210 300 190 300 C176 304 186 344 240 340 C290 340 306 304 292 300 C276 300 284 346 314 334 C370 340 430 330 490 340')

LIL='#C9B8FF';VE='#8CCFA0';CB='#C65F3A'
def drape(f):return P('M112 190 C128 208 170 212 188 190 C214 206 212 262 188 290 C176 258 148 222 112 190 Z',f)+P('M140 204 C160 218 178 236 186 262',w=2.4)
COSTUME=P('M126 186 L150 262 L176 186 L164 184 L150 196 L136 184 Z',W)+P('M144 200 L157 200 L160 212 L154 262 L146 262 L141 212 Z',B,I,2.8)+P('M124 187 C112 214 120 240 148 292 L148 392 M178 187 C188 214 180 240 152 292',w=3)+P('M206 300 L226 298',w=3)
VESTE=P('M126 186 L150 262 L176 186 C164 200 138 200 126 186 Z',W)+P('M124 187 C112 214 120 240 148 292 L148 392 M178 187 C188 214 180 240 152 292',w=3)
FEM=P('M150 214 C166 214 176 226 176 240 C176 254 166 265 150 265 C134 265 124 254 124 240 C124 226 134 214 150 214 Z M150 265 L150 298 M136 283 L164 283','none',B,6)
CASQ=P('M106 128 C98 62 202 56 196 128','none',I,8)+P('M98 116 C92 116 92 146 100 148 L110 146 L110 116 Z M190 116 L190 146 L202 146 C208 142 208 118 202 116 Z',B)
BEBE=P('M96 250 C100 330 200 334 206 248 C186 270 118 272 96 250 Z',Y)+O(150,248,25,PEAUX[2])+P('M141 250 C143 254 147 254 149 250 M154 250 C156 254 160 254 162 250',w=2.4)+P('M128 238 C134 220 166 220 172 238 C160 230 140 230 128 238 Z',I)
def roue(x):return f'<ellipse cx="{x}" cy="335" rx="14" ry="51" fill="{W}" stroke="{I}" stroke-width="12"></ellipse><ellipse cx="{x}" cy="335" rx="14" ry="51" fill="none" stroke="{B}" stroke-width="6.4"></ellipse>'+P(f'M{x} 290 L{x} 380 M{x-7} 310 L{x+7} 360 M{x+7} 310 L{x-7} 360',w=1.6)
# une personne assise dans un fauteuil roulant, vue de face
def fauteuil(**o):
  corps,mains=personne(3,'ras',I,Y,**{'dx':-5,'mood':'grand',**o,'objet':'','mains':2,'bas':322})
  dos=P('M92 262 L92 172 C92 164 88 162 80 163 L62 166 M208 262 L208 172 C208 164 212 162 220 163 L238 166',w=7)
  jambe=lambda s:f'<g transform="translate({0 if s else 300} 0) scale({1 if s else -1} 1)">'+P('M96 288 C96 264 104 262 122 262 C142 262 149 270 149 290 L144 372 L106 372 Z','#4A5478')+P('M100 386 C98 372 108 364 122 364 C137 364 146 372 145 386 Z',R)+'</g>'
  assise=P('M84 276 L216 276 L214 296 L86 296 Z',B)
  pied=P('M92 389 L148 389 M152 389 L208 389',w=5)
  return dos+T(corps,27,16,.82)+assise+jambe(1)+jambe(0)+pied+roue(76)+roue(224)+fil('M0 320 C18 320 32 322 55 322 M245 322 C268 322 282 320 300 320')+T(mains,27,16,.82)
OBJ['velo']=O(98,336,34,W,'none',0)+O(204,336,34,W,'none',0)+fil('M0 320 C24 320 44 326 64 336 C64 314 80 302 98 302 C118 302 132 318 132 336 C132 356 118 370 98 370 C80 370 64 356 64 336 M98 336 L122 288 L176 286 L148 338 L98 336 M148 338 L116 276 M104 276 L128 275 M176 286 L204 336 M172 270 L176 286 M160 268 L180 270 C190 272 190 282 184 284 M238 336 C238 356 222 370 204 370 C186 370 170 356 170 336 C170 316 186 302 204 302 C222 302 238 316 238 336 C252 326 276 320 300 320')
OBJ['mallette']=F('M80 284 L222 282 L224 364 L82 366 Z',Y)+fil('M0 320 C30 320 60 328 81 316 L80 284 L222 282 L224 364 L82 366 L81 316 L223 314 M124 283 C122 258 128 254 150 254 C174 254 180 258 178 282 M142 308 L160 308 L160 324 L142 324 Z M224 316 C250 326 276 320 300 320')
OBJ['terre']=O(150,310,52,C,'none',0)+F('M112 290 C124 270 146 272 146 284 C146 296 128 296 128 308 C128 318 114 312 104 304 Z M160 300 C176 288 196 296 200 310 C196 332 180 344 170 338 C160 330 166 316 160 300 Z',VE)+fil('M0 320 C40 320 70 330 98 312 C98 282 122 258 150 258 C180 258 202 282 202 310 C202 340 180 362 150 362 C122 362 98 340 98 312 M202 314 C230 330 270 320 300 320')
def gens(k,**o):
  d=dict(
   accueil=lambda:personne(3,'queue',I,M,acc=COL,**{'objet':OBJ['cle'],'mood':'grand',**o}),
   affaires=lambda:personne(1,'raie','#5B2E22','#4A5478',acc=COSTUME,**{'objet':OBJ['mallette'],'mood':'sourire','dx':5,**o}),
   feministe=lambda:personne(0,'court','#5B2E22',Y,**{'pose':'poing','mood':'grand',**o}),
   ecolo=lambda:personne(2,'queue','#5B2E22',VE,acc=BRET,**{'objet':OBJ['velo'],'dx':5,'tilt':4,**o}),
   soignante=lambda:personne(4,'foulard',C,W,acc=drape(C),**{'objet':OBJ['tasse'],'dx':-5,'tilt':-4,**o}),
   prof=lambda:personne(1,'foulard',R,'#1B3FBE',acc=drape(R),lun=1,**{'objet':OBJ['livre'],**o}),
   fauteuil=lambda:fauteuil(**o),
   parent=lambda:personne(4,'tresses','#7A3B2A',R,**{'objet':BEBE,'mood':'ferme',**o}),
   turban=lambda:personne(3,'turban',B,W,barb=1,bc='#8A6A55',acc=COL,**{'objet':OBJ['calcul'],**o}),
   jeune=lambda:personne(1,'carre',LIL,N,avant=CASQ,**{'objet':OBJ['tel'],'dx':-4,'tilt':-5,**o}),
   ancienne=lambda:personne(0,'chignon',G,V,lun=1,acc=COL,**{'objet':OBJ['plante'],'mood':'grand',**o}),
   planete=lambda:personne(2,'boucles',CB,LIL,acc=BRET,**{'objet':OBJ['terre'],'dx':-5,'tilt':-5,**o}),
   patronne=lambda:personne(4,'raides',I,'#4A5478',acc=VESTE,**{'objet':OBJ['ecran'],**o}),
   cuisine=lambda:cuisiniere(**{'objet':OBJ['marmite'],'dx':-7,'tilt':-6,**o}),
   coord=lambda:coord(**{'objet':OBJ['planning'],'dx':6,'tilt':5,**o}),
   festival=lambda:personne(3,'casquette',B,N,barb=1,bc=CB,**{'objet':OBJ['micro'],'mood':'grand',**o}),
   technique=lambda:personne(0,'chauve',I,R,lun=1,**{'objet':OBJ['marteau'],**o}))
  return d[k]()
# ---- situations avec tout le monde
_g=lambda k,x,y=78,s=.8,m=0,**o:T(gens(k,**{'objet':'','tilt':0,**o}) if k!='jo' else joseph(**o),x,y,s,m=m)
SIT['tire']=_g('affaires',-22,pose='tire',mood='agace',dx=6)+_g('feministe',262,m=1,pose='tire',mood='agace',dx=6)+GS+fil('M166 334 L214 334')+fil(cr(noeud(240,334,28,21)))+fil('M266 334 L314 334')+P('M206 290 L196 274 M240 286 L240 266 M274 290 L284 274')
SIT['relie']=_g('affaires',-22,pose='tire',mood='grand',dx=6)+_g('feministe',262,m=1,pose='tire',mood='grand',dx=6)+GS+fil('M-10 340 C60 330 110 340 166 334 C200 350 210 300 190 300 C176 304 186 344 240 340 C290 340 306 304 292 300 C276 300 284 346 314 334 C370 340 430 330 490 340')
SIT['versions']=T(gens('patronne',objet='',pose='ecarte',mood='surpris'),90,0)+GS+feuille(30,290,'v1',-7)+feuille(136,284,'v2',4,'#CFE0FF')+feuille(244,286,'final',-3,Y)+feuille(350,288,'final 2',7,R)
SIT['quivient']=_g('soignante',-6,pose='ecarte',mood='inquiet',dx=6)+_g('turban',246,pose='ecarte',mood='surpris',dx=-6)+GS+fil('M204 60 C196 16 282 10 280 56 C280 86 242 84 242 116',7)+O(242,142,6,B,B)
SIT['ecoute']=_g('accueil',-6,pose='ecarte',mood='inquiet',dx=8)+_g('jo',246,mood='ferme',pose='menton',dx=-6)+GS+bulle(128,4,150,96)+P(cr(noeud(203,52,34,17)),'none',B,4.5)+'<g class="question">'+bulle(408,82,68,54)+f'<text x="442" y="122" text-anchor="middle" font-family="Young Serif, Georgia, serif" font-size="38" fill="{B}">?</text></g>'
SIT['montre']=_g('jo',0,mood='grand',pose='tient',objet=OBJ['ecran'].replace('M0 320 C22 320 46 326 70 316','M70 316').replace('M230 316 C252 326 278 320 300 320',''),dx=8)+_g('ancienne',236,pose='menton',mood='sourire',dx=-7)+GS
SIT['essaie']=_g('jeune',0,objet=OBJ['tel'].replace('M181 318 C210 334 270 320 300 320',''),mood='pense')+_g('jo',236,mood='surpris',pose='menton',dx=-9)+GS+bulle(166,14,132,62,Y,1)+f'<text x="232" y="54" text-anchor="middle" font-family="Young Serif, Georgia, serif" font-size="25" fill="#1E1B2C">Ça coince</text>'
SIT['tourne']=T(gens('soignante'),-8,148,.62)+T(gens('fauteuil'),160,148,.62)+T(gens('planete'),328,148,.62)+GS
SIT['reunion']=_g('affaires',-14,148,.62,objet='',pose='ecarte',mood='grand',dx=5)+_g('jeune',152,148,.62,pose='menton',mood='ferme')+_g('technique',318,148,.62,pose='menton',mood='ferme',dx=-5)+GS+bulle(56,44,210,84,W,1)+P('M80 70 L240 69 M80 88 L236 87 M80 106 L190 105','none',I,3)+f'<text x="318" y="112" font-family="Young Serif, Georgia, serif" font-size="26" fill="{B}">zz</text><text x="352" y="86" font-family="Young Serif, Georgia, serif" font-size="34" fill="{B}">z</text>'
SIT['cle']=_g('ecolo',-6,pose='ecarte',mood='surpris',dx=6)+_g('technique',246,pose='tel',mood='inquiet',dx=-5)+GS+bulle(160,10,150,66,W,0)+f'<text x="235" y="53" text-anchor="middle" font-family="Young Serif, Georgia, serif" font-size="26" fill="{I}">La clé ?</text>'
SIT['heure']=T(gens('feministe',pose='poing'),-14,148,.62)+T(gens('prof',objet='',pose='salut',mood='grand'),152,148,.62)+T(gens('turban',objet='',pose='salut',mood='grand'),318,148,.62)+GS+O(240,66,42,W)+fil('M240 66 L240 40 M240 66 L262 76',5)+P('M170 40 L186 48 M310 40 L294 48 M240 6 L240 14')
# ---- le prix : un petit noeud, un gros noeud, et Joseph qui mesure avant de commencer
def pelote(r,tours,seed):
  k=[(150+math.cos(i*2.35+seed)*r*(.62+.42*math.sin(i*1.3)),304+math.sin(i*2.35+seed)*r*(.56+.42*math.cos(i*.9))) for i in (j*.42 for j in range(int(tours/.42)))];a,b=k[0],k[-1]
  return fil(f'M58 318 C84 330 {a[0]-26:.0f} {a[1]+14:.0f} {a[0]:.0f} {a[1]:.0f}')+fil(f'M{b[0]:.0f} {b[1]:.0f} C{b[0]+26:.0f} {b[1]+14:.0f} 216 330 242 318')+fil(cr(k))
def ruban(d,larg=13):return P(d,'none',I,larg+5)+P(d,'none',Y,larg)
def graduations(p,larg=13):
  o=''
  for i in range(1,len(p)-1):
    (x0,y0),(x,y),(x1,y1)=p[i-1],p[i],p[i+1];l=math.hypot(x1-x0,y1-y0) or 1;u,v=-(y1-y0)/l,(x1-x0)/l;h=larg*(.95 if i%3==0 else .5)
    o+=f'M{x+u*larg/2:.1f} {y+v*larg/2:.1f} L{x+u*(larg/2-h):.1f} {y+v*(larg/2-h):.1f} '
  return P(o.strip(),'none',I,1.8)
def _courbe(a,b,c,d,n):return [tuple((1-t)**3*a[j]+3*(1-t)**2*t*b[j]+3*(1-t)*t*t*c[j]+t**3*d[j] for j in(0,1)) for t in(i/n for i in range(n+1))]
_a,_b,_c,_d=(190,366),(226,394),(322,396),(368,342)
SIT['prix']=(_g('ancienne',-8,148,.62,objet=pelote(19,9,3),mood='sourire',dx=6)+_g('technique',160,148,.62,objet=pelote(92,24,.6),mood='surpris',dx=5)
 +ruban(f'M{_a[0]} {_a[1]} C{_b[0]} {_b[1]} {_c[0]} {_c[1]} {_d[0]} {_d[1]}')+graduations(_courbe(_a,_b,_c,_d,26))+P('M184 356 L195 361 L188 378 L177 373 Z','#4A5478')
 +_g('jo',328,148,.62,objet=O(234,312,27,Y)+O(234,312,11,W),mood='pense',dx=-9)+GS)
