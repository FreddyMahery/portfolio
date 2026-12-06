// Lecture des couleurs de jetons.css, pour le vérificateur (contrastes, AUTO-09 et AUTO-14 ; AUTO-21) et le
// schéma OSPF en grand : jetons.css reste la seule source des couleurs (cahier v3, 8.1).
// Trois blocs comptent :
// - « :root », thème clair (le premier bloc :root du fichier) ;
// - « :root:not([data-theme="clair"]) », thème sombre selon le réglage du système ;
// - « :root[data-theme="sombre"] », thème sombre choisi avec le bouton de thème (D51).
// Les deux blocs sombres doivent être identiques (AUTO-21).

export const selecteurs = {
  clair: ':root {',
  sombreSysteme: ':root:not([data-theme="clair"]) {',
  sombreChoisi: ':root[data-theme="sombre"] {',
};

/** Texte entre les accolades du premier bloc qui suit le sélecteur, sans les commentaires ; null s’il manque. */
export function bloc(css, selecteur) {
  const sansCommentaires = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const debut = sansCommentaires.indexOf(selecteur);
  if (debut < 0) return null;
  const ouverture = debut + selecteur.length;
  const fermeture = sansCommentaires.indexOf('}', ouverture);
  return sansCommentaires.slice(ouverture, fermeture);
}

/** Déclarations d’un bloc, dans l’ordre : [[propriété, valeur], …]. */
export const declarations = (texte) =>
  [...(texte ?? '').matchAll(/([\w-]+)\s*:\s*([^;]+);/g)].map(([, propriete, valeur]) => [propriete, valeur.trim()]);

/** Variables d’un bloc : { fond: '#ffffff', anneau-focus: 'var(--principale)', … }. */
export const variables = (texte) =>
  Object.fromEntries(declarations(texte).filter(([p]) => p.startsWith('--')).map(([p, v]) => [p.slice(2), v]));

/** Remplace les renvois var(--x) par leur valeur et ne garde que les couleurs #rrggbb. */
export function couleurs(theme) {
  const sortie = {};
  for (const nom of Object.keys(theme)) {
    let valeur = theme[nom];
    for (let i = 0; i < 5 && valeur?.startsWith('var('); i++) valeur = theme[valeur.slice(6, -1)];
    if (/^#[0-9a-f]{6}$/i.test(valeur ?? '')) sortie[nom] = valeur;
  }
  return sortie;
}

/** Couleurs des thèmes clair et sombre (le sombre complète le clair), et texte brut des deux blocs sombres. */
export function lireThemes(css) {
  const clair = variables(bloc(css, selecteurs.clair));
  const sombreSysteme = bloc(css, selecteurs.sombreSysteme);
  const sombreChoisi = bloc(css, selecteurs.sombreChoisi);
  return {
    clair: couleurs(clair),
    sombre: couleurs({ ...clair, ...variables(sombreSysteme) }),
    blocs: { sombreSysteme, sombreChoisi },
  };
}
