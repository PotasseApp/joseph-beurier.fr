# joseph-beurier.fr

Le site personnel de Joseph Beurier. Du HTML, du CSS et un peu de JavaScript, rien à installer.

- `index.html` : les textes et les dessins
- `style.css` : les couleurs, la mise en page, le mode nuit
- `fil.js` : le fil qui se déroule, la scène du nœud, le crayon
- `images/`, `polices/` : tout est hébergé ici, rien n'est chargé ailleurs
- `dessins/` : le code Python qui trace les personnages

## Voir le site
Ouvrir `index.html` dans un navigateur.

## Modifier les textes ou les dessins
`index.html` et `style.css` sont fabriqués par `python3 dessins/fabriquer.py`.
Modifier `dessins/fabriquer.py` (textes), `dessins/kit.py` (personnages) ou `dessins/style-base.css` (style), puis relancer la commande.
`fil.js` se modifie directement.
