/* Le bouton Nuit / Jour, commun à toutes les pages. */
(() => {
  const mode = document.querySelector('#mode'), racine = document.documentElement;
  const estNuit = () => racine.dataset.theme ? racine.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  const etiquette = () => { mode.textContent = estNuit() ? 'Jour' : 'Nuit'; mode.setAttribute('aria-pressed', estNuit()); };
  try { const m = localStorage.getItem('mode'); if (m) racine.dataset.theme = m; } catch (e) {}
  mode.addEventListener('click', () => {
    racine.dataset.theme = estNuit() ? 'light' : 'dark';
    try { localStorage.setItem('mode', racine.dataset.theme); } catch (e) {}
    etiquette();
  });
  new MutationObserver(etiquette).observe(racine, { attributes: true, attributeFilter: ['data-theme'] });
  etiquette();
})();
