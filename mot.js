/* La fenêtre « M'écrire » : elle prépare le mail, rien ne part sans la personne. */
(() => {
  const f = document.querySelector('#mot'), adresse = 'joseph.beurier@etik.com';
  if (!f || !f.showModal) return; /* sinon, les liens mènent au contact en bas de page */
  const texte = f.querySelector('textarea'), nom = f.querySelector('input'), suite = f.querySelector('.suite-mot'), copier = f.querySelector('.copier');
  document.querySelectorAll('a[href="#ecrire"]').forEach((a) => {
    a.setAttribute('aria-haspopup', 'dialog');
    a.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault(); suite.textContent = ''; f.showModal();
      /* sur téléphone, le clavier ne s'ouvre que si on touche la zone de texte */
      (matchMedia('(pointer: coarse)').matches ? f.querySelector('h2') : texte).focus({ preventScroll: true });
    });
  });
  f.querySelector('.fermer').addEventListener('click', () => f.close());
  /* un appui à côté de la fenêtre la ferme aussi ; le texte déjà écrit est gardé */
  let dehors = false;
  f.addEventListener('pointerdown', (e) => { dehors = e.target === f; });
  f.addEventListener('click', (e) => { if (dehors && e.target === f) f.close(); });
  /* les boutons commencent la phrase ; ce qui est déjà écrit est gardé */
  const departs = [...f.querySelectorAll('[data-debut]')], debut = (b) => b.dataset.debut.replace(/\u00a0/g, ' ');
  departs.forEach((b) => {
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => {
      const avant = departs.find((d) => texte.value.startsWith(debut(d))), reste = avant ? texte.value.slice(debut(avant).length) : texte.value;
      texte.value = debut(b) + reste;
      departs.forEach((d) => d.setAttribute('aria-pressed', String(d === b)));
      texte.focus(); texte.setSelectionRange(texte.value.length, texte.value.length); texte.scrollTop = texte.scrollHeight;
    });
  });
  const message = () => texte.value.trim() + (nom.value.trim() ? '\n\n' + nom.value.trim() : '');
  f.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    location.href = `mailto:${adresse}?subject=${encodeURIComponent('Un nœud à dénouer')}&body=${encodeURIComponent(message().replace(/\n/g, '\r\n'))}`;
    suite.textContent = "Votre messagerie s'ouvre avec le texte. Il reste à appuyer sur envoyer, et je réponds sous 72 heures. Si rien ne s'ouvre, copiez mon adresse juste en dessous.";
  });
  copier.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(adresse); copier.textContent = 'Adresse copiée'; setTimeout(() => { copier.textContent = "Copier l'adresse"; }, 2500); }
    catch (e) { const s = getSelection(), r = document.createRange(); r.selectNodeContents(f.querySelector('.adresse-mot')); s.removeAllRanges(); s.addRange(r); }
  });
})();
