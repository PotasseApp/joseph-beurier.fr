/* Un seul fil. Il dessine le cœur, descend la page, passe dans les mains, fait un nœud,
   devient l'outil, puis repart. Tout dépend du défilement : on remonte, il se rembobine. */
(() => {
  const $ = (s) => document.querySelector(s);
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const borne = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const doux = (t) => t * t * (3 - 2 * t);
  const phase = (p, a, b) => doux(borne((p - a) / (b - a)));
  const SVG = 'http://www.w3.org/2000/svg';

  const racine = document.documentElement;

  /* ---------- une ligne tracée à main levée ---------- */
  const PAS = 4;
  /* passe par les points [x, y, arrondi], à intervalles réguliers */
  function suivre(p, pas = PAS) {
    const brut = [];
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[Math.max(i - 1, 0)], b = p[i], c = p[i + 1], e = p[Math.min(i + 2, p.length - 1)];
      const l = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1, n = Math.max(1, Math.ceil(l / 3));
      const tan = (u, v) => { const x = v[0] - u[0], y = v[1] - u[1], z = l / (Math.hypot(x, y) || 1); return [x * z, y * z]; };
      const m = tan(a, c), o = tan(b, e);
      for (let j = 0; j < n; j++) {
        const t = j / n, t2 = t * t, t3 = t2 * t, h1 = 2 * t3 - 3 * t2 + 1, h2 = t3 - 2 * t2 + t, h3 = 3 * t2 - 2 * t3, h4 = t3 - t2;
        brut.push([h1 * b[0] + h2 * m[0] + h3 * c[0] + h4 * o[0], h1 * b[1] + h2 * m[1] + h3 * c[1] + h4 * o[1], b[2] + (c[2] - b[2]) * t]);
      }
    }
    brut.push(p[p.length - 1]);
    const r = [brut[0]]; let reste = pas;
    for (let i = 1; i < brut.length; i++) {
      let a = brut[i - 1]; const b = brut[i]; let l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      while (l >= reste) { const f = reste / l; a = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; r.push(a); l -= reste; reste = pas; }
      reste -= l;
    }
    r.push(brut[brut.length - 1]);
    return r;
  }
  /* arrondit les virages, puis ajoute la petite hésitation de la main */
  function assouplir(p, main) {
    const n = p.length - 1;
    return p.map((q, i) => {
      const s = q[2] / PAS, k = Math.min(Math.ceil(s * 2.4), i, n - i);
      let x = q[0], y = q[1];
      if (k > 0) { let S = 0; x = y = 0; for (let j = -k; j <= k; j++) { const w = Math.exp(-j * j / (2 * s * s)); S += w; x += w * p[i + j][0]; y += w * p[i + j][1]; } x /= S; y /= S; }
      const t = main * Math.min(1, Math.min(i, n - i) / 40) * borne(q[2] / 26);
      return [x + t * (3 * Math.sin(y / 130) + 1.5 * Math.sin(y / 47 + 1)), y + t * (2 * Math.sin(x / 120 + 2) + Math.sin(x / 43))];
    });
  }

  class Fil {
    constructor(groupe, points, main, debut = 0) {
      this.groupe = groupe; groupe.textContent = '';
      this.p = assouplir(suivre(points), main);
      this.n = this.p.length - 1; this.L = this.n * PAS; this.fait = -1; this.debut = debut;
      /* le fil est découpé : à chaque image, seul le petit bout en cours est redessiné */
      this.blocs = [];
      for (let a = 0; a < this.n; a += 100) {
        const el = document.createElementNS(SVG, 'path'), b = Math.min(this.n, a + 100);
        groupe.appendChild(el); this.blocs.push({ el, a, b, etat: 0 });
      }
      /* hauteur à laquelle chaque point apparaît : les trajets horizontaux sont étalés, sans à-coup */
      const i0 = Math.round(debut / PAS); let haut = -1e9;
      let w = this.p.slice(i0).map((q) => (haut = Math.max(haut, q[1])));
      const V = 8; /* jamais plus de 8 px de fil pour 1 px défilé */
      for (const f of [170, 170, 0, 45]) {
        if (!f) { for (let i = w.length - 2; i >= 0; i--) w[i] = Math.min(w[i], w[i + 1] - PAS / V); continue; }
        const c = [0]; w.forEach((v) => c.push(c[c.length - 1] + v));
        w = w.map((v, i) => { const k = Math.min(f, i, w.length - 1 - i); return (c[i + k + 1] - c[i - k]) / (2 * k + 1); });
      }
      this.w = w;
    }
    longueur(bas) {
      const w = this.w, f = w.length - 1;
      if (bas <= w[0]) return this.debut;
      if (bas >= w[f]) return this.L;
      let a = 0, b = f;
      while (b - a > 1) { const m = (a + b) >> 1; if (w[m] <= bas) a = m; else b = m; }
      return this.debut + (a + (bas - w[a]) / Math.max(1e-6, w[b] - w[a])) * PAS;
    }
    point(l) { const i = borne(l / PAS, 0, this.n), a = Math.min(this.n - 1, Math.floor(i)), f = i - a, p = this.p[a], q = this.p[a + 1]; return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]; }
    tracer(l) {
      l = borne(l, 0, this.L);
      if (Math.abs(l - this.fait) < 0.05) return;
      this.fait = l; const i = l / PAS, bout = this.point(l);
      for (const b of this.blocs) {
        const etat = l <= 0 || i <= b.a ? 0 : i >= b.b ? 2 : 1;
        if (etat === b.etat && etat !== 1) continue;
        b.etat = etat;
        const q = etat ? this.p.slice(b.a, etat === 2 ? b.b + 1 : Math.floor(i) + 1) : [];
        if (etat === 1) q.push(bout);
        b.el.setAttribute('d', q.length > 1 ? 'M' + q.map((v) => v[0].toFixed(1) + ' ' + v[1].toFixed(1)).join('L') : '');
      }
    }
  }

  /* ---------- le trajet, calculé d'après la mise en page ---------- */
  const flottant = $('.flottant'), contact = $('#ecrire'), histoire = $('#histoire'), epingle = $('.epingle'), scene = $('#scene'), coeur = $('#coeur');
  let A, B, G, allumes = [], reponse = null;
  function mesurer(el) {
    const r = el.getBoundingClientRect(), b = document.body.getBoundingClientRect();
    return { el, x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height };
  }
  /* les quatre personnes, tous les 282 ; sur téléphone, on n'en voit qu'une partie à la fois */
  const X = [30, 312, 594, 876], LARGE = X[3] + 335;
  const vue = (x) => scene.setAttribute('viewBox', G.un ? `${x.toFixed(1)} 4 ${G.fen} 396` : `0 8 ${LARGE} 394`);

  function poser() {
    const W = document.body.clientWidth, etroit = innerWidth <= 820, m = Math.max(11, (W - 1120) / 2 - 34), serre = m < 40, h = mesurer(histoire), e = mesurer(epingle), H = e.h;
    /* un téléphone couché : le dessin à gauche, le texte à droite */
    const couche = innerWidth >= 600 && innerHeight < 520;
    G = { W, H, etroit, un: etroit || couche, h, taille: etroit ? 0.8 : 1, fen: Math.round(innerWidth > 560 ? 420 : borne(420 - (H - 600) * 0.36, 350, 420)) };
    scene.style.aspectRatio = G.un ? `${G.fen}/396` : '';

    /* repères de la scène : où passe la verticale de gauche, où sort celle de droite */
    const er = epingle.getBoundingClientRect(), inv = (x, y) => { const p = new DOMPoint(x, y).matrixTransform(scene.getScreenCTM().inverse()); return [p.x, p.y]; };
    const px = (x) => new DOMPoint(x, 0).matrixTransform(scene.getScreenCTM()).x - document.body.getBoundingClientRect().left;
    const cadre = (x) => borne(x - G.fen / 2, 0, LARGE - G.fen);
    vue(cadre(C[0])); G.k = scene.getScreenCTM().a; G.haut = inv(0, er.top)[1]; G.xg = px(30);
    vue(cadre(C[3])); G.bas = inv(0, er.bottom)[1]; G.xd = etroit && !couche ? W - 12 : px(X[3] + 305); G.xr = inv(G.xd + document.body.getBoundingClientRect().left, er.top)[0];

    /* 1. le cœur, puis le fil qui en sort */
    const M = coeur.getScreenCTM(), b = document.body.getBoundingClientRect(), Lc = coeur.getTotalLength(), pc = [];
    for (let i = 0; i <= 60; i++) { const q = coeur.getPointAtLength(Lc * i / 60), r = new DOMPoint(q.x, q.y).matrixTransform(M); pc.push([r.x - b.left, r.y - b.top, 0]); }
    let dc = 0; for (let i = 1; i < pc.length; i++) dc += Math.hypot(pc[i][0] - pc[i - 1][0], pc[i][1] - pc[i - 1][1]);
    const [cx, cy] = pc[60], u = M.a, o = mesurer($('.ouverture')), bas = o.y + o.h, droite = etroit ? W - 20 : cx + 62 * u;
    A = new Fil($('#fil-a'), [...pc,
      [cx + 9 * u, cy - 1 * u, 3], [cx + 24 * u, cy + 1 * u, 14], [(cx + 24 * u + droite) / 2, cy + 14 * u, 26], [droite, cy + (etroit ? 74 : 58) * u, 30], ...(etroit ? [[W - 11, cy + 130 * u, 26], [W - 11, bas - 112, 22]] : [[droite - 8 * u, cy + 116 * u, 30]]),
      [W * (etroit ? 0.74 : 0.66), bas - (etroit ? 52 : 66), 34], [W * 0.46, bas - 92, 34], [W * 0.26, bas - 66, 34], ...(etroit ? [] : [[G.xg + 60, bas - 78, 30]]), [G.xg, bas - 20, 26], [G.xg, h.y - 60 > bas - 10 ? h.y - 60 : bas + 4, 8], [G.xg, h.y + 24, 0]], etroit ? 0.5 : 1, dc);
    A.fin = A.L;

    /* 2. après la scène, le fil reprend exactement où il en était */
    const p = [[G.xd, h.y + h.h - 1, 0], [G.xd, h.y + h.h + 14, 8]], sols = [], n = [...document.querySelectorAll('[data-n]')].map(mesurer);
    const S = (...q) => q.forEach((v) => p.push([v[0], v[1], v[2] === undefined ? 28 : v[2]]));
    let av = null, demi = 0;
    n.forEach((a, i) => {
      const t = a.el.dataset.n, su = n[i + 1], y = (k) => a.y + a.h * k;
      if (t === 'entree') { S([W * 0.8, a.y - 34], [W * 0.6, a.y - 52], [W * 0.38, a.y - 34], [Math.max(W * 0.17, m + 46), a.y - 50], ...(serre ? [[m + 12, a.y - 46, 14], [m, a.y - 22, 12], [m, a.y + 50]] : [[m, a.y + 14]])); av = null; }
      else if (t === 'passe') { S([W - m - Math.max(34, demi + 12), y(0.56), demi ? 14 : 28], [W * 0.72, y(0.66)], [W * 0.5, y(0.5)], [W * 0.28, y(0.68)], [W * 0.1, y(0.54)], [m, y(0.98)]); av = null; demi = 0; }
      else if (t === 'aller') {
        S([m, y(0.05)], [W * 0.1, y(0.5)], [W * 0.3, y(0.62)], [W * 0.52, y(0.44)], [W * 0.75, y(0.6)], [W - m - 34, y(0.5)], [W - m, y(0.95)]);
        if (su) S([W - m, su.y - 10]);
        av = null;
      } else if (t === 'sol') {
        const s = a.y + a.h - 8 * a.w / a.el.firstElementChild.viewBox.baseVal.width, d = a.x + a.w;
        if (av && Math.abs(av.y - s) > 60) {
          if (!etroit && a.x > av.d - 60) S([av.d + 34, av.y + 10], [(av.d + a.x) / 2, av.y + 70], [(av.d + a.x) / 2 + 4, s - 70], [a.x - 26, s - 8]);
          else if (a.y - av.y < 170) {
            const q = Math.max(24, (a.y - av.y - 24) / 2);
            for (let j = 0; j <= 6; j++) S([W - m - q + q * Math.sin(j * Math.PI / 6), av.y + 2 + q - q * Math.cos(j * Math.PI / 6), 12]);
            S([W * 0.68, av.y + 2 * q + 8], [W * 0.4, av.y + 2 * q - 6], [m + 50, av.y + 2 * q + 6], [m, av.y + 2 * q + 60], [m, s - 44]);
          } else S([W - m - 20, av.y + 1, 8], [W - m - 3, av.y + 11, 8], [W - m, av.y + 30, 8], [W - m, (av.y + a.y) / 2], [W - m, a.y - 84], [W - m - 26, a.y - 52], [W * 0.5, a.y - 44], [m + 26, a.y - 50], [m, a.y - 10], [m, s - 44]);
        } else if (av) { const q = (av.d + a.x) / 2, r = 15; if (a.x - av.d > 34) for (let j = 0; j <= 8; j++) S([q - 5 + j * 1.25 + r * Math.sin(j * Math.PI / 4), s - r + r * Math.cos(j * Math.PI / 4), 5]); }
        else S(...(serre ? [[m, s - 60, 12], [m + 3, s - 12, 9], [m + 14, s - 2, 9]] : [[m, s - 90], [m + 24, s - 8]]));
        S([a.x + 6, s, 10], [a.x + a.w * 0.35, s + 1.5, 10], [a.x + a.w * 0.65, s - 1, 10], [d - 6, s, 10]);
        av = { d, y: s }; sols.push({ el: a.el, x: a.x + a.w * 0.35, y: s });
        if (su && su.el.dataset.n === 'passe') { const f = su.y + su.h * 0.56; if (f - s <= 200) { demi = (f - s) / 2; for (let j = 0; j <= 6; j++) S([W - m - demi + demi * Math.sin(j * Math.PI / 6), s + demi - demi * Math.cos(j * Math.PI / 6), 14]); } else if (etroit) S([W - m - 20, s + 1, 8], [W - m - 3, s + 11, 8], [W - m, s + 30, 8], [W - m, (s + f) / 2]); else S([Math.min(W - m - 60, d + 60), s + 3], [W - m - 26, s + 8], [W - m, (s + f) / 2]); if (f - s > 200) S([W - m, f - 60]); }
      } else {
        const rond = t === 'rond', X = a.x + a.w / 2, Y = a.y + a.h / 2, rx = a.w / 2 + (rond ? 12 : 26), ry = a.h / 2 + (rond ? 12 : 18);
        S([Math.max(6, X - rx - 14), Y - ry * (rond ? 0.95 : 2.4)]);
        for (let j = 0; j <= 13; j++) { const g = Math.PI * (1 - j / 6), k = 1 + (j > 11 ? 0.025 * (j - 11) : 0); S([X + Math.cos(g) * rx * k, Y + Math.sin(g) * ry * k, 8]); }
        if (rond && etroit) S([X, Y + ry + 22], [W - m - 30, Y + ry + 26], [W - m, Y + ry + 60], ...(su ? [[W - m, su.y - 60], [W - m, su.y + 12]] : []));
        else if (rond) S([X - rx * 0.5, Y + ry * 1.1], [X + rx * 0.5, Y + ry * 1.16], [W * 0.66, Y + ry * 1.12], [W - m - 40, Y + ry * 1.16], [W - m, Y + ry * 1.3]);
        av = null;
      }
    });
    B = new Fil($('#fil-b'), p, etroit ? 0.5 : 1);
    /* la bulle « ? » de Joseph s'ouvre quand le crayon arrive sous lui */
    const bq = $('.question');
    reponse = null;
    if (bq) { const s = sols.find((o) => o.el.contains(bq)), r = mesurer(s.el), x = r.x + r.w * 0.66; let g = 1e9, a = 0; B.p.forEach((q, i) => { const k = Math.abs(q[0] - x) + 3 * Math.abs(q[1] - s.y); if (k < g) { g = k; a = i * PAS; } }); reponse = { el: bq, a }; }
    allumes = sols.map((s) => { let g = 1e9, a = 0; B.p.forEach((q, i) => { const k = Math.abs(q[0] - s.x) + 3 * Math.abs(q[1] - s.y); if (k < g) { g = k; a = i * PAS; } }); return { el: s.el, a }; });

    /* 3. dans la scène : l'arrivée et le départ du fil */
    const plat = (q) => suivre(q.map((v) => [v[0], v[1], 0]), 6);
    G.arrivee = plat([[30, G.haut - 2], [30, G.haut + 60], [30, 150], [29, 270], [36, 326], [58, 339], [80, 322], [96, 313], [122, 313]]);
    G.depart = plat([[X[3] + 260, 316], [G.xr - 24, 322], [G.xr - 6, 342], [G.xr, 372], [G.xr, Math.max(380, G.bas - 4)], [G.xr, Math.max(386, G.bas + 1)]]);
    G.lv = Math.max(10, (G.bas - 372) * G.k);
    G.crayon = 1 / G.k;
    humeurs = []; dernier = null;

    /* sur l'accueil, le bouton flottant se place devant Joseph, sous le cœur */
    const j = mesurer($('.ouverture .portrait')), bh = flottant.offsetHeight, fb = parseFloat(getComputedStyle(flottant).bottom);
    flottant.style.setProperty('--lever', Math.max(0, innerHeight - fb - bh / 2 - (j.y + j.h * 0.83)).toFixed(0) + 'px');
  }

  /* ---------- la scène : le nœud passe de main en main ---------- */
  const noeud = $('#noeud'), halo = $('#noeud-halo'), recits = [...document.querySelectorAll('.recit')];
  const acteurs = [0, 1, 2, 3].map((i) => scene.querySelectorAll('.a' + i));
  const K = 150, Y0 = 313;
  /* [avancement, position du nœud, taille] */
  const C = X.map((x) => x + 150), etapes = [[0, C[0], 70], [0.16, C[0], 68], [0.25, C[1], 58], [0.27, C[1], 56], [0.35, C[2], 46], [0.4, C[2], 30], [0.53, C[2], 27], [0.62, C[3], 42], [0.68, C[3], 66], [1, C[3], 66]];
  const lire = (p, k) => { for (let i = 1; i < etapes.length; i++) if (p <= etapes[i][0]) { const a = etapes[i - 1], b = etapes[i]; return a[k] + (b[k] - a[k]) * phase(p, a[0], b[0]); } return etapes[etapes.length - 1][k]; };
  const OUTIL = (() => {
    const q = [[985, 316], [1015, 312], [1017, 248], [1175, 246], [1177, 366], [1015, 368], [1016, 278], [1176, 276], [1176, 312], [1205, 316]].map((v) => [v[0] + X[3] - 945, v[1]]), d = [0];
    for (let i = 1; i < q.length; i++) d.push(d[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
    return Array.from({ length: K }, (_, i) => { const s = d[d.length - 1] * i / (K - 1); let j = 0; while (j < q.length - 2 && d[j + 1] < s) j++; const f = (s - d[j]) / (d[j + 1] - d[j]); return [q[j][0] + (q[j + 1][0] - q[j][0]) * f, q[j][1] + (q[j + 1][1] - q[j][1]) * f]; });
  })();
  let humeurs = [], dernier = null;
  const humeur = (i, m) => { if (humeurs[i] !== m) { humeurs[i] = m; acteurs[i][0].dataset.m = m; } };
  /* ne garde que le début d'une ligne */
  function couper(q, l) {
    const r = [q[0]];
    for (let i = 1; i < q.length; i++) {
      const a = q[i - 1], b = q[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (l <= d) { const f = d ? l / d : 0; r.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); return r; }
      l -= d; r.push(b);
    }
    return r;
  }
  const long = (q) => { let l = 0; for (let i = 1; i < q.length; i++) l += Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]); return l; };

  /* s : pixels parcourus depuis l'entrée du fil dans la scène ; apres : pixels défilés après la fin de l'épingle */
  function jouer(p, t, s, apres) {
    const kx = lire(p, 1), r = lire(p, 2), ouvre = phase(p, 0.68, 0.78), outil = phase(p, 0.79, 0.87), rage = p > 0.38 && p < 0.54;
    const tremble = rage && !calme ? Math.sin(t / 23) * 3 : 0, mou = rage ? 0 : 7;
    let pts = G.arrivee.slice(0, -1);
    const la = long(pts);
    for (let x = 122; x < kx - r * 0.8; x += 24) { const pres = Math.min(...X.flatMap((a) => [Math.abs(x - a - 66), Math.abs(x - a - 234)])); pts.push([x, Y0 + mou * borne(pres / 40) * (0.6 + 0.4 * Math.sin(x / 37 + t / 900))]); }
    for (let j = 0; j < K; j++) {
      const i = j * 20 / (K - 1), n = [kx + tremble + Math.cos(i * 2.35) * r * (0.62 + 0.42 * Math.sin(i * 1.3)), Y0 - 6 + Math.sin(i * 2.35) * r * (0.56 + 0.42 * Math.cos(i * 0.9))];
      const x = X[3] + 40 + 220 * j / (K - 1), l = [x, Y0 + 3 * j / K + 16 * Math.sin(220 * j / (K - 1) / 35 + t / 700) * Math.sin(Math.PI * j / (K - 1))];
      const a = [n[0] + (l[0] - n[0]) * ouvre, n[1] + (l[1] - n[1]) * ouvre];
      pts.push([a[0] + (OUTIL[j][0] - a[0]) * outil, a[1] + (OUTIL[j][1] - a[1]) * outil]);
    }
    let bout = null;
    /* arrivée : le crayon descend, puis gribouille le nœud */
    const su = s / G.k;
    if (su < la) { pts = su > 0 ? couper(pts, su) : []; bout = su > 0; }
    else { const g = (s - la * G.k) / (G.H * 0.24); if (g < 1) { const tot = long(pts); pts = couper(pts, la + (tot - la) * (0.35 * g + 0.65 * g * g * (3 - 2 * g))); bout = true; } }
    /* départ : le fil ressort de l'outil et file vers la suite */
    if (p > 0.87) {
      const ld = long(G.depart), lh = ld - G.lv / G.k, l = lh * borne((p - 0.87) / 0.13) + apres / G.k;
      const q = couper(G.depart, l); pts = pts.concat(q.slice(1)); bout = l < ld - 0.5;
    }
    let d = '';
    if (pts.length > 1) {
      d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
      for (let i = 1; i < pts.length - 1; i++) d += `Q${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${((pts[i][0] + pts[i + 1][0]) / 2).toFixed(1)} ${((pts[i][1] + pts[i + 1][1]) / 2).toFixed(1)}`;
      const f = pts[pts.length - 1]; d += `L${f[0].toFixed(1)} ${f[1].toFixed(1)}`;
    }
    noeud.setAttribute('d', d); halo.setAttribute('d', d);

    humeur(0, p < 0.03 ? 'sourire' : p < 0.16 ? 'pense' : p < 0.36 ? 'inquiet' : p < 0.54 ? 'surpris' : p < 0.68 ? 'inquiet' : p < 0.81 ? 'sourire' : 'grand');
    humeur(1, p < 0.18 ? 'sourire' : p < 0.34 ? 'inquiet' : p < 0.54 ? 'surpris' : p < 0.68 ? 'pense' : p < 0.81 ? 'sourire' : 'grand');
    humeur(2, p < 0.3 ? 'sourire' : p < 0.38 ? 'agace' : rage ? 'crie' : p < 0.68 ? 'surpris' : p < 0.81 ? 'sourire' : 'grand');
    humeur(3, p < 0.38 ? 'sourire' : p < 0.54 ? 'surpris' : p < 0.73 ? 'pense' : p < 0.81 ? 'sourire' : 'grand');
    acteurs.forEach((g, i) => { const on = i === 0 ? su > la * 0.86 : i === 3 ? p > 0.53 : kx > X[i] + 40; g.forEach((e) => e.classList.toggle('eteint', !on)); });
    if (window.sonEffet) { if (rage && !scene.classList.contains('fache')) window.sonEffet('corde'); if (p > 0.85 && !scene.classList.contains('outil')) window.sonEffet('outil'); }
    scene.classList.toggle('fache', rage); scene.classList.toggle('outil', p > 0.85);
    const ici = p < 0.17 ? 0 : p < 0.55 ? 1 : p < 0.78 ? 2 : 3;
    recits.forEach((e, i) => e.classList.toggle('ici', i === ici));
    vue(borne(kx - G.fen / 2, 0, LARGE - G.fen));
    return bout && pts.length > 1 ? pts[pts.length - 1] : null;
  }

  /* ---------- le crayon : il penche dans le sens du trait, avec un peu de retard ---------- */
  function Crayon(el) {
    let a = 38, x = null, y = null, vx = 0, vy = 0, cap = null, tour = 0;
    return (pt, dt, ech = 1, ampli = 1) => {
      el.vitesse = 0;
      el.style.opacity = pt && !calme ? 1 : 0;
      if (!pt) return;
      if (x !== null) {
        /* de quoi faire entendre le crayon : sa vitesse, et si ça tourne */
        const l = Math.hypot(pt[0] - x, pt[1] - y);
        if (l > 0.4) { const c = Math.atan2(pt[1] - y, pt[0] - x); if (cap !== null) { let d = Math.abs(c - cap); if (d > Math.PI) d = 2 * Math.PI - d; tour += (borne(d / Math.max(l, 2) * 45) - tour) * (1 - Math.exp(-dt / 60)); } cap = c; }
        el.vitesse = l * ampli / dt; el.virage = tour;
        const f = 1 - Math.exp(-dt / 140); vx += (borne((pt[0] - x) / dt * 1.4, -1, 1) - vx) * f; vy += (borne((pt[1] - y) / dt * 1.4, -1, 1) - vy) * f; }
      [x, y] = pt;
      a += (38 - 13 * vx + 7 * vy - a) * (1 - Math.exp(-dt / 180));
      el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(${ech.toFixed(3)})`);
    };
  }
  const crayon = Crayon($('#crayon')), crayonScene = Crayon($('#crayon-scene'));

  /* ---------- à chaque image ---------- */
  let ys = null, vs = 0, avant = 0, intro = 0;
  function image(t) {
    const dt = borne(t - avant, 1, 50); avant = t;
    const { H, h } = G, y = scrollY, max = racine.scrollHeight - innerHeight;
    /* le défilement est amorti : la main accélère et ralentit, elle ne saute pas */
    if (ys === null || calme) ys = y;
    else {
      const T = 0.13, w = 2 / T, d = dt / 1000, e = w * d, f = 1 / (1 + e + 0.48 * e * e + 0.235 * e * e * e), c = ys - y, g = (vs + w * c) * d;
      vs = (vs - w * g) * f; ys = y + (c + g) * f;
      if (Math.abs(ys - y) < 0.05 && Math.abs(vs) < 1) { ys = y; vs = 0; }
    }

    /* 1. ouverture : le cœur se dessine tout seul, la suite vient en défilant */
    if (intro < 1 && A.p[0][1] < y + innerHeight * 0.92) intro = calme ? 1 : Math.min(1, intro + dt / 1500);
    intro = Math.max(intro, borne((ys + 0.64 * H - A.p[0][1]) / 260) * (ys > 40 ? 1 : 0));
    const la = calme ? A.L : A.longueur(ys + 0.64 * H), i = doux(intro);
    A.tracer(intro < 1 ? la * i : la);

    /* 2. la scène */
    const finEpingle = h.y + h.h - H, p = borne((ys - h.y) / (h.h - H)), e = Math.max(0, ys - finEpingle);
    const cadence = 1 - (0.36 * H - G.lv) / (1.2 * H), apres = e * cadence;
    const r = histoire.getBoundingClientRect(); let bs = null;
    /* le bouton flottant s'efface devant l'histoire du nœud et devant le contact */
    flottant.classList.toggle('accueil', ys < 0.3 * H);
    flottant.classList.toggle('cache', (r.top < H * 0.45 && r.bottom > H * 0.8) || contact.getBoundingClientRect().top < H * 0.85);
    const visible = r.top < innerHeight + 80 && r.bottom > -80;
    if (visible) bs = jouer(p, calme ? 0 : t, calme ? 1e6 : ys + 0.64 * H - h.y, calme ? 1e6 : apres);

    /* 3. la suite de la page */
    const q = max > 0 ? borne(ys / max) : 1, bas = h.y + h.h + Math.max(e < 1.2 * H ? apres - G.lv : -1e9, e >= 1.2 * H ? e - 0.36 * H : -1e9) + 0.42 * H * Math.pow(q, 6);
    const lb = calme ? B.L : ys < finEpingle ? 0 : B.longueur(bas);
    B.tracer(lb);
    if (reponse && window.sonEffet && B.fait >= reponse.a && !reponse.el.classList.contains('vue')) window.sonEffet('outil', 0.6);
    if (reponse) reponse.el.classList.toggle('vue', B.fait >= reponse.a);
    allumes.forEach((s) => s.el.classList.toggle('eteint', B.fait < s.a));

    const surA = A.fait > 0 && A.fait < A.L - 26 && lb <= 0, surB = lb > 0 && lb < B.L - 1;
    crayon(surB ? B.point(lb) : surA ? A.point(A.fait) : null, dt, G.taille);
    crayonScene(surA || surB || !visible ? null : bs, dt, G.crayon * G.taille, G.k);
    if (window.sonCrayon) { const c = $('#crayon'), d = $('#crayon-scene'), m = d.vitesse > c.vitesse ? d : c; window.sonCrayon(m.vitesse || 0, m.virage || 0); }
    requestAnimationFrame(image);
  }
  poser();
  let attente; new ResizeObserver(() => { clearTimeout(attente); attente = setTimeout(poser, 60); }).observe(document.body);
  if (document.fonts) document.fonts.ready.then(poser);
  requestAnimationFrame(image);
})();
