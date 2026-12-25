"""Fabrique les PDF a taille reelle, les apercus et la page de visite.
Il faut : pip install segno pypdf pillow playwright (et : playwright install chromium)
Pour avoir le telephone sur les cartes : l'ecrire dans telephone.txt, a cote de ce fichier (il n'est jamais envoye sur GitHub)."""
import io,base,cartes,flyers
from base import B_,ORD,LA
from pypdf import PdfWriter,PdfReader
from playwright.sync_api import sync_playwright
from PIL import Image
SORTIE=LA.parent;POL=(SORTIE.parent/'polices').as_uri()
PIECES=[('carte-1-coeur','Le cœur','85 × 55 mm','C1-Coeur'),('carte-2-noeud','Le nœud','85 × 55 mm','C2-Noeud'),('carte-3-nuit','La nuit','85 × 55 mm','C3-Nuit'),('carte-4-a-ecrire','La carte à écrire','85 × 55 mm','C4-Ecrire'),('carte-5-carree','La carrée','65 × 65 mm','C5-Carree'),('carte-6-pliante','La pliante','170 × 55 mm ouverte','C6-Pliante'),('carte-7-marque-page','Le marque-page','50 × 150 mm','C7-Marque'),
 ('flyer-1-de-main-en-main','De main en main','A5','F1-'),('flyer-2-la-question','La question','A5','F2-'),('flyer-3-la-nuit','La nuit','A6','F3-'),('flyer-4-le-fil','Le fil','99 × 210 mm','F4-'),
 ('postale-1-une-seule-personne','Une seule personne','A6, avec le dos',('P1-Postale','P4-Postale-dos')),('postale-2-final-2','« final 2 »','A6, avec le dos',('P2-Postale','P4-Postale-dos')),('postale-3-qui-vient','Qui vient ?','A6, avec le dos',('P3-Postale','P4-Postale-dos')),
 ('affiche-1-a-languettes','À languettes','A4','A1-'),('affiche-2-grand-noeud','Le grand nœud','A3','A2-')]
STYLE=f'<style>@font-face{{font-family:"Young Serif";src:url({POL}/young-serif.woff2)}}@font-face{{font-family:Atkinson;src:url({POL}/atkinson-400.woff2)}}@font-face{{font-family:Atkinson;font-weight:700;src:url({POL}/atkinson-700.woff2)}}html,body{{margin:0;overflow:hidden;-webkit-print-color-adjust:exact}}</style>'
blocs={}
with sync_playwright() as p:
  b=p.chromium.launch();g=b.new_page()
  tmp=LA/'_tmp.html'
  for f,titre,taille,cle in PIECES:
    noms=list(cle) if isinstance(cle,tuple) else [n for n in ORD if n.startswith(cle)]
    w_=PdfWriter();im=[]
    for n in noms:
      q=B_[n];tmp.write_text('<!doctype html><meta charset="utf-8">'+STYLE+q['html'],encoding='utf-8')
      z=min(3,900/(q['w']*base.PX));c=b.new_context(viewport={'width':round(q['w']*base.PX),'height':round(q['h']*base.PX)},device_scale_factor=z);g=c.new_page();g.goto(tmp.as_uri());g.evaluate('document.fonts.ready')
      im.append((n,q,Image.open(io.BytesIO(g.screenshot())).convert('RGB')))
      w_.add_page(PdfReader(io.BytesIO(g.pdf(width=f"{q['w']}mm",height=f"{q['h']}mm",print_background=True,page_ranges='1'))).pages[0]);c.close()
    w_.write(str(SORTIE/f'{f}.pdf'))
    vues=''
    for i,(n,q,x) in enumerate(im):
      a=f'apercus/{f}-{i+1}.webp';x.save(SORTIE/a,quality=88)
      vues+=f'<a href="{a}"><img src="{a}" width="{x.width}" height="{x.height}" loading="lazy" alt="{q["titre"]}"></a>'
    genre=f.split('-')[0];blocs.setdefault(genre,[]).append(f'<li><div class="vues">{vues}</div><h3>{titre}</h3><p>{taille}. <a href="{f}.pdf">Ouvrir le PDF</a></p></li>')
  tmp.unlink();b.close()
NOMS=dict(carte='Cartes de visite',flyer='Flyers',postale='Cartes postales',affiche='Affiches')
corps=''.join(f'<section><h2>{NOMS[k]}</h2><ul>{"".join(v)}</ul></section>' for k,v in blocs.items())
(SORTIE/'index.html').write_text(f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Supports imprimés, Joseph Beurier</title>
<meta name="robots" content="noindex">
<link rel="icon" href="../images/icone.svg" type="image/svg+xml">
<style>
@font-face{{font-family:"Young Serif";src:url(../polices/young-serif.woff2)}}
@font-face{{font-family:Atkinson;src:url(../polices/atkinson-400.woff2)}}
body{{margin:0 auto;max-width:1160px;padding:40px 20px 80px;background:#E6EEFF;color:#1E1B2B;font:18px/1.5 Atkinson,Arial,sans-serif}}
h1,h2,h3{{font-family:"Young Serif",Georgia,serif;font-weight:400;line-height:1.15;margin:0}}
h1{{font-size:clamp(34px,6vw,56px)}}h2{{font-size:32px;margin-top:64px}}h3{{font-size:22px;margin-top:14px}}
p{{margin:4px 0 0}}a{{color:#1B3FBF}}
ul{{list-style:none;margin:24px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:44px 32px}}
.vues{{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start}}
.vues a{{flex:1 1 140px;min-width:0}}.vues img{{display:block;width:100%;height:auto}}
</style>
</head>
<body>
<h1>Supports imprimés</h1>
<p>Premières maquettes. Chaque PDF est à taille réelle : imprimer à 100 %, sans ajuster à la page. Touchez une image pour l’agrandir.</p>
{corps}
</body>
</html>
''',encoding='utf-8')
print(len(PIECES),'pieces')
