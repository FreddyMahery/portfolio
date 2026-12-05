// Typographie française (cahier v3, 4.5) : espaces insécables là où elles sont exigées.
const insecable = ' ';

/** Remplace l’espace ordinaire avant « : ; ! ? » % », après « et entre les milliers. */
export function fr(texte) {
  if (typeof texte !== 'string') return texte;
  return texte
    .replace(/ ([:;!?»%])/g, `${insecable}$1`)
    .replace(/« /g, `«${insecable}`)
    .replace(/(\d) (\d{3})(?!\d)/g, `$1${insecable}$2`);
}

const nombres = ['Aucun', 'Un', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six'];

/** Nombre en toutes lettres, avec une majuscule : « Quatre ». */
export const enLettres = (n) => nombres[n] ?? String(n);

const mois = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

/** Date ISO (2026-12-05) écrite en toutes lettres : « 5 décembre 2026 ». */
export function dateLongue(iso) {
  const [annee, m, jour] = iso.split('-').map(Number);
  return `${jour === 1 ? '1er' : jour}${insecable}${mois[m - 1]} ${annee}`;
}
