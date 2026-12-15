// Typographie française (cahier v3, 4.5) : espaces insécables là où elles sont exigées.
const insecable = ' ';

// Gluon de mots (U+2060, « word joiner ») : invisible, il interdit la coupure de ligne là où il est placé.
const gluon = '\u2060';

// Espace insécable ordinaire (U+00A0), avant le point médian des listes « A · B · C » : la ligne se coupe après le point.
const avantPoint = '\u00a0';

/**
 * Remplace l’espace ordinaire avant « : ; ! ? » % », après « et entre les milliers ; colle le trait d’union
 * au mot qui le suit (« multi-agents », « GPT-2 », « ci-dessus » ne se coupent jamais en fin de ligne) ; colle « · » au mot
 * qui le précède (une liste « Python · PHP » ne commence jamais une ligne par un point).
 */
export function fr(texte) {
  if (typeof texte !== 'string') return texte;
  return texte
    .replace(/ ([:;!?»%])/g, `${insecable}$1`)
    .replace(/« /g, `«${insecable}`)
    .replace(/(\d) (\d{3})(?!\d)/g, `$1${insecable}$2`)
    .replace(/ · /g, `${avantPoint}· `)
    .replace(/(?<=[\p{L}\p{N}])-(?=[\p{L}\p{N}])/gu, `-${gluon}`);
}

/** fr() pour les balises de tête (titre de l’onglet, description, partage) : sans gluon invisible. */
export const frMeta = (texte) =>
  typeof texte === 'string' ? fr(texte).replaceAll(gluon, '').replaceAll(`${avantPoint}· `, ' · ') : texte;

const nombres = ['Aucun', 'Un', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix'];

/** Nombre en toutes lettres, avec une majuscule : « Quatre ». */
export const enLettres = (n) => nombres[n] ?? String(n);

const mois = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

/** Date ISO (2026-12-05) écrite en toutes lettres : « 5 décembre 2026 ». */
export function dateLongue(iso) {
  const [annee, m, jour] = iso.split('-').map(Number);
  return `${jour === 1 ? '1er' : jour}${insecable}${mois[m - 1]} ${annee}`;
}
