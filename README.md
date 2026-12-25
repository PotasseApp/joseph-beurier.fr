# joseph-beurier.fr

Le site personnel de Joseph Beurier. Du HTML, du CSS et un peu de JavaScript, rien à installer.

- `index.html` : les textes et les dessins
- `style.css` : les couleurs, la mise en page, le mode nuit
- `mentions-legales.html`, `confidentialite.html` : les pages légales
- `mode.js` : le bouton lune / soleil
- `fil.js` : le fil qui se déroule, la scène du nœud, le crayon
- `images/`, `polices/` : tout est hébergé ici, rien n'est chargé ailleurs
- `dessins/` : le code Python qui trace les personnages

## Voir le site
Ouvrir `index.html` dans un navigateur.

## Modifier les textes ou les dessins
Les pages `.html` et `style.css` sont fabriquées par `python3 dessins/fabriquer.py`.
Modifier `dessins/fabriquer.py` (textes), `dessins/kit.py` (personnages) ou `dessins/style-base.css` (style), puis relancer la commande.
`fil.js` et `mode.js` se modifient directement, puis relancer la commande pour que les navigateurs voient le changement.

## Avant la mise en ligne définitive
En haut de `dessins/fabriquer.py`, puis relancer la commande :

- `BROUILLON=False` pour que les moteurs de recherche voient le site
- `HEBERGEUR='infomaniak'` quand le site est chez Infomaniak
- `SIRET`, `ADRESSE` et `TELEPHONE` dès que l'activité est enregistrée
