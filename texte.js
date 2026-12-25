/* Sur téléphone, le texte de l'accueil épouse la silhouette de Joseph.
   Chaque ligne va jusqu'au contour (la forme est dans style-base.css, « shape-outside »).
   Le script essaie toutes les coupures possibles et garde celles qui laissent le moins de trous.
   Sans lui, le texte contourne quand même le dessin, avec un bord droit irrégulier. */
(() => {
  const dessin = document.querySelector('.ouverture .portrait'), P = [...document.querySelectorAll('.ouverture .chapo, .ouverture .suite p')];
  if (!dessin || P.length !== 2) return;
  const textes = P.map((p) => p.textContent.trim()), toile = document.createElement('canvas').getContext('2d');
  let dernier = '';

  /* le texte découpé en morceaux : syllabes autorisées, puis espaces */
  const morceaux = (t) => t.split(/ /).flatMap((mot) => mot.split('\u00AD').map((s, i, a) => ({ s, fin: i === a.length - 1 })));

  function composer(M, larg, f, debut, mesure) {
    /* meilleur découpage pour chaque (morceau, numéro de ligne) */
    const N = M.length, T = Array.from({ length: N + 1 }, () => ({}));
    T[0][debut] = { c: 0 };
    for (let i = 0; i < N; i++) for (const cle in T[i]) {
      const l = +cle, dispo = larg(l), c0 = T[i][l].c;
      let s = '';
      for (let j = i; j < N; j++) {
        s += M[j].s;
        const coupe = !M[j].fin, der = j === N - 1, txt = coupe ? s + '-' : s, w = mesure(txt), reste = dispo.w - w, n = txt.length - 1, m = (txt.match(/ /g) || []).length;
        if (reste < -0.05 * f * (m + 1)) break;
        let ls = Math.min(0.03 * f, Math.max(-0.008 * f, (reste * 0.55) / n)), ws = m ? (reste - ls * n) / m : 0, e = ws / f, c;
        if (!m) { ls = Math.min(0.05 * f, reste / n); e = ((reste - ls * n) / f) * 1.5; }
        c = e > 0 ? 30 * e * e + 260 * Math.max(0, e - 0.28) ** 2 : 160 * e * e;
        if (coupe) c += 1.1 + (T[i][l].coupe ? 1.5 : 0) + (s.split(' ').pop().length < 3 ? 1.2 : 0);
        const libre = dispo.contre ? 2 + (2.6 * reste) / f : s.length < 9 ? 1.5 : 0;
        if (der && (!dispo.contre || c > libre)) { c = libre; if (reste >= 0) ls = ws = 0; }
        const t = T[j + 1], v = c0 + c;
        if (!t[l + 1] || v < t[l + 1].c) t[l + 1] = { c: v, i, l, txt, coupe, ls, ws };
        s += coupe ? '' : ' ';
      }
    }
    return T;
  }
  const remonter = (T, l) => { const L = []; let j = T.length - 1; while (j > 0) { const q = T[j][l]; L.unshift(q); j = q.i; l = q.l; } return L; };

  function habiller() {
    const large = innerWidth > 820, cle = innerWidth + ' ' + innerHeight + ' ' + getComputedStyle(P[0]).fontFamily + document.fonts.status;
    if (cle === dernier) return;
    dernier = cle;
    P.forEach((p, i) => { p.textContent = textes[i]; p.style.fontSize = p.style.lineHeight = ''; p.classList.remove('compose'); });
    if (large) return;
    const forme = getComputedStyle(dessin), pts = [...forme.shapeOutside.matchAll(/([\d.]+)% ([\d.]+)%/g)].map((m) => [+m[1] / 100, +m[2] / 100]).slice(0, -2);
    if (pts.length < 5) return;
    const marge = parseFloat(forme.shapeMargin) || 0, d = dessin.getBoundingClientRect(), a = P[0].getBoundingClientRect(), st = getComputedStyle(P[0]);
    const f0 = parseFloat(st.fontSize), ratio = parseFloat(st.lineHeight) / f0, ecart = parseFloat(getComputedStyle(P[1]).marginTop), droite = P[0].parentElement.clientWidth - 48;
    /* place libre à gauche du dessin, entre deux hauteurs */
    const bord = (y0, y1) => {
      let x = 1e9;
      for (let y = y0; y <= y1; y += 1.5) {
        const v = (y + a.top - d.top) / d.height;
        for (let i = 1; i < pts.length; i++) if (v >= pts[i - 1][1] && v <= pts[i][1]) { const u = (v - pts[i - 1][1]) / (pts[i][1] - pts[i - 1][1] || 1); x = Math.min(x, d.left - a.left + (pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u) * d.width - marge); }
      }
      return x;
    };
    const M = textes.map(morceaux);
    let mieux = null, lignes0 = 0;
    for (const k of [1, 0.99, 1.01, 0.98, 1.02, 0.97, 1.03, 0.96, 0.95, 0.94]) {
      const f = f0 * k, h = f * ratio; toile.font = `${st.fontWeight} ${f}px ${st.fontFamily}`;
      const memo = {}, mesure = (s) => (memo[s] ??= toile.measureText(s).width);
      const larg = (dy) => (l) => { const y = l * h + dy, x = bord(y + 0.22 * h, y + 0.84 * h); return { w: Math.min(droite, x), contre: x < droite }; };
      const A = composer(M[0], larg(0), f, 0, mesure);
      for (const n in A[M[0].length]) {
        const c1 = A[M[0].length][n].c, B = composer(M[1], larg(ecart), f, +n, mesure);
        for (const q in B[M[1].length]) {
          const c = c1 + B[M[1].length][q].c + Math.abs(k - 1) * 30 + q * 1.2;
          if (!mieux || c < mieux.c) mieux = { c, f, h, L: [remonter(A, +n), remonter(B, +q)] };
        }
      }
    }
    if (!mieux) return;
    P.forEach((p, i) => {
      p.style.fontSize = mieux.f + 'px'; p.style.lineHeight = mieux.h + 'px'; p.classList.add('compose'); p.textContent = '';
      const lu = document.createElement('span'), vu = document.createElement('span');
      lu.className = 'lu'; lu.textContent = textes[i].replace(/\u00AD/g, ''); vu.setAttribute('aria-hidden', 'true');
      for (const q of mieux.L[i]) { const e = document.createElement('span'); e.className = 'ligne'; e.textContent = q.txt; e.style.letterSpacing = q.ls.toFixed(3) + 'px'; e.style.wordSpacing = q.ws.toFixed(3) + 'px'; vu.append(e); }
      p.append(lu, vu);
    });
  }
  habiller();
  document.fonts.ready.then(habiller);
  addEventListener('resize', habiller);
})();
