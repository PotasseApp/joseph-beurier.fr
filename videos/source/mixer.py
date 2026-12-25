import numpy as np,json,subprocess
from voix import lire,SR,DUREE
N=int(SR*DUREE);t=np.arange(N)/SR;V=np.load('voix.npy');db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
def norme(x,cible):
    e=np.array([np.sqrt((x[i:i+4800]**2).mean()) for i in range(0,len(x)-4800,2400)]);return x*10**(cible/20)/np.sqrt((e[e>e.max()*.1]**2).mean())
M=np.zeros((N,2));X=np.zeros((N,2))
def pose(b,x,at,d=0,dur=None,fi=.02,fo=.3,g=0):
    s=x[int(d*SR):int((d+dur)*SR) if dur else None].copy()*10**(g/20);a,z=int(fi*SR),int(fo*SR);s[:a]*=np.linspace(0,1,a)[:,None];s[-z:]*=np.linspace(1,0,z)[:,None]**1.3;i=int(at*SR);s=s[:N-i];b[i:i+len(s)]+=s
co=norme(lire('m_comique.mp3',2),-20);pi=norme(lire('m_piano.mp3',2),-21);jo=norme(lire('m_joie.mp3',2),-19)
# comique : 132 à la minute, coupes calées sur les temps
B=60/132
pose(M,co,0,0,3.2,fo=.25);pose(M,co,2.95,2.95-4*B,7.4,fi=.2,fo=.2);pose(M,co,10.1,1.81,8.0,fi=.05,fo=.25);pose(M,co,17.9,10.35-B*1+.0,2.0,fi=.25,fo=.12);pose(M,co,19.55,13.0,1.3,fi=.01,fo=.3,g=1)
pose(M,pi,21.85,10.4,5.2,fo=.6,g=2)
pose(M,co,26.95,5.0,9.0,fi=.03,fo=.9,g=1)
pose(M,pi,37.05,10.4,5.6,fo=.6,g=4)
# joie : 120 à la minute
pose(M,jo,42.55,0,10.0,fi=.05,fo=.3,g=-3);pose(M,jo,52.45,2.4,1.9,fi=.3,fo=.2,g=-3);pose(M,jo,54.1,10.05,8.6,fi=.05,fo=.35,g=-1);pose(M,jo,62.6,.05,5.6,fi=.3,fo=.4,g=-3);pose(M,jo,68.0,19.45,7.5,fi=.08,fo=.6,g=1.5)
# bruitages, discrets
pa=norme(lire('s_papier.mp3',2),-26);ti=norme(lire('s_tic.mp3',2),-33);fo=norme(lire('s_foule.mp3',2),-26);cr=norme(lire('../film/sons/corde.mp3',2),-29);ou=norme(lire('../film/sons/outil.mp3',2),-27)
for at in(10.5,11.75,14.1,16.6,17.7):pose(X,pa,at,0,1.0,fo=.4,g=-4)
for i,at in enumerate((13.07,13.32,13.57)):pose(X,ou,at,g=-3+i)
pose(X,pa,19.6);pose(X,ti,21.8,0,5.0,fo=.4);pose(X,cr,34.6);pose(X,cr,35.6);pose(X,pa,27.95,0,.8,g=-3)
for at in(57.45,58.5,59.2,60.45):pose(X,ou,at)
pose(X,fo,68.4,0,3.2,fi=.3,fo=1.0)
p=(np.convolve(np.abs(V),np.ones(2400)/2400,'same')>.012).astype(float);K=int(.18*SR);c=np.cumsum(np.r_[np.zeros(K),p,np.zeros(K)]);p=np.clip((c[2*K:]-c[:-2*K])[:N]/(2*K)*1.4,0,1);p=np.convolve(p,np.ones(4800)/4800,'same')
g=10**((-1.5-8.5*p)/20);fin=np.clip((DUREE-t)/.5,0,1)
Y=(M*g[:,None]+X*10**(-3*p/20)[:,None]+V[:,None])*fin[:,None]
print('voix',round(db(V[int(43*SR):int(48*SR)]),1),'musique dessous',round(db((M*g[:,None])[int(43*SR):int(48*SR)]),1),'crête',abs(Y).max().round(2))
print('par s, musique+effets:',' '.join('%d'%db((M*g[:,None]+X)[i:i+SR]) for i in range(0,N,SR)));print('voix:',' '.join('%d'%max(-60,db(V[i:i+SR])) for i in range(0,N,SR)))
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','volume=1dB,alimiter=limit=.82:level=0:attack=3:release=80','son.wav'],input=Y.astype(np.float32).tobytes(),check=True)
