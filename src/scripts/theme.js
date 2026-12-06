// Bouton de thème (décision D51 ; animation M16 dans mouvement.css ; composant BasculeTheme.astro).
// - Sans choix gardé, le site suit le réglage du système (jetons.css).
// - Un clic affiche l’autre thème et garde ce choix dans le navigateur ; si ce choix est le thème du système,
//   il est effacé : le site suit de nouveau le système.
// - Le bouton dit son état avec aria-pressed (« Thème sombre », enfoncé ou non).
// - Les autres onglets suivent (événement storage), comme une page rouverte par « Précédent » (pageshow).
// - Un lien marqué data-adresse-theme (schéma OSPF en grand) mène au fichier du thème choisi.
// - Le changement se fait en fondu (View Transitions), sauf si le visiteur demande à réduire les animations.
// Le thème gardé est posé avant le premier affichage par le script de tête (src/lib/theme.js, Base.astro).
import { cleTheme, themes } from '../lib/theme.js';

const racine = document.documentElement;
const systemeSombre = window.matchMedia('(prefers-color-scheme: dark)');
const animationsPermises = window.matchMedia('(prefers-reduced-motion: no-preference)');
const boutons = document.querySelectorAll('.bascule-theme');

function lireChoix() {
  try {
    const choix = localStorage.getItem(cleTheme);
    return themes.includes(choix) ? choix : null;
  } catch {
    return null; // stockage refusé : aucun choix gardé
  }
}

function garderChoix(choix) {
  try {
    if (choix) localStorage.setItem(cleTheme, choix);
    else localStorage.removeItem(cleTheme);
  } catch {
    // stockage refusé : le choix ne vaut que pour cette page
  }
}

const themeDuSysteme = () => (systemeSombre.matches ? 'sombre' : 'clair');
const themeAffiche = () => racine.dataset.theme ?? themeDuSysteme();

/** Pose le choix sur <html> (ou le retire) et met l’état des boutons à jour. */
function appliquer(choix) {
  if (choix) racine.dataset.theme = choix;
  else delete racine.dataset.theme;
  const sombre = String(themeAffiche() === 'sombre');
  for (const bouton of boutons) bouton.setAttribute('aria-pressed', sombre);
  // Schéma OSPF « en grand » : le fichier du thème choisi, ou celui qui suit le système.
  for (const lien of document.querySelectorAll('a[data-adresse-theme]')) {
    lien.href = `${lien.dataset.adresseTheme}${choix ? `-${choix}` : ''}.svg`;
  }
}

function basculer() {
  const suivant = themeAffiche() === 'sombre' ? 'clair' : 'sombre';
  const choix = suivant === themeDuSysteme() ? null : suivant;
  garderChoix(choix);
  if (animationsPermises.matches && document.startViewTransition) document.startViewTransition(() => appliquer(choix));
  else appliquer(choix);
}

for (const bouton of boutons) bouton.addEventListener('click', basculer);
// Réglage du système changé : l’état du bouton suit (les couleurs, elles, suivent par jetons.css).
systemeSombre.addEventListener('change', () => appliquer(racine.dataset.theme ?? null));
// Choix fait dans un autre onglet, ou page rouverte depuis le cache du navigateur.
window.addEventListener('storage', (evenement) => {
  if (evenement.key === cleTheme || evenement.key === null) appliquer(lireChoix());
});
window.addEventListener('pageshow', (evenement) => {
  if (evenement.persisted) appliquer(lireChoix());
});
appliquer(racine.dataset.theme ?? null);
