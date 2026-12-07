// Page Contact (cahier v3, 7.11), chargé seulement par cette page.
// « Copier l’adresse » : copie l’adresse e-mail dans le presse-papiers et l’annonce (zone role="status").
// Sans JavaScript, le bouton n’est pas affiché ; l’adresse reste écrite, sélectionnable et cliquable.
// Pièce jointe (D52) : format et taille vérifiés dès le choix du fichier ; le champ est marqué aria-invalid, l’aide
// sous le champ passe en couleur d’erreur (comme les autres champs) et le navigateur dit pourquoi.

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

// Netlify coupe un envoi au bout de 30 secondes : 3 Mo passent en 25 secondes à 1 Mbit/s.
const piece = document.getElementById('champ-piece');
const tailleMax = 3 * 1024 * 1024;
const formats = /\.(pdf|docx|odt)$/i;

piece?.addEventListener('change', () => {
  const fichier = piece.files[0];
  let message = '';
  if (fichier && !formats.test(fichier.name)) message = 'Ce format n’est pas accepté. Choisissez un fichier PDF, .docx ou .odt.';
  else if (fichier && fichier.size > tailleMax) message = 'Ce fichier dépasse 3\u00a0Mo.';
  piece.setCustomValidity(message);
  if (message) {
    piece.setAttribute('aria-invalid', 'true');
    piece.reportValidity();
  } else {
    piece.removeAttribute('aria-invalid');
  }
});
