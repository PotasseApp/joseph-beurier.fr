from kit import *
import math,re,pathlib
ICI=pathlib.Path(__file__).parent
# ---------- le bouton jour / nuit : une lune le jour, un soleil la nuit
BOUTON_MODE=('<button type="button" id="mode" aria-label="Passer en mode nuit">'
 '<svg class="lune" viewBox="0 0 32 32" aria-hidden="true"><path d="M20.4 4.6 C13.2 4.2 6 9 5.6 16.6 C5.4 23.8 11.4 28.2 17.8 27.4 C22.2 26.9 25.6 24.2 27 20.6 C22.6 22.4 17.4 20.8 15.6 16.4 C13.8 12 16 7.2 20.4 4.6 Z"/></svg>'
 '<svg class="soleil" viewBox="0 0 32 32" aria-hidden="true"><path d="M16.2 9.6 C20 9.5 22.6 12.4 22.5 16.1 C22.4 19.8 19.8 22.5 16 22.4 C12.2 22.3 9.5 19.7 9.6 15.9 C9.7 12.3 12.4 9.7 16.2 9.6 Z"/><path d="M16 2.6 L16.2 5.6 M25.6 6.6 L23.4 8.8 M29.4 16 L26.5 16.2 M25.5 25.6 L23.3 23.3 M16 29.4 L15.9 26.4 M6.5 25.5 L8.7 23.4 M2.6 16.1 L5.5 16 M6.6 6.5 L8.8 8.7"/></svg></button>')
# ---------- reglages du site
BROUILLON=True        # True : les moteurs de recherche ignorent le site. Passer a False a la mise en ligne definitive.
HEBERGEUR='github'    # 'github' maintenant, 'infomaniak' quand le site y sera.
SIRET=''              # a remplir des l'immatriculation, avec ADRESSE et TELEPHONE
ADRESSE=''
TELEPHONE=''
MISE_A_JOUR='25 décembre 2026'
# ---------- trait tremble, cuit dans les coordonnees (pas de filtre a calculer)
def br(x,y):return (2.0*math.sin(.047*x+.029*y+1.3)+1.1*math.sin(.021*x-.083*y+.4),2.0*math.sin(.041*y-.033*x+2.1)+1.1*math.sin(.079*x+.027*y+3.7))
def tremble(d,k=.95):
  tk=re.findall(r'[MLCZ]|-?\d*\.?\d+',d)
  if re.search(r'[a-zABDEFGHIJKNOPQRSTUVWXY]',d):raise ValueError(d[:60])
  o=[];i=0;c=None;p=q0=(0,0)
  D=lambda x,y:'%.1f %.1f'%(x+k*br(x,y)[0],y+k*br(x,y)[1])
  def cub(a,b,e,f,n):
    for j in range(n):
      if j==0:q=[a,b,e,f]
      t=1/(n-j);L_=lambda u,v:(u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t)
      ab,be,ef=L_(q[0],q[1]),L_(q[1],q[2]),L_(q[2],q[3]);x,y=L_(ab,be),L_(be,ef);m=L_(x,y)
      o.append('C'+D(*ab)+' '+D(*x)+' '+D(*m));q=[m,y,ef,q[3]]
  while i<len(tk):
    if tk[i] in 'MLCZ':c=tk[i];i+=1
    if c=='Z':o.append('Z');p=q0;continue
    if c=='M':p=q0=(float(tk[i]),float(tk[i+1]));i+=2;o.append('M'+D(*p));c='L';continue
    if c=='L':
      f=(float(tk[i]),float(tk[i+1]));i+=2;l=math.dist(p,f)
      cub(p,(p[0]+(f[0]-p[0])/3,p[1]+(f[1]-p[1])/3),(p[0]+2*(f[0]-p[0])/3,p[1]+2*(f[1]-p[1])/3),f,max(1,round(l/60)))
      p=f
    if c=='C':
      b,e,f=[(float(tk[i+2*j]),float(tk[i+2*j+1])) for j in range(3)];i+=6
      cub(p,b,e,f,2 if math.dist(p,f)>55 else 1);p=f
  return ''.join(o)
def cuire(b):
  def rond(m):
    x,y,r_=float(m[1]),float(m[2]),float(m[3])
    if r_<9:return m[0]
    h=r_*.5523;return f'<path d="M{x} {y-r_} C{x+h} {y-r_} {x+r_} {y-h} {x+r_} {y} C{x+r_} {y+h} {x+h} {y+r_} {x} {y+r_} C{x-h} {y+r_} {x-r_} {y+h} {x-r_} {y} C{x-r_} {y-h} {x-h} {y-r_} {x} {y-r_} Z"{m[4]}></path>'
  b=re.sub(r'<circle cx="(-?[\d.]+)" cy="(-?[\d.]+)" r="([\d.]+)"([^>]*)></circle>',rond,b)
  b=re.sub(r' d="([^"]+)"',lambda m:' d="'+tremble(m[1])+'"',b)
  b=re.sub(r' stroke-linecap="round"| stroke-linejoin="round"','',b)
  return b.replace('></path>','/>').replace('></circle>','/>').replace('></ellipse>','/>').replace('></rect>','/>')
COUL={}
def var_(b):
  def f(m):
    h=m[2].upper();COUL[h]=1;return f'{m[1]}="var(--c{h[1:]})"'
  return re.sub(r'(fill|stroke)="(#[0-9A-Fa-f]{6})"',f,b)
S=lambda b,vb,l,c='':var_(f'<svg class="dessin {c}" role="img" aria-label="{l}" viewBox="{vb}">{cuire(b)}</svg>')
sg=lambda b:b.replace(GS,'')
# ---------- ouverture : le fil part du coeur
moi=joseph('grand','salut',imp='coeur',dx=-5,tilt=-3)
s_=1.15
HERO=S(moi,'0 14 330 380','Joseph, chignon et tee-shirt blanc avec un cœur bleu, fait signe de la main')
i_=HERO.index('stroke="var(--c1B3FBF)"');HERO=HERO[:i_]+'id="coeur" '+HERO[i_:]
# sur telephone, le dessin est retourne (style : .miroir) pour que le texte longe la silhouette
i_=HERO.index('>',HERO.index('<svg'))+1;HERO=HERO[:i_]+'<g class="miroir">'+HERO[i_:].replace('</svg>','</g></svg>')
CR_='<g class="corps-crayon"><path d="M0 0 L-8 -21 L-8 -74 C-8 -78 8 -78 8 -74 L8 -21 Z" fill="var(--cFFC93C)" stroke="var(--c1E1B2B)" stroke-width="2.6"/><path d="M0 0 L-8 -21 C-5 -24 -3 -19 0 -22 C3 -19 5 -24 8 -21 Z" fill="var(--cFFFFFF)" stroke="var(--c1E1B2B)" stroke-width="2.6"/><path d="M-2.6 -24 L-2.6 -64" stroke="var(--c1E1B2B)" stroke-width="1.6" fill="none"/><path d="M-8 -66 L8 -66 L8 -77 C8 -84 -8 -84 -8 -77 Z" fill="var(--cFF9A86)" stroke="var(--c1E1B2B)" stroke-width="2.6"/><path d="M0 1 L-3 -8 L3 -8 Z" fill="var(--fil)" stroke="var(--fil)" stroke-width="2"/></g>'
CRAYON='<g id="crayon">'+CR_+'</g>'
# ---------- la scene du noeud
hum=['sourire','pense','inquiet','agace','crie','grand','surpris']
def acteur(f,x,cl):
  c,m=f;return f'<g class="acteur {cl}" data-m="sourire" transform="translate({x} 0)">{c}</g>',f'<g class="acteur {cl}" transform="translate({x} 0)">{m}</g>'
X=[30,312,594,876]  # à garder identique dans fil.js
A=[acteur(gens('accueil',objet='',moods=hum,mains=2,dx=5,tilt=0),X[0],'a0'),acteur(gens('affaires',objet='',moods=hum,mains=2,dx=5),X[1],'a1'),
   acteur(gens('planete',objet='',moods=hum,mains=2,dx=0,tilt=0),X[2],'a2'),acteur(joseph(pose='tient',objet='x',moods=hum,mains=2,dx=-5),X[3],'a3')]
COLERE=f'<g transform="translate({X[2]-640} 0)"><g class="colere">'+P('M728 44 C716 30 736 22 724 6 M790 34 C780 18 802 12 792 -6 M850 44 C840 30 862 22 852 8',s='#E0432F',w=5)+P('M700 78 L682 66 M880 78 L898 66',s='#E0432F',w=5)+'</g></g>'
JOUES=f'<g class="joues" transform="translate({X[2]-640} 0)"><circle cx="766" cy="152" r="8" fill="#FF7F6B"/><circle cx="815" cy="152" r="8" fill="#FF7F6B"/></g>'
XJ=X[3]
CASES=f'<g class="cases">'+F(f'M{XJ+72} 248 L{XJ+230} 246 L{XJ+232} 366 L{XJ+70} 368 Z',W)+re_(XJ+72,248,158,30,C)+re_(XJ+84,292,62,28,Y)+re_(XJ+156,291,62,28,'#4A5478')+re_(XJ+84,330,62,28,VE)+re_(XJ+156,329,62,28,R)+'</g>'
SCENE=var_(f'<svg id="scene" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Un nœud bleu passe de main en main. Il se serre, une femme s’énerve, puis Joseph le dénoue et en fait un outil." viewBox="0 8 1211 394">{cuire("".join(a[0] for a in A)+COLERE)}{JOUES}{cuire(CASES)}<path id="noeud-halo"/><path id="noeud"/>{cuire("".join(a[1] for a in A))}<g id="crayon-scene">{CR_}</g></svg>')
# blanc au-dessus de chaque dessin, retire pour ne pas laisser de vide
HAUT={"versions":54,"quivient":14,"montre":88,"tourne":155,"prix":155}
def scene(k,l):return f'<div class="scene" data-n="sol">{S(sg(SIT[k]),f"0 {HAUT.get(k,0)} 480 {400-HAUT.get(k,0)}",l)}</div>'
def rang(k,l,t,txt,inv=0):return f'<article class="rang{" inverse" if inv else ""}">{scene(k,l)}<div class="mots"><h3>{t}</h3>{txt}</div></article>'
P_=lambda *a:''.join(f'<p>{x}</p>' for x in a)
PASSE='<div class="passe" data-n="passe" aria-hidden="true"></div>'
def proj(k,l,t,a,b):return f'<li><div class="scene" data-n="sol">{S(gens(k),"-10 20 320 380",l)}</div><h3>{t}</h3><dl><dt>Le nœud</dt><dd>{a}</dd><dt>Une fois dénoué</dt><dd>{b}</dd></dl></li>'
corps=f'''
<a class="saut" href="#contenu">Aller au contenu</a>
<header class="tete-page"><div>
<a class="nom" href="#haut">joseph-beurier.fr</a>
<nav aria-label="Menu"><a href="#travail">Comment je m'y prends</a><a class="projets-lien" href="#fait">Mes projets</a><a href="#moi">Qui je suis</a><a href="#ecrire"><strong>M'écrire</strong></a>
{BOUTON_MODE}</nav>
</div></header>
<main id="contenu">
<section id="haut" class="ouverture">
<h1>Et si on prenait ça par le bon bout ?</h1>
<div class="portrait">{HERO}</div>
<p class="chapo">Je m'appelle Joseph. Dans les associations, les lieux d'accueil et de soin, j'aide les équipes qui s'occupent des autres à démêler leur organisation.</p>
<a class="voir" href="videos/deux-minutes.mp4"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27.5"/><path d="M24.5 19.6 C24.5 17.8 26.3 16.8 27.8 17.8 L42 27.6 C43.4 28.6 43.4 30.6 42 31.6 L27.8 42.2 C26.3 43.2 24.5 42.2 24.5 40.4 Z"/></svg><span><strong>Vous avez deux minutes ?</strong> <span class="lien">Regarder le film</span></span></a>
<div class="suite">
<p>Vous avez des bénévoles, des plannings et beaucoup de bonne volonté. Et quelque part au milieu, un nœud. On regarde d'où il vient, puis on construit ensemble l'outil qui va avec.</p>
</div>
</section>

<section id="histoire" aria-label="L'histoire du nœud">
<div class="epingle">
<div class="recits" aria-live="off">
<div class="recit"><h2>Un jour, un nœud arrive</h2><p>Une liste de plus, un changement de dernière minute. Rien de grave. On le prend, on se dit qu'on verra plus tard.</p></div>
<div class="recit"><h2>Il passe de main en main</h2><p>Un fichier <span class="nb">par-ci</span>, un message <span class="nb">par-là</span>. Puis quelqu'un tire dessus, et il se serre. Ce n'est pas elle le problème, c'est le nœud.</p></div>
<div class="recit"><h2>On s'arrête et on regarde</h2><p>Je ne tire pas. Je demande d'où vient le fil, qui le tient, et à quoi il sert. On cherche le bon bout ensemble.</p></div>
<div class="recit"><h2>Le même fil devient l'outil</h2><p>Une fois dénoué, il relie les gens. Il n'y a plus qu'à le mettre en forme : un planning, une liste, une appli. Ce dont vous avez besoin, pas plus.</p></div>
</div>
{SCENE}
</div>
</section>

<section class="pale">
<div class="large">
<div data-n="entree" aria-hidden="true"></div>
<h2>Vous avez sûrement le vôtre</h2>
<p class="chapo">Association, festival, gîte, foyer, mairie : d'une équipe à l'autre, les nœuds se ressemblent. En voici trois que je croise souvent.</p>
{rang('seule','Une personne au téléphone, tous les fils arrivent sur elle','Tout passe par une seule personne',P_("Elle sait qui arrive, qui part, où est la clé et pourquoi la case est orange. Quand elle est là, tout roule.","Quand elle part en vacances, plus rien n'avance. Et elle n'ose plus partir en vacances."))}
{PASSE}
{rang('versions','Une directrice perdue devant quatre feuilles','Il existe quatre versions du planning',P_("La bonne, c'est « final 2 ». Enfin, normalement. Celle qui est affichée dans le couloir date de mardi.","Personne n'a mal travaillé. Chacun a juste corrigé la sienne."),1)}
{rang('quivient','Deux personnes haussent les épaules sous un point d’interrogation','Personne ne sait qui vient',P_("Les réponses sont dans les mails, dans un carnet et dans la tête de quelqu'un.","Alors on cuisine pour cinquante, au cas où."))}
</div>
{PASSE}
</section>

<section id="travail">
<div class="large">
<h2>Comment je m'y prends</h2>
<p class="chapo">Pas de cahier des charges, pas de vocabulaire compliqué. On avance par petits bouts, et vous voyez tout.</p>
{rang('ecoute','Joseph écoute une femme raconter son sac de nœuds',"J'écoute",P_("Tout le monde, pas seulement la personne qui m'a appelé. Celle qui fait le planning, celui qui le lit, ceux qui ne l'ouvrent jamais.","Je regarde comment vous travaillez pour de vrai. Souvent, une partie du nœud se défait déjà là."))}
{PASSE}
{rang('montre','Joseph montre un écran à une dame âgée','Je montre',P_("Je reviens vite avec une première version, même bancale. C'est bien plus facile d'en parler en la voyant.","Quand il y a un vrai choix à faire, je vous en montre deux ou trois. C'est vous qui tranchez."),1)}
{rang('essaie','Une jeune personne essaie sur un téléphone, Joseph regarde','On essaie',P_("Vous l'utilisez avec vos vraies journées et vous me dites ce qui coince, sans détour. « Pas pratique » est une très bonne réponse.","Je corrige, vous réessayez. On s'arrête quand c'est simple."))}
{PASSE}
{rang('tourne','Trois personnes travaillent sans Joseph','Ça tourne sans moi',P_("L'outil et les données sont à vous, avec une notice pour le faire vivre. Je forme une personne ou toute l'équipe.","Si ça coince plus tard, je reste joignable. Mais le but, c'est que vous n'ayez plus besoin de moi."),1)}
</div>
{PASSE}
</section>

<section id="fait" class="chaud">
<div class="large">
<h2>Ce qu'on a dénoué</h2>
<p class="chapo">Trois outils nés dans un centre d'accueil, utilisés tous les jours.</p>
<ul class="projets">
{proj('coord','Un coordinateur tient un planning','Les bénévoles',"La coordinatrice accueille plus de 500 bénévoles par an. Au moindre changement, tout était à refaire.","Inscriptions, planning et présences au même endroit. Elle ne remplit plus de cases pour rien, et elle est de nouveau disponible pour les gens.")}
{proj('cuisine','Une cuisinière tient une marmite','La cuisine',"650 repas par semaine en moyenne, avec les recettes d'un côté et les commandes de l'autre.","De la recette au menu, puis à la commande et au stock. La cuisine cuisine.")}
{proj('festival','Un animateur tient un micro','Le festival',"250 participants, des navettes, des badges, des courriers, et tout à réinventer chaque année.","Un seul endroit pour préparer, une appli pour les participants. L'an prochain, on repart de là.")}
</ul>
</div>
{PASSE}
<div class="large lmnp">
<img src="images/lmnp-pas-a-pas.webp" width="1600" height="960" loading="lazy" alt="Le site LMNP pas à pas : « Votre déclaration LMNP, sans vous perdre en chemin », avec un immeuble et un chemin de marches">
<div><h3>Les nœuds administratifs aussi</h3><p>LMNP pas à pas aide un propriétaire à déclarer lui-même sa location meublée, question par question. Si un chiffre ne colle pas, l'appli le dit. Vos chiffres restent sur votre ordinateur.</p><p>Ouverture le 14 février 2027. Je ne suis pas expert-comptable : l'appli guide, elle ne remplace pas un conseil.</p></div>
</div>
</section>

<section class="promesses">
<div class="large">
<h2>Ce que je vous promets</h2>
{rang('prix',"Une dame tient un petit nœud, un homme en tient un énorme, et Joseph le mesure avec un mètre ruban",'Le prix, avant de commencer',P_("Il dépend de la taille du nœud, pas de celle de votre structure. Ranger un planning coûte bien moins cher que repenser toute une organisation.","Vous connaissez le prix avant de dire oui, et il ne bouge pas en route."))}
<dl>
<div><dt>Tout vous appartient</dt><dd>L'outil, les données et la notice. Rien ne s'arrête si je m'arrête.</dd></div>
<div><dt>Ça reste entre nous</dt><dd>On l'écrit noir sur blanc. Je ne montre jamais votre projet sans votre accord.</dd></div>
<div><dt>Juste les données utiles</dt><dd>Vous savez où elles sont et qui y a accès. On peut aussi travailler sur des exemples inventés.</dd></div>
<div><dt>Le premier échange est gratuit</dt><dd>Au téléphone ou chez vous, en Sarthe, en Mayenne ou dans le Doubs. Ensuite, un devis clair, ou rien du tout.</dd></div>
</dl>
</div>
{PASSE}
</section>

<section id="moi">
<div class="large moi">
<img data-n="rond" src="images/joseph.webp" width="660" height="660" alt="Joseph, assis sur une terrasse, des montagnes derrière lui">
<div>
<h2>En vrai, c'est moi</h2>
<p>Je viens du soin et de l'éducation, pas de la tech. J'ai étudié la psychologie, puis travaillé dans des écoles, des foyers et des établissements de soin.</p>
<p>J'y ai vu des équipes s'épuiser à tirer sur des nœuds. Et ce que ça change quand quelqu'un prend le temps de chercher le bon bout.</p>
<h3>Et l'IA dans tout ça ?</h3>
<p>Je travaille avec une IA. Elle écrit le code, et elle a tracé les dessins de cette page à partir de mes idées. Moi, j'écoute, je choisis, j'essaie et je refuse ce qui ne va pas. Et c'est moi qui vous réponds.</p>
</div>
</div>
{PASSE}
</section>

<section id="ecrire">
<div class="large contact">
<div>
<h2>C'est quoi, votre nœud ?</h2>
<p class="chapo">Racontez-le-moi en deux lignes, même en vrac. Surtout en vrac.</p>
<a data-n="fin" class="adresse" href="mailto:joseph.beurier@etik.com">joseph.beurier@etik.com</a>
<h3>Et après ?</h3>
<ol class="apres">
<li><strong>Je vous réponds sous 72 heures.</strong> C'est moi qui lis, et c'est moi qui écris.</li>
<li><strong>On s'appelle une demi-heure, ou on se voit.</strong> C'est gratuit et ça n'engage à rien.</li>
<li><strong>Vous décidez.</strong> Si l'idée vous plaît, vous recevez un devis clair avant que je commence quoi que ce soit.</li>
</ol>
<p class="pied">Joseph Beurier, Sarthe, Mayenne et Doubs<br><a href="mentions-legales.html">Mentions légales</a> <a href="confidentialite.html">Vos données</a></p>
</div>
<div class="portrait">{S(joseph('sourire','menton',dx=-6),'20 14 290 380','Joseph écoute, la main au menton')}</div>
</div>
</section>
</main>
<a class="bouton flottant accueil" href="#ecrire"><span class="long">Me raconter votre nœud</span><span class="court">M'écrire</span></a>
<dialog id="mot" aria-labelledby="mot-titre">
<form>
<button type="button" class="fermer" aria-label="Fermer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19"/></svg></button>
<h2 id="mot-titre" tabindex="-1">C'est quoi, votre nœud ?</h2>
<fieldset class="departs"><legend>Ça ressemble à quoi ?</legend>
<button type="button" data-debut="Bonjour Joseph, notre nœud, c'est le planning : ">Un planning</button>
<button type="button" data-debut="Bonjour Joseph, notre nœud, ce sont les inscriptions : ">Des inscriptions</button>
<button type="button" data-debut="Bonjour Joseph, notre nœud, ce sont les listes, il y en a partout : ">Des listes partout</button>
<button type="button" data-debut="Bonjour Joseph, notre nœud, c'est l'administratif : ">De l'administratif</button>
<button type="button" data-debut="Bonjour Joseph, ça coince chez nous et je ne sais pas trop par où commencer. ">Je ne sais pas trop</button>
</fieldset>
<label for="mot-texte">Racontez-moi, deux lignes suffisent</label>
<textarea id="mot-texte" rows="5" required></textarea>
<label for="mot-nom">Votre prénom et votre structure, si vous voulez</label>
<input id="mot-nom" type="text" autocomplete="name">
<button class="bouton">Préparer le mail</button>
<p class="suite-mot" role="status"></p>
<p class="direct">Ou directement à <strong class="adresse-mot">joseph.beurier@etik.com</strong> <button type="button" class="copier">Copier l'adresse</button></p>
</form>
</dialog>
<dialog id="film" aria-label="Le film : Vous avez deux minutes ?">
<button type="button" class="fermer" aria-label="Fermer le film"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19"/></svg></button>
<video controls playsinline preload="none" width="720" height="1280" poster="images/deux-minutes.webp"><track kind="captions" src="videos/deux-minutes.vtt" srclang="fr" label="Français"></video>
</dialog>
<svg id="grand-fil" aria-hidden="true"><g id="fil-a"></g><g id="fil-b"></g>{CRAYON}</svg>
'''
FOND='#14235C'
def nuit(h):
  if h in('#1E1B2B','#1E1B2C'):return '#FFFFFF'
  if h=='#1B3FBF':return '#FFC93C'
  if h in('#E0432F','#FF7F6B'):return '#FF9A86'
  return FOND
COUL.update({'#FFC93C':1,'#FF9A86':1,'#1E1B2B':1,'#FFFFFF':1})
vj=''.join(f'--c{h[1:]}:{h};' for h in COUL)+'--fond:#fff;--encre:#1E1B2B;--fil:#1B3FBF;--pale:#E6EEFF;--chaud:#FFF3D1;--fin:#FFC93C;--bouton:#1B3FBF;--sur-bouton:#fff'
vn=''.join(f'--c{h[1:]}:{nuit(h)};' for h in COUL)+f'--fond:{FOND};--encre:#fff;--fil:#FFC93C;--pale:#1A2C70;--chaud:#1A2C70;--fin:#0E1A47;--bouton:#FFC93C;--sur-bouton:#14235C'
css=f''':root{{color-scheme:light;{vj}}}
@media (prefers-color-scheme:dark){{:root:not([data-theme=light]){{color-scheme:dark;{vn}}}}}
:root[data-theme=dark]{{color-scheme:dark;{vn}}}
'''+open(ICI/'style-base.css').read()
ROBOTS='<meta name="robots" content="noindex">\n' if BROUILLON else ''
html=f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Joseph Beurier, prendre les choses par le bon bout</title>
<meta name="description" content="Dans les associations, les lieux d'accueil et de soin, j'aide les équipes à démêler leur organisation, puis on construit l'outil qui va avec. Sarthe, Mayenne, Doubs.">
<meta name="claude:search" content="Site personnel de Joseph Beurier. Un fil bleu se déroule au défilement, passe dans des mains, fait un nœud puis devient un outil. Personnages dessinés, mode nuit, présentation de la méthode, des projets et contact.">
{ROBOTS}<link rel="icon" href="images/icone.svg" type="image/svg+xml">
<link rel="stylesheet" href="style.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>{corps}<script src="mode.js"></script><script src="mot.js"></script><script src="film.js"></script><script src="fil.js"></script>
</body>
</html>
'''
O_=str(ICI.parent)+'/'
open(O_+'index.html','w').write(html);open(O_+'style.css','w').write(css)
open(O_+'images/icone.svg','w').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-48 -40 96 72"><path d="M-42 18 C-20 24 -4 18 0 10 C22 -6 26 -24 12 -28 C4 -30 0 -22 0 -18 C0 -22 -4 -30 -12 -28 C-26 -24 -22 -6 0 10 C4 18 20 24 42 18" fill="none" stroke="#1B3FBF" stroke-width="9" stroke-linecap="round"/></svg>')
# ---------- pages legales
MAIL='<a href="mailto:joseph.beurier@etik.com">joseph.beurier@etik.com</a>'
HOTES={
 'github':("<p>GitHub, Inc.<br>88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis<br>Téléphone : +1 877 448 4820<br>Site : github.com</p><p>C'est un hébergement provisoire, le temps de terminer le site.</p>",
  """<p>GitHub, qui héberge ce site pour l'instant, enregistre l'adresse IP des visiteurs pour des raisons de sécurité. GitHub est une entreprise américaine. Je n'ai pas accès à ces informations. Tout est expliqué dans <a href="https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement">sa politique de confidentialité</a>.</p>"""),
 'infomaniak':("<p>Infomaniak Network SA<br>Rue Eugène-Marziano 25, 1227 Les Acacias (Genève), Suisse<br>Téléphone : +41 22 820 35 40<br>Site : infomaniak.com</p>",
  "<p>Comme tout hébergeur, Infomaniak garde des journaux techniques (adresse IP, date, page demandée) pour la sécurité du serveur, pendant 30 jours. L'entreprise est en Suisse, un pays reconnu par l'Union européenne comme protégeant les données de façon équivalente.</p>")}
if SIRET:
  assert ADRESSE and TELEPHONE,"Avec le SIRET, remplir aussi ADRESSE et TELEPHONE"
  QUI=f"<p>Joseph Beurier, entrepreneur individuel (EI).<br>Adresse : {ADRESSE}<br>SIRET : {SIRET}<br>Téléphone : {TELEPHONE}<br>Email : {MAIL}</p>"
else:
  QUI=f"<p>Joseph Beurier.<br>Email : {MAIL}</p><p>Mon activité est en cours de création. Le statut, le numéro SIRET, l'adresse et le téléphone seront indiqués ici dès qu'elle sera enregistrée.</p>"
def page(fichier,titre,desc,intro,parties):
  blocs=''.join(f'<section><h2>{a}</h2>{b}</section>' for a,b in parties)
  open(O_+fichier,'w').write(f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titre}, Joseph Beurier</title>
<meta name="description" content="{desc}">
{ROBOTS}<link rel="icon" href="images/icone.svg" type="image/svg+xml">
<link rel="stylesheet" href="style.css">
</head>
<body>
<a class="saut" href="#contenu">Aller au contenu</a>
<header class="tete-page"><div>
<a class="nom" href="index.html">joseph-beurier.fr</a>
<nav aria-label="Menu"><a class="retour" href="index.html">Retour<span> au site</span></a>{BOUTON_MODE}</nav>
</div></header>
<main id="contenu" class="texte">
<h1>{titre}</h1>
<svg class="petit-fil" viewBox="0 0 640 60" aria-hidden="true"><path d="M3 38 C70 28 120 48 190 40 C250 33 292 50 306 30 C316 14 292 4 284 20 C276 38 312 46 350 38 C430 22 520 46 637 32"/></svg>
{intro}
<p class="date">Mis à jour le {MISE_A_JOUR}</p>
{blocs}
<p class="pied"><a href="index.html">Retour au site</a> <a href="mentions-legales.html">Mentions légales</a> <a href="confidentialite.html">Vos données</a></p>
</main>
<script src="mode.js"></script>
</body>
</html>
''')
page('mentions-legales.html','Mentions légales',"Qui édite et qui héberge le site de Joseph Beurier.",'<p class="chapo">Qui est derrière ce site, et où il est rangé.</p>',[
 ("Qui édite ce site",QUI+"<p>Directeur de la publication : Joseph Beurier.</p>"),
 ("Qui héberge ce site",HOTES[HEBERGEUR][0]),
 ("Textes, photo et dessins","<p>Vous pouvez citer de courts extraits de ce site en indiquant d'où ils viennent. Pour le reste, écrivez-moi avant de réutiliser quelque chose.</p><p>Les dessins ont été tracés par une IA à partir de mes idées. Les personnes dessinées sont inventées, sauf moi. Les voix et la musique du film viennent aussi d'une IA.</p><p>Polices : Young Serif et Atkinson Hyperlegible Next, sous licence libre SIL Open Font License.</p>"),
 ("LMNP pas à pas","<p>L'application aide à remplir une déclaration. Je ne suis pas expert-comptable, et elle ne remplace pas un conseil professionnel.</p>"),
 ("Vos données","<p>Tout est expliqué sur la page <a href=\"confidentialite.html\">Vos données</a>.</p>")])
page('confidentialite.html','Vos données',"Ce que le site de Joseph Beurier recueille, pourquoi et pendant combien de temps.",'<p class="chapo">Pas de cookies, pas de publicité, pas de mesure d\'audience. Je reçois seulement ce que vous choisissez de m\'envoyer.</p>',[
 ("Qui est responsable de vos données",f"<p>Joseph Beurier. Pour toute question : {MAIL}.</p>"),
 ("Quand vous visitez le site","<p>De mon côté, je n'enregistre rien. Les polices et les images sont rangées avec le site, votre navigateur ne va rien chercher ailleurs.</p><p>Si vous appuyez sur la lune ou le soleil, en haut de la page, votre choix est gardé dans votre navigateur, et nulle part ailleurs.</p>"+HOTES[HEBERGEUR][1]),
 ("Quand vous m'écrivez","<p>Je reçois ce que vous mettez dans votre message : votre nom, votre adresse email, le nom de votre structure, ce que vous me racontez.</p><p>La petite fenêtre « M'écrire » prépare le mail dans votre messagerie. Rien ne part tant que vous n'appuyez pas sur envoyer, et le site ne garde rien.</p><ul><li><strong>Pourquoi :</strong> vous répondre et préparer notre échange.</li><li><strong>Sur quelle base :</strong> votre demande, avant un éventuel devis.</li><li><strong>Combien de temps :</strong> trois ans après notre dernier échange s'il n'y a pas de suite, puis je supprime.</li></ul>"),
 ("Si nous travaillons ensemble","<p>Les données de votre équipe, de vos bénévoles ou de votre public restent les vôtres. On n'utilise que ce qui est utile, et on peut travailler sur des exemples inventés. Le devis précise où elles sont rangées et qui y a accès. Je ne les réutilise pas et je ne les montre pas sans votre accord.</p>"),
 ("Qui d'autre y a accès","<p>Personne à part moi, et les services qui font fonctionner le site et ma messagerie. Rien n'est vendu ni donné.</p>"),
 ("Vos droits",f"<p>Vous pouvez demander à voir vos données, à les corriger, à les supprimer ou à les récupérer. Vous pouvez aussi en limiter l'usage ou vous y opposer. Écrivez à {MAIL}, je réponds sous un mois au plus tard.</p><p>Si ma réponse ne vous convient pas, vous pouvez vous adresser à la CNIL, sur <a href=\"https://www.cnil.fr\">cnil.fr</a>.</p>"),
 ("Si cette page change","<p>La nouvelle version sera ici, avec sa date en haut.</p>")])
# ---------- page introuvable
BASE='/joseph-beurier.fr/' if HEBERGEUR=='github' else '/'
PERDU=fil('M-190 300 C-150 340 -110 300 -70 330 C-30 356 10 326 56 318')+fil('M244 318 C268 322 262 346 274 358 C284 368 300 360 306 372')+P('M306 372 L318 372 M306 372 L314 382 M306 372 L304 385','none',B,3)
open(O_+'404.html','w').write(f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<base href="{BASE}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page introuvable, Joseph Beurier</title>
<meta name="robots" content="noindex">
<link rel="icon" href="images/icone.svg" type="image/svg+xml">
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="tete-page"><div>
<a class="nom" href="index.html">joseph-beurier.fr</a>
<nav aria-label="Menu"><a class="retour" href="index.html">Retour<span> au site</span></a>{BOUTON_MODE}</nav>
</div></header>
<main class="perdu">
<div><h1>Vous avez perdu le fil</h1>
<p class="chapo">Cette page n'existe pas, ou elle n'existe plus. Ça arrive aux meilleurs, et ça se rattrape.</p>
<p><a class="bouton" href="index.html">Reprendre au début</a></p>
<p>Vous cherchiez quelque chose de précis ? <a href="index.html#ecrire">Écrivez-moi</a>, je vous aide à le retrouver.</p></div>
{S(joseph('surpris','tient',objet=PERDU,dx=-6),'-190 14 520 386','Joseph tient un fil coupé, l’autre bout pend')}
</main>
<script src="mode.js"></script>
</body>
</html>
''')
# ---------- un numero de version par fichier, pour que les navigateurs prennent toujours la derniere version
import hashlib
v=lambda f:f+'?v='+hashlib.sha1(open(O_+f,'rb').read()).hexdigest()[:8]
for f in('index.html','mentions-legales.html','confidentialite.html','404.html'):
  h=open(O_+f).read()
  h=re.sub(r' ([?!:;»])',chr(160)+r'\1',h).replace('« ','«'+chr(160))   # espaces insecables
  for a in('style.css','mode.js','mot.js','film.js','fil.js'):h=h.replace(f'"{a}"',f'"{v(a)}"')
  open(O_+f,'w').write(h)
print('ok')
