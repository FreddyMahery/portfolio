// Thème choisi avec le bouton de l’en-tête (décision D51). Une seule source pour le script de tête (Base.astro)
// et pour le module du bouton (src/scripts/theme.js).
// Le choix est gardé dans le navigateur (localStorage, clé « theme ») et posé sur <html data-theme="clair|sombre"> ;
// sans choix gardé, pas d’attribut : le thème suit le réglage du système (jetons.css).

export const cleTheme = 'theme';
export const themes = ['clair', 'sombre'];

// Script de tête : il s’exécute avant le premier affichage, ce qui évite d’afficher un instant le mauvais thème.
// Il pose aussi la classe js sur <html> : le bouton de thème ne s’affiche qu’avec JavaScript.
// Écrit tel quel dans la page (script classique, pas un module) ; Base.astro ajoute son empreinte à la politique
// de sécurité. Tout changement de ce texte change l’empreinte, recalculée à chaque construction.
const valide = themes.map((theme) => `t==='${theme}'`).join('||');
export const scriptTete =
  `(function(){var r=document.documentElement;r.classList.add('js');` +
  `try{var t=localStorage.getItem('${cleTheme}');if(${valide})r.setAttribute('data-theme',t)}catch(e){}})();`;
