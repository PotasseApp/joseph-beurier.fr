/* Sur téléphone, le texte de l'accueil suit la silhouette de Joseph.
   Chaque ligne va jusqu'au contour (la forme est dans style-base.css, « shape-outside »).
   Le script essaie toutes les façons d'aller à la ligne, sans jamais couper un mot, et garde celle qui laisse le moins de trous.
   Sans lui, le texte contourne quand même le dessin, avec un bord droit irrégulier. */
(() => {
  const dessin = document.querySelector('.ouverture .portrait'), film = document.querySelector('.voir'), P = [...document.querySelectorAll('.ouverture .chapo, .ouverture .suite p')];
  if (!dessin || P.length !== 2) return;
  const textes = P.map((p) => p.textContent.trim()), toile = document.createElement('canvas').getContext('2d');
  let dernier = '';

  /* tous les bouts de phrase qui peuvent faire une ligne, mesurés une seule fois pour un corps de 1 */
  const mesurer = (t) => {
    const mots = t.split(/ +/);
    return mots.map((_, i) => { const L = []; for (let j = i; j < mots.length; j++) { const s = mots.slice(i, j + 1).join(' '), w = toile.measureText(s).width / 100; if (w > 45) break; L.push({ s, w, n: s.length - 1, m: j - i }); } return L; });
  };

  /* meilleur découpage : T[mot][ligne] = coût le plus bas pour en arriver là */
  function composer(B, place, f, debut) {
    const N = B.length, T = Array.from({ length: N + 1 }, () => []);
    T[0][debut] = { c: 0 };
    for (let i = 0; i < N; i++) T[i].forEach((t, l) => {
      const { w: dispo, contre } = place(l);
      for (let q = 0; q < B[i].length; q++) {
        const b = B[i][q], reste = dispo - b.w * f, der = i + q === N - 1;
        if (reste < -0.05 * f * (b.m + 1)) break;
        /* l'espace en trop est réparti un peu entre les lettres, le reste entre les mots */
        let ls = Math.min((b.m ? 0.03 : 0.05) * f, Math.max(-0.008 * f, (reste * (b.m ? 0.55 : 1)) / b.n)), ws = b.m ? (reste - ls * b.n) / b.m : 0;
        const e = b.m ? ws / f : ((reste - ls * b.n) / f) * 1.5;
        let c = e > 0 ? 30 * e * e + 260 * Math.max(0, e - 0.28) ** 2 : 160 * e * e;
        const libre = contre ? 4 + (4 * reste) / f : b.m < 1 ? 1.5 : 0;
        if (der && (!contre || c > libre)) { c = libre; if (reste >= 0) ls = ws = 0; }
        const la = T[i + q + 1], v = t.c + c;
        if (!la[l + 1] || v < la[l + 1].c) la[l + 1] = { c: v, i, l, s: b.s, ls, ws };
      }
    });
    return T;
  }
  const remonter = (T, l) => { const L = []; let j = T.length - 1; while (j > 0) { const q = T[j][l]; L.unshift(q); j = q.i; l = q.l; } return L; };

  /* hauteur vraiment visible, stable quand la barre d'adresse se cache. Certains navigateurs Android ont aussi
     une barre d'icônes en bas qu'ils ne comptent pas : dans le doute, on lui garde sa place */
  function hauteur() {
    const h = Math.min(innerHeight, document.documentElement.clientHeight), mobile = matchMedia('(pointer: coarse) and (orientation: portrait)').matches;
    /* les petits téléphones de 360 px n'annoncent pas tous la vraie hauteur : on s'y tient à ce qui se voit toujours */
    if (innerWidth >= 350 && innerWidth <= 366) return Math.min(h, 544);
    return mobile && screen.height - h < 165 ? h - 50 : h;
  }

  function habiller() {
    const H = hauteur(), cle = innerWidth + ' ' + H + ' ' + document.fonts.status;
    if (cle === dernier) return;
    dernier = cle;
    dessin.style.width = '';
    P.forEach((p, i) => { p.textContent = textes[i]; p.style.fontSize = p.style.lineHeight = p.style.marginTop = p.style.paddingTop = ''; });
    if (innerWidth > 820) return;
    const forme = getComputedStyle(dessin), pts = [...forme.shapeOutside.matchAll(/([\d.]+)% ([\d.]+)%/g)].map((m) => [+m[1] / 100, +m[2] / 100]).slice(0, -2);
    if (pts.length < 5) return;
    const marge = parseFloat(forme.shapeMargin) || 0, d = dessin.getBoundingClientRect(), a = P[0].getBoundingClientRect(), st = getComputedStyle(P[0]);
    const f0 = parseFloat(st.fontSize), ratio = parseFloat(st.lineHeight) / f0, ecart = parseFloat(getComputedStyle(P[1]).marginTop), droite = P[0].parentElement.clientWidth - 48;
    /* le contour gauche du dessin, tous les centièmes de sa hauteur */
    const contour = Array.from({ length: 101 }, (_, k) => { const v = k / 100; for (let i = 1; i < pts.length; i++) if (v >= pts[i - 1][1] && v <= pts[i][1]) return pts[i - 1][0] + ((pts[i][0] - pts[i - 1][0]) * (v - pts[i - 1][1])) / (pts[i][1] - pts[i - 1][1] || 1); return v > 0.5 ? pts[pts.length - 1][0] : 9; });
    /* place libre à sa gauche entre deux hauteurs, le dessin étant à l'échelle s, avec un peu d'air dessous */
    const bord = (y0, y1, s) => {
      const w = d.width * s, h = d.height * s, b = d.top - a.top, k0 = Math.floor(((y0 - b) / h) * 100), k1 = Math.ceil(((y1 - b) / h) * 100);
      let x = 9;
      for (let k = Math.max(0, k0); k <= Math.min(100, k1); k++) x = Math.min(x, contour[k]);
      if (y0 > b + h && y0 < b + h + 8) x = contour[100];
      return x === 9 ? 1e9 : d.right - w - a.left + x * w - marge;
    };
    toile.font = `${st.fontWeight} 100px ${st.fontFamily}`;
    const M = textes.map(mesurer);
    /* le bouton du film doit tenir sur le premier écran */
    const bas = H < 430 ? 1e9 : H - 10 - film.offsetHeight - parseFloat(getComputedStyle(film).marginTop) - a.top - scrollY;
    /* on joue un peu sur la taille du texte, celle du dessin, la hauteur de départ et l'écart entre les paragraphes */
    let mieux = null;
    for (const s of [1, 0.97, 1.03, 0.94, 1.06, 0.91, 0.88, 0.85]) for (const k of [1, 0.985, 1.015, 0.97, 1.03, 0.955, 0.94, 0.925]) for (const haut of [0, 7, 14, 21]) {
      const f = f0 * k, h = f * ratio, prix = Math.abs(k - 1) * 30 + Math.abs(s - 1) * 100 + haut * 0.1;
      if (mieux && prix >= mieux.c) continue;
      const place = (dy) => { const m = []; return (l) => (m[l] ??= (() => { const y = l * h + dy, x = bord(y + 0.12 * h, y + 0.98 * h, s); return { w: Math.min(droite, x), contre: x < droite }; })()); };
      const A = composer(M[0], place(haut), f, 0);
      A[M[0].length].forEach((ta, n) => {
        for (let e = ecart; e <= ecart + 48; e += 4) {
          const c1 = ta.c + prix + (e - ecart) * 0.32 + n * 0.3;
          if (mieux && c1 >= mieux.c) break;
          const B = composer(M[1], place(haut + e), f, n);
          B[M[1].length].forEach((tb, q) => { const c = c1 + tb.c + (q - n) * 1.2 + Math.min(60, Math.max(0, haut + e + q * h - bas) * 1.2); if (!mieux || c < mieux.c) mieux = { c, f, h, s, e, haut, A, B, n, q }; });
        }
      });
    }
    if (!mieux) return;
    dessin.style.width = (d.width * mieux.s).toFixed(1) + 'px';
    P[0].style.paddingTop = mieux.haut + 'px'; P[1].style.marginTop = mieux.e + 'px';
    [remonter(mieux.A, mieux.n), remonter(mieux.B, mieux.q)].forEach((lignes, i) => {
      const p = P[i], lu = document.createElement('span'), vu = document.createElement('span');
      p.style.fontSize = mieux.f + 'px'; p.style.lineHeight = mieux.h + 'px'; p.textContent = '';
      /* la phrase entière pour les lecteurs d'écran, les lignes pour les yeux */
      lu.className = 'lu'; lu.textContent = textes[i]; vu.setAttribute('aria-hidden', 'true');
      for (const q of lignes) { const e = document.createElement('span'); e.className = 'ligne'; e.textContent = q.s; e.style.letterSpacing = q.ls.toFixed(3) + 'px'; e.style.wordSpacing = q.ws.toFixed(3) + 'px'; vu.append(e); }
      p.append(lu, vu);
    });
  }
  habiller();
  document.fonts.ready.then(habiller);
  addEventListener('resize', habiller);
})();
