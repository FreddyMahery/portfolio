// Contrôle automatique des règles de REGLES.md. Lancer avec « npm run verifier ».
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const erreurs = [];
const lire = (chemin) => readFileSync(chemin, 'utf8');
const lister = (dossier) =>
  readdirSync(dossier, { withFileTypes: true }).flatMap((entree) => {
    const chemin = join(dossier, entree.name);
    return entree.isDirectory() ? lister(chemin) : [chemin];
  });
const signaler = (fichier, message) => erreurs.push(`${relative('.', fichier)} : ${message}`);

// 1. Styles : les valeurs brutes restent dans jetons.css
for (const fichier of lister('src').filter((f) => /\.(css|astro)$/.test(f))) {
  const source = lire(fichier);
  const styles = fichier.endsWith('.css')
    ? source
    : [...source.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n');
  const css = styles.replace(/\/\*[\s\S]*?\*\//g, '');
  if (!fichier.endsWith('jetons.css')) {
    const brutes = css.match(/#[0-9a-f]{3,8}\b|\b(rgb|hsl)a?\(|\b\d*\.?\d+px\b/gi);
    if (brutes) signaler(fichier, `valeur brute à remplacer par une variable (${brutes.join(', ')})`);
  }
  if (/^\s*#[a-z][\w-]*[^;]*\{/im.test(css)) signaler(fichier, 'identifiant utilisé comme sélecteur');
  if (css.includes('!important') && !css.includes('prefers-reduced-motion: reduce')) {
    signaler(fichier, '!important interdit');
  }
}

// 2. Aucune adresse e-mail réelle dans le code
for (const fichier of [...lister('src'), ...lister('public')].filter((f) => /\.(astro|js|ts|md|css|txt)$/.test(f))) {
  if (!fichier.includes('OFL-') && /[\w.+-]+@(?!exemple\.)[\w-]+\.[a-z]{2,}/i.test(lire(fichier))) {
    signaler(fichier, 'adresse e-mail écrite en dur (utiliser COURRIEL_CONTACT)');
  }
}

// 3. Pages construites
const pages = lister('dist').filter((f) => f.endsWith('.html'));
const titres = new Map();
const decoder = (texte) =>
  texte.replace(/&nbsp;/g, ' ').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');

for (const page of pages) {
  const html = lire(page);
  const titre = html.match(/<title>(.*?)<\/title>/)?.[1];
  if (!titre) signaler(page, 'titre manquant');
  else if (titres.has(titre)) signaler(page, `titre identique à ${titres.get(titre)}`);
  else titres.set(titre, relative('dist', page));
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) signaler(page, 'il faut exactement un h1');
  if (/<[^>]+\sstyle=/.test(html)) signaler(page, 'attribut style interdit');
  if (/<[^>]+\son[a-z]+=/.test(html)) signaler(page, 'attribut onclick ou équivalent interdit');
  for (const image of html.match(/<img\b[^>]*>/g) ?? []) {
    if (!/\salt(=|\s|>)/.test(image) || !/\swidth=/.test(image) || !/\sheight=/.test(image)) {
      signaler(page, `image sans alt, width ou height : ${image}`);
    }
  }

  const texte = decoder(
    html.replace(/<(script|style|svg|pre|code)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, '\n'),
  );
  const visible = `${texte}\n${decoder(titre ?? '')}`;
  const regles = [
    [/\[[^\]\n]*\]/, 'information entre crochets encore à fournir'],
    [/\p{L}'\p{L}/u, 'apostrophe droite au lieu de ’'],
    [/\S [:;!?]/, 'espace insécable manquante avant : ; ! ?'],
    [/assez bien|mention (passable|bien|très bien)/i, 'mention d’examen affichée'],
    [/\+261/, 'numéro de téléphone affiché'],
  ];
  for (const [motif, message] of regles) {
    const trouve = visible.match(motif);
    if (trouve) signaler(page, `${message} (« ${trouve[0]} »)`);
  }

  for (const [, lien] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    const cible = join('dist', lien === '/' ? 'index.html' : lien);
    if (!existsSync(cible)) signaler(page, `lien interne cassé : ${lien}`);
  }
}

// 4. Contrastes des couleurs, thèmes clair et sombre
const jetons = lire('src/styles/jetons.css');
const couleurs = (bloc) => Object.fromEntries([...bloc.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));
const [clairSource, sombreSource] = jetons.split('prefers-color-scheme: dark');
const clair = couleurs(clairSource);
const themes = { clair, sombre: { ...clair, ...couleurs(sombreSource.split('@media')[0]) } };
const luminance = (hex) => {
  const [r, v, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * v + 0.0722 * b;
};
const contraste = (a, b) => {
  const [haut, bas] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (haut + 0.05) / (bas + 0.05);
};
const paires = [
  ...['texte', 'secondaire', 'principale'].flatMap((c) => ['fond', 'surface', 'accent-doux'].map((f) => [c, f])),
  ['sur-principale', 'principale'],
  ['sur-principale', 'principale-survol'],
];
for (const [theme, valeurs] of Object.entries(themes)) {
  for (const [avant, arriere] of paires) {
    const rapport = contraste(valeurs[avant], valeurs[arriere]);
    if (rapport < 4.5) erreurs.push(`contraste ${theme} : ${avant} sur ${arriere} = ${rapport.toFixed(2)} (4,5 au moins)`);
  }
}

if (erreurs.length) {
  console.error(`${erreurs.length} problème(s) :\n- ${erreurs.join('\n- ')}`);
  process.exit(1);
}
console.log(`Règles respectées : ${pages.length} pages contrôlées.`);
