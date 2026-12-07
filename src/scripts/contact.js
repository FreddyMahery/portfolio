// Page Contact (cahier v3, 7.11), chargé seulement par cette page.
// « Copier l’adresse » : copie l’adresse e-mail dans le presse-papiers et l’annonce (zone role="status").
// Sans JavaScript, le bouton n’est pas affiché ; l’adresse reste écrite, sélectionnable et cliquable.

const etat = document.getElementById('etat-copie');
let minuterie;

for (const bouton of document.querySelectorAll('.copier')) {
  bouton.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard) throw new Error('presse-papiers indisponible');
      await navigator.clipboard.writeText(bouton.dataset.adresse);
      etat.textContent = 'Adresse copiée.';
    } catch {
      etat.textContent = 'Copie impossible. Sélectionnez l’adresse ci-dessus.';
    }
    clearTimeout(minuterie);
    minuterie = setTimeout(() => {
      etat.textContent = '';
    }, 5000);
  });
}
