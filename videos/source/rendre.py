import sys,subprocess,time,base64,io,os
from playwright.sync_api import sync_playwright
D=75.4;IPS=60;m=sys.argv[1];port=8281+(int(m) if m.isdigit() else 5)
s=subprocess.Popen(['python3','-I','-m','http.server',str(port),'--bind','127.0.0.1'],stdout=-3,stderr=-3);time.sleep(.8)
try:
    with sync_playwright() as p:
        b=p.chromium.launch();g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto(f'http://127.0.0.1:{port}/film.html');g.evaluate('prep3()')
        MO='vue' if m=='vues' else 'image'
        im=lambda t:base64.b64decode(g.evaluate("t=>{"+MO+"(t);return sortie.toDataURL('image/jpeg',.93)}",t).split(',')[1])
        if m=='vues':
            from PIL import Image
            n=int(sys.argv[3]) if len(sys.argv)>3 else 9;V=[float(x) for x in sys.argv[2].split(',')];w=2430//n;h=w*16//9;o=Image.new('RGB',(n*(w+4),-(-len(V)//n)*(h+4)),'black')
            for i,t in enumerate(V):o.paste(Image.open(io.BytesIO(im(t))).resize((w,h)),(i%n*(w+4),i//n*(h+4)))
            o.save('planche.png')
        else:
            k=int(m);N=int(D*IPS);B=[0,10.1,21.7,29.28,42.5,54.1,75.4];a,z=[round(v*IPS) for v in B[k:k+2]]
            f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(IPS),'-c:v','mjpeg','-i','-','-vf','scale=out_range=tv,format=yuv420p','-c:v','libx264','-crf','16','-preset','veryfast','-r',str(IPS),f'part{k}.tmp.mp4'],stdin=subprocess.PIPE)
            for i in range(a,z):f.stdin.write(im(i/IPS))
            f.stdin.close();assert f.wait()==0;os.rename(f'part{k}.tmp.mp4',f'part{k}.mp4');print('fini',k)
finally:s.terminate()
