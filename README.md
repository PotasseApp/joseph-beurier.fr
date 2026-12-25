# joseph-beurier.fr

Le site personnel de Joseph Beurier. Du HTML, du CSS et un peu de JavaScript, rien à installer.

- `index.html` : les textes et les dessins
- `style.css` : les couleurs, la mise en page, le mode nuit
- `mentions-legales.html`, `confidentialite.html` : les pages légales
- `mode.js` : le bouton lune / soleil
- `mot.js` : la fenêtre « M'écrire »
- `texte.js` : sur téléphone, compose le texte de l'accueil pour qu'il suive la silhouette de Joseph
- `film.js` : la fenêtre du film « Vous avez deux minutes ? »
- `videos/` : le film de l'accueil (`deux-minutes.mp4`) et ses sous-titres (`.vtt`), une vidéo à partager, et les sources du film.
  Pour changer le film, remplacer ces deux fichiers et l'image `images/deux-minutes.webp`, en gardant les mêmes noms
- `404.html` : la page introuvable. Elle est prévue pour GitHub Pages ; ailleurs, le serveur doit être réglé pour l'afficher
- `fil.js` : le fil qui se déroule, la scène du nœud, le crayon
- `images/`, `polices/` : tout est hébergé ici, rien n'est chargé ailleurs
- `dessins/` : le code Python qui trace les personnages

## Voir le site
Ouvrir `index.html` dans un navigateur.

## Modifier les textes ou les dessins
Les pages `.html` et `style.css` sont fabriquées par `python3 dessins/fabriquer.py`.
Modifier `dessins/fabriquer.py` (textes), `dessins/kit.py` (personnages) ou `dessins/style-base.css` (style), puis relancer la commande.
`fil.js`, `mode.js`, `mot.js`, `film.js` et `texte.js` se modifient directement, puis relancer la commande pour que les navigateurs voient le changement.

## Avant la mise en ligne définitive
En haut de `dessins/fabriquer.py`, puis relancer la commande :

- `BROUILLON=False` pour que les moteurs de recherche voient le site
- `HEBERGEUR='infomaniak'` quand le site est chez Infomaniak
- `SIRET`, `ADRESSE` et `TELEPHONE` dès que l'activité est enregistrée

## Supports imprimés
`imprimes/` : cartes de visite, flyers, cartes postales et affiches, en PDF à taille réelle.
La page `imprimes/index.html` les montre tous. Le code qui les fabrique est dans `imprimes/source/`.
Le téléphone n'est pas dans le dépôt : pour l'avoir sur les cartes, l'écrire dans `imprimes/source/telephone.txt` puis lancer `python3 imprimes/source/fabriquer.py`.
