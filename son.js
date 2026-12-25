/* Le son, seulement si on le demande : le crayon dans les virages et le nœud, la corde qui se tend, l'outil qui apparaît. */
(() => {
  const bouton = document.querySelector('#son'), Contexte = window.AudioContext || window.webkitAudioContext;
  if (!bouton || !Contexte) { if (bouton) bouton.hidden = true; return; }
  let allume = false, ctx = null, sortie, trait, pret = null, sons = {}, dernier = {};
  try { allume = localStorage.getItem('son') === '1'; } catch (e) {}
  const etiquette = () => { bouton.setAttribute('aria-pressed', String(allume)); bouton.setAttribute('aria-label', allume ? 'Couper le son' : 'Mettre le son'); };

  /* fond la fin de l'enregistrement dans son début, pour qu'il tourne sans à-coup */
  function boucle(b) {
    const a = b.getChannelData(0), n = Math.round(b.sampleRate * 0.4), de = Math.round(b.sampleRate * 0.1), L = a.length - 2 * de - n;
    const r = ctx.createBuffer(1, L, b.sampleRate), d = r.getChannelData(0);
    for (let i = 0; i < L; i++) { const k = i / n; d[i] = k < 1 ? a[de + i] * Math.sqrt(k) + a[de + L + i] * Math.sqrt(1 - k) : a[de + i]; }
    return r;
  }
  function charger() {
    if (pret) return pret;
    ctx = new Contexte(); sortie = ctx.createGain(); sortie.gain.value = 0; sortie.connect(ctx.destination);
    const lire = (f) => fetch(f).then((r) => { if (!r.ok) throw new Error(f); return r.arrayBuffer(); }).then((t) => new Promise((ok, non) => ctx.decodeAudioData(t, ok, non)));
    pret = Promise.all(['sons/crayon.mp3', 'sons/corde.mp3', 'sons/outil.mp3'].map(lire)).then(([c, corde, outil]) => {
      sons = { corde, outil };
      trait = { source: ctx.createBufferSource(), gain: ctx.createGain() };
      trait.source.buffer = boucle(c); trait.source.loop = true; trait.gain.gain.value = 0;
      trait.source.connect(trait.gain); trait.gain.connect(sortie); trait.source.start();
    }).catch(() => { bouton.hidden = true; });
    return pret;
  }
  const regler = () => {
    if (allume) { charger(); ctx.resume(); }
    if (ctx) sortie.gain.setTargetAtTime(allume && !document.hidden ? 0.55 : 0, ctx.currentTime, 0.08);
  };
  bouton.addEventListener('click', (e) => {
    e.stopPropagation(); allume = !allume; etiquette(); regler();
    try { localStorage.setItem('son', allume ? '1' : '0'); } catch (x) {}
    if (allume) pret.then(() => window.sonEffet('outil', 0.5));
  });
  /* déjà demandé à une autre visite : il revient au premier geste, comme les navigateurs l'exigent */
  if (allume) ['pointerup', 'keydown'].forEach((g) => addEventListener(g, function f() { removeEventListener(g, f); if (allume) regler(); }));
  document.addEventListener('visibilitychange', () => { if (ctx) regler(); });

  /* vitesse du crayon en px par ms, virage de 0 (tout droit) à 1 (très serré) */
  window.sonCrayon = (vitesse, virage) => {
    if (!allume || !trait) return;
    const v = Math.min(1, vitesse / 1.6), g = v < 0.02 ? 0 : Math.sqrt(v) * (0.06 + 0.94 * virage);
    trait.gain.gain.setTargetAtTime(g * 0.8, ctx.currentTime, g > trait.gain.gain.value ? 0.04 : 0.12);
    trait.source.playbackRate.setTargetAtTime(0.86 + 0.3 * v, ctx.currentTime, 0.1);
  };
  window.sonEffet = (nom, force = 1) => {
    if (!allume || !sons[nom] || ctx.currentTime - (dernier[nom] ?? -9) < 3) return;
    dernier[nom] = ctx.currentTime;
    const s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = sons[nom]; g.gain.value = force * (nom === 'corde' ? 0.5 : 0.4); s.connect(g); g.connect(sortie); s.start();
  };
  etiquette();
})();
