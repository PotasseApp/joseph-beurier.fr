import json,numpy as np,subprocess
SR=48000;DUREE=75.4;IPS=60
# (qui, fichier, de, à, instant dans le film, niveau dB)
CL=[('jo','j4',0,2.32,.35,0),('jo','j4',2.32,6.95,2.97,0),('mamie','g2',.1,1.35,7.55,0),('elle','h2',0,1.5,8.7,0),
 ('jo','j4',6.95,11.25,10.1,0),('elle','h2',1.9,3.85,14.2,0),('elle','h2',4.08,4.75,16.0,0),('elle','h2',5.26,6.02,17.05,0),('elle','h2',6.42,8.95,18.15,1.5),
 ('jo','j4',11.92,14.47,22.07,0),('mamie','g2',2.6,3.75,24.75,0),('mamie','g2',4.6,5.12,26.0,-3),
 ('jo','j4',14.47,16.85,26.92,0),('boucles','r2',3.45,4.8,28.6,-1.5),('jo','j4',16.85,18.6,29.25,0),('cost','k2',0,1.95,30.95,0),('raides','q1',0,2.12,32.45,0),('cost','k1',2.7,4.7,33.85,-3.5),('raides','q2',4.0,5.15,34.4,-5),('jo','j4',18.6,20.32,34.9,1.5),
 ('jo','j4',20.32,22.86,37.22,0),('elle','h2',9.36,11.15,39.9,-2),
 ('jo','j4',22.86,28.82,42.76,0),('jo','j4',28.82,31.4,48.82,0),('elle','h2',11.6,14.3,51.4,0),
 ('jo','j4',31.42,34.95,54.12,0),('jo','j4',34.95,38.4,57.65,0),('elle','h2',14.7,16.6,60.85,0),
 ('jo','j4',38.42,40.42,62.67,0),('mamie','g2',6.25,7.98,64.7,0),('elle','h2',16.9,18.98,66.4,0),('jo','j4',40.42,42.24,71.55,0)]
def lire(f,ch=1,af=None):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f]+(['-af',af] if af else [])+['-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float).reshape(-1,ch)
if __name__=='__main__':
    src={};S={};F=int(.015*SR);w=np.linspace(0,1,F);N=int(SR*DUREE);tot=np.zeros(N)
    for q,f,a,b,at,g in CL:
        if f not in src:
            x=lire(f+'.mp3',1,'highpass=f=75,acompressor=threshold=-28dB:ratio=2.2:attack=6:release=160')[:,0]
            e=np.array([np.sqrt((x[i:i+2400]**2).mean()) for i in range(0,len(x)-2400,1200)]);act=e[e>e.max()*.08];src[f]=x*(10**(-17.5/20)/np.sqrt((act**2).mean()))
        s=src[f][int(a*SR):int(b*SR)].copy();e=np.array([np.sqrt((s[i:i+2400]**2).mean()) for i in range(0,len(s)-2400,1200)]);s*=(10**(-18/20)/np.sqrt((e[e>e.max()*.1]**2).mean()))**.7*10**(g/20);s[:F]*=w;s[-F:]*=w[::-1];i=int(at*SR);s=s[:N-i];S.setdefault(q,np.zeros(N))[i:i+len(s)]+=s;tot[i:i+len(s)]+=s
    np.save('voix.npy',tot);n=SR//IPS;P={}
    for q,y in S.items():
        e=np.array([np.sqrt((y[i*n:(i+1)*n]**2).mean()) for i in range(int(DUREE*IPS))]);loc=np.array([np.percentile(e[max(0,i-IPS):i+IPS],92)+.02 for i in range(len(e))]);p=np.clip((e/loc-.12)/.72,0,1);p=np.convolve(p,[.08,.17,.25,.25,.17,.08],'same')
        k=[]
        for i in range(len(e)):
            s=y[max(0,i*n-400):(i+1)*n+400]
            if e[i]<.003:k.append(0);continue
            A=abs(np.fft.rfft(s*np.hanning(len(s))));f=np.fft.rfftfreq(len(s),1/SR);k.append(float(A[(f>300)&(f<900)].sum()/(A[(f>300)&(f<3500)].sum()+1e-9)))
        P[q]=dict(p=[round(float(v),2) for v in p],k=[round(v,2) for v in k])
    json.dump(P,open('parole.json','w'));print({q:round(sum(v['p'])/30,1) for q,v in P.items()},'crête',abs(tot).max().round(2))
