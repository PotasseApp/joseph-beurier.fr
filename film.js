/* Le film : la vidéo ne se charge et ne démarre que si on le demande. */
(() => {
  const f = document.querySelector('#film'), lien = document.querySelector('.voir');
  if (!f || !lien || !f.showModal) return; /* sinon, le lien ouvre simplement la vidéo */
  const v = f.querySelector('video');
  lien.setAttribute('aria-haspopup', 'dialog');
  lien.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    if (!v.getAttribute('src')) v.src = lien.getAttribute('href');
    if (v.ended) v.currentTime = 0;
    f.showModal();
    const p = v.play(); if (p) p.catch(() => {}); /* si le navigateur refuse, les commandes restent là */
  });
  f.querySelector('.fermer').addEventListener('click', () => f.close());
  f.addEventListener('click', (e) => { if (e.target === f) f.close(); });
  f.addEventListener('close', () => v.pause());
})();
