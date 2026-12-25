import json,numpy as np,subprocess
SR=48000;DUREE=70.8
# (qui, fichier, de, à, instant dans le film, niveau dB)
CL=[('jo','p3',0,2.25,.35,0),('jo','p3',2.25,5.4,2.9,0),('mamie','g2',.1,1.35,5.95,0),('elle','h2',0,1.5,7.08,0),
 ('jo','p3',5.6,8.05,8.67,0),('elle','h2',1.9,3.85,11.18,0),('elle','h2',4.08,4.75,13.08,0),('elle','h2',5.26,6.02,14.13,0),('elle','h2',6.42,8.95,15.22,1.5),
 ('jo','p3',13.5,15.75,19.41,0),('mamie','g2',2.6,3.75,21.8,0),('mamie','g2',4.6,5.12,23.05,-3),
 ('jo','p3',16.0,18.36,23.95,0),('boucles','r2',3.45,4.8,25.72,-1.5),('jo','p3',18.36,19.96,26.31,0),('cost','c2',.1,2.1,27.35,0),('raides','r2',0,1.85,28.95,0),('cost','c2',2.66,4.62,30.15,-3.5),('raides','r1',3.42,4.62,30.75,-5),('jo','p3',19.96,21.5,30.96,1.5),
 ('jo','p3',21.65,24.1,33.25,0),('elle','h2',9.36,11.15,36.05,-2),
 ('jo','p3',24.4,30.6,38.8,0),('jo','p3',30.6,33.15,45.4,0),('elle','h2',11.6,14.3,48.05,0),
 ('jo','p3',33.4,36.95,50.7,0),('jo','p3',36.95,38.7,54.45,0),('elle','h2',14.7,16.6,56.15,0),
 ('jo','p3',38.85,40.75,57.85,0),('mamie','g2',6.25,7.98,59.95,0),('elle','h2',16.9,18.98,61.6,0),('jo','p3',40.85,42.8,66.75,0)]
def lire(f,ch=1,af=None):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f]+(['-af',af] if af else [])+['-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float).reshape(-1,ch)
if __name__=='__main__':
    src={};S={};F=int(.015*SR);w=np.linspace(0,1,F);N=int(SR*DUREE);tot=np.zeros(N)
    for q,f,a,b,at,g in CL:
        if f not in src:
            x=lire(f+'.mp3',1,'highpass=f=75,acompressor=threshold=-28dB:ratio=2.2:attack=6:release=160')[:,0]
            e=np.array([np.sqrt((x[i:i+2400]**2).mean()) for i in range(0,len(x)-2400,1200)]);act=e[e>e.max()*.08];src[f]=x*(10**(-17.5/20)/np.sqrt((act**2).mean()))
        s=src[f][int(a*SR):int(b*SR)].copy();e=np.array([np.sqrt((s[i:i+2400]**2).mean()) for i in range(0,len(s)-2400,1200)]);s*=(10**(-18/20)/np.sqrt((e[e>e.max()*.1]**2).mean()))**.7*10**(g/20);s[:F]*=w;s[-F:]*=w[::-1];i=int(at*SR);s=s[:N-i];S.setdefault(q,np.zeros(N))[i:i+len(s)]+=s;tot[i:i+len(s)]+=s
    np.save('voix.npy',tot);n=SR//30;P={}
    for q,y in S.items():
        e=np.array([np.sqrt((y[i*n:(i+1)*n]**2).mean()) for i in range(int(DUREE*30))]);loc=np.array([np.percentile(e[max(0,i-30):i+30],92)+.02 for i in range(len(e))]);p=np.clip((e/loc-.12)/.72,0,1);p=np.convolve(p,[.2,.6,.2],'same')
        k=[]
        for i in range(len(e)):
            s=y[i*n:(i+1)*n]
            if e[i]<.003:k.append(0);continue
            A=abs(np.fft.rfft(s*np.hanning(len(s))));f=np.fft.rfftfreq(len(s),1/SR);k.append(float(A[(f>300)&(f<900)].sum()/(A[(f>300)&(f<3500)].sum()+1e-9)))
        P[q]=dict(p=[round(float(v),2) for v in p],k=[round(v,2) for v in k])
    json.dump(P,open('parole.json','w'));print({q:round(sum(v['p'])/30,1) for q,v in P.items()},'crête',abs(tot).max().round(2))
