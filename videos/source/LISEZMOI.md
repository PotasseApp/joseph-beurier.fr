# Film « Le bon bout »

Les personnages sont ceux du site, découpés par `pieces.py` puis animés dans un canvas.

- `moteur.js` : visages, bras, mains, nœud, feuilles, caméra.
- `scenes.js` : les dix scènes et leur minutage.
- `voix.py` : place chaque réplique et calcule le mouvement des bouches.
- `mixer.py` : voix, musique et bruitages.
- `rendre.py` : fabrique les images du film (`python3 rendre.py 0` et `1` pour les deux moitiés, puis assemblage avec ffmpeg).

Les voix, la musique et les bruitages (ElevenLabs) ne sont pas dans ce dépôt. Copier aussi le dossier `polices` du site à côté de `film.html`.
