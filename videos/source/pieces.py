# exporte les morceaux dessinés du site (cheveux, crâne, vêtements, mains...) pour les animer
import sys,re,json
sys.path.insert(0,'../../dessins')
import kit as K
from kit import *
def ops(s):
    o=[]
    for m in re.finditer(r'<(path|circle|ellipse|g)\b([^>]*)>',s):
        a=dict(re.findall(r'([\w-]+)="([^"]*)"',m[2]))
        if m[1]=='g':continue
        if m[1]=='path':d=a['d']
        elif m[1]=='circle':
            x,y,r=(float(a[k]) for k in('cx','cy','r'));d=f'M{x-r} {y}A{r} {r} 0 1 1 {x+r} {y}A{r} {r} 0 1 1 {x-r} {y}Z'
        else:
            x,y,r,q=(float(a[k]) for k in('cx','cy','rx','ry'));d=f'M{x-r} {y}A{r} {q} 0 1 1 {x+r} {y}A{r} {q} 0 1 1 {x-r} {y}Z'
        o.append([d,a.get('fill','none'),a.get('stroke','none'),float(a.get('stroke-width',0)),1 if a.get('fill-rule')=='evenodd' else 0])
    return o
def main0(p):return ops(main(0,0,p))
def tronc(f):return P('M126 188 C96 196 74 206 65 238 C58 286 74 350 82 414 C120 424 182 424 219 413 C227 350 243 286 236 238 C228 206 205 196 175 188 C162 202 140 202 126 188 Z',f)
def perso(peau,chev,ch,haut,acc='',avant='',barb=0,bc=None,lun=0,jo=None,sol=0,court=0,bas=640,tatou=0):
    p=PEAUX[peau];a,z=jo_chev(jo) if jo else cheveux(chev,ch)
    return dict(peau=p,haut=haut,court=court,barbe=barb,lun=lun,tatou=tatou,poilc=(JH if jo else ch),tronc=ops(tronc(haut)),arr=ops(a),cou=ops(cou(p)),buste=ops(buste(haut,bas)),acc=ops(acc.replace(' 392',f' {bas}')),crane=ops(crane(p)),
      poil=ops(barbe(JH if jo else (bc or ch))) if barb else [],devant=ops(z+(SOL if sol else '')+avant),main=main0(p),paume=ops(paume(0,0,p)))
C_={'elle':perso(0,'court',G,Y,acc=COL,lun=1),
 'jo':perso(1,None,None,W,jo='chignon',barb=1,sol=1,court=1,tatou=1),
 'mamie':perso(0,'chignon','#E4E2EC',K.LIL,lun=1,acc=COL),
 'boucles':perso(2,'boucles','#C65F3A','#8CCFA0',acc=BRET),
 'casq':perso(3,'casquette',B,N,barb=1,bc='#3A2A25'),
 'cost':perso(1,'raie','#5B2E22','#4A5478',acc=K.COSTUME),
 'cuis':perso(4,'chignon',I,R,acc=TABLIER,avant=BANDEAU),
 'queue':perso(3,'queue',I,M,acc=COL),
 'jeune':perso(1,'carre',K.LIL,N,avant=K.CASQ),
 'turban':perso(3,'turban',B,W,barb=1,bc='#8A6A55',acc=COL),
 'tresses':perso(4,'tresses','#7A3B2A',R),
 'raides':perso(4,'raides',I,V)}
json.dump(dict(p=C_,araignee=ops(ARAIGNEE),lys=ops(LYS)),open('pieces.json','w'))
print({k:sum(len(v) for v in c.values() if isinstance(v,list)) for k,c in C_.items()})
