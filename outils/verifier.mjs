// Contrôles automatiques de REGLES.md (cahier v3, 18.2 : AUTO-01 à AUTO-18 ; AUTO-20 et AUTO-21 ajoutés le 6 décembre).
// Lancer avec « npm run verifier ».
// AUTO-19 (construction depuis un clone neuf) se fait à la main : npm ci, puis npm run verifier.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { gzipSync } from 'node:zlib';
import { HtmlValidate } from 'html-validate';
import { declarations, lireThemes } from '../src/lib/jetons.js';

const erreurs = [];
const lire = (chemin) => readFileSync(chemin, 'utf8');
const lister = (dossier) =>
  readdirSync(dossier, { withFileTypes: true }).flatMap((entree) => {
    const chemin = join(dossier, entree.name);
    return entree.isDirectory() ? lister(chemin) : [chemin];
  });
const signaler = (fichier, message) => erreurs.push(`${relative('.', fichier)} : ${message}`);

const production = process.env.CONTEXT === 'production';
const brouillonsAffiches = process.env.AFFICHER_BROUILLONS === '1';

// Feuilles de style : fichiers .css et blocs <style> des composants
const sources = lister('src').filter((f) => /\.(css|astro)$/.test(f));
const stylesDe = (fichier) => {
  const source = lire(fichier);
  const styles = fichier.endsWith('.css')
    ? source
    : [...source.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n'); // <style> et <style is:global>
  return styles.replace(/\/\*[\s\S]*?\*\//g, '');
};

// AUTO-01 et AUTO-02 : valeurs brutes seulement dans jetons.css ; ni identifiant ni !important
for (const fichier of sources) {
  const css = stylesDe(fichier);
  if (!fichier.endsWith('jetons.css')) {
    const brutes = css.match(/#[0-9a-f]{3,8}\b|\b(rgb|hsl)a?\(|\b\d*\.?\d+px\b/gi);
    if (brutes) signaler(fichier, `valeur brute à remplacer par une variable (${brutes.join(', ')})`);
  }
  if (/^\s*#[a-z][\w-]*[^;]*\{/im.test(css)) signaler(fichier, 'identifiant utilisé comme sélecteur');
  if (css.includes('!important') && !css.includes('prefers-reduced-motion: reduce')) {
    signaler(fichier, '!important interdit');
  }
}

// AUTO-13 : points de rupture ; @media seulement 48 rem, 64 rem, min-height 32 rem et préférences
const conditionsPermises = [
  /\(min-width:\s*48rem\)/g,
  /\(min-width:\s*64rem\)/g,
  /\(min-height:\s*32rem\)/g,
  /\(prefers-reduced-motion:\s*(no-preference|reduce)\)/g,
  /\(prefers-color-scheme:\s*dark\)/g,
  /\(forced-colors:\s*active\)/g,
  /\bprint\b/g,
  /\bscreen\b/g,
];
for (const fichier of sources) {
  for (const [, condition] of stylesDe(fichier).matchAll(/@media([^{]+)\{/g)) {
    let reste = condition;
    for (const motif of conditionsPermises) reste = reste.replace(motif, '');
    if (reste.replace(/\band\b|,/g, '').trim()) signaler(fichier, `point de rupture non permis : @media${condition.trim()}`);
  }
}

// AUTO-03 : aucune adresse e-mail réelle dans le code
for (const fichier of [...lister('src'), ...lister('public')].filter((f) => /\.(astro|js|ts|md|css|txt)$/.test(f))) {
  if (!fichier.includes('OFL-') && /[\w.+-]+@(?!exemple\.)[\w-]+\.[a-z]{2,}/i.test(lire(fichier))) {
    signaler(fichier, 'adresse e-mail écrite en dur (utiliser COURRIEL_CONTACT)');
  }
}

// AUTO-11 : un badge n’existe que par sa preuve (aucun champ « badge » sans « preuve »)
const contenus = lister('src/content/projets').filter((f) => f.endsWith('.md'));
for (const fichier of contenus) {
  const entete = lire(fichier).split('---')[1] ?? '';
  if (/^badge\s*:/m.test(entete) && !/^preuve\s*:/m.test(entete)) signaler(fichier, 'badge sans preuve (4.2)');
}

// AUTO-10 : en production, l’adresse de contact est définie (S09)
if (production && !process.env.COURRIEL_CONTACT) erreurs.push('COURRIEL_CONTACT est vide en production (S09)');
if (production && brouillonsAffiches) erreurs.push('AFFICHER_BROUILLONS=1 est interdit en production (AUTO-12)');

// Pages construites
const pages = lister('dist').filter((f) => f.endsWith('.html'));
const titres = new Map();
const decoder = (texte) =>
  texte.replace(/&nbsp;/g, ' ').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const sansIndexation = new Set(['dist/merci.html', 'dist/404.html']);

// AUTO-12 : brouillons ; ni page ni lien vers un projet non publié (sauf brouillons affichés, hors production)
const brouillons = contenus
  .filter((f) => /^publie:\s*false/m.test(lire(f)))
  .map((f) => f.split('/').pop().replace(/\.md$/, ''));
if (!brouillonsAffiches) {
  for (const id of brouillons) {
    if (existsSync(`dist/projets/${id}.html`)) erreurs.push(`brouillon construit : dist/projets/${id}.html (AUTO-12)`);
  }
}

for (const page of pages) {
  const html = lire(page);
  const titre = html.match(/<title>(.*?)<\/title>/)?.[1];

  // AUTO-04 : titres
  if (!titre) signaler(page, 'titre manquant');
  else if (titres.has(titre)) signaler(page, `titre identique à ${titres.get(titre)}`);
  else titres.set(titre, relative('dist', page));
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) signaler(page, 'il faut exactement un h1');

  // AUTO-05 : attributs
  if (/<[^>]+\sstyle=/.test(html)) signaler(page, 'attribut style interdit');
  if (/<[^>]+\son[a-z]+=/.test(html)) signaler(page, 'attribut onclick ou équivalent interdit');
  for (const image of html.match(/<img\b[^>]*>/g) ?? []) {
    if (!/\salt(=|\s|>)/.test(image) || !/\swidth=/.test(image) || !/\sheight=/.test(image)) {
      signaler(page, `image sans alt, width ou height : ${image}`);
    }
  }

  // AUTO-06 et AUTO-07 : typographie et données interdites dans le texte visible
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

  // AUTO-08 : liens internes valides ; AUTO-12 : aucun lien vers un brouillon
  for (const [, lien] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    const cible = join('dist', lien === '/' ? 'index.html' : lien);
    if (!existsSync(cible)) signaler(page, `lien interne cassé : ${lien}`);
    const id = lien.match(/^\/projets\/([\w-]+)\.html$/)?.[1];
    if (id && brouillons.includes(id) && !brouillonsAffiches) signaler(page, `lien vers un projet non publié : ${lien}`);
  }
  if (!brouillonsAffiches && html.includes('class="brouillon"')) signaler(page, 'bandeau « Brouillon » publié');

  // AUTO-17 : balises de partage et de référencement (hors pages jamais indexées)
  if (!sansIndexation.has(page)) {
    for (const [motif, nom] of [
      [/<link rel="canonical" href="https?:\/\/[^"]+"/, 'canonical'],
      [/<meta property="og:url" content="https?:\/\/[^"]+"/, 'og:url'],
      [/<meta property="og:image" content="https?:\/\/[^"]+"/, 'og:image'],
      [/<meta name="description" content="[^"]{50,}"/, 'description'],
    ]) {
      if (!motif.test(html)) signaler(page, `balise manquante : ${nom}`);
    }
  } else if (!html.includes('<meta name="robots" content="noindex">')) {
    signaler(page, 'cette page doit porter noindex');
  }
  // S11 : hors production, aucune page n’est indexable
  if (!production && !html.includes('<meta name="robots" content="noindex">')) signaler(page, 'noindex manquant hors production');

  // AUTO-16 : budgets (poids transféré approché : texte compressé, polices et images telles quelles)
  const ressources = [...html.matchAll(/(?:href|src)="(\/[^"#?]+\.(?:css|js|woff2|webp|jpg|png|svg))"/g)].map((m) => m[1]);
  let css = 0;
  let js = 0;
  let total = gzipSync(html).length;
  for (const ressource of new Set(ressources)) {
    const chemin = join('dist', ressource);
    if (!existsSync(chemin)) continue;
    const contenu = readFileSync(chemin);
    if (ressource.endsWith('.css')) {
      css += contenu.length;
      total += gzipSync(contenu).length;
    } else if (ressource.endsWith('.js')) {
      js += gzipSync(contenu).length;
      total += gzipSync(contenu).length;
    } else if (!/favicon|apple-touch/.test(ressource)) {
      total += statSync(chemin).size; // polices et images
    }
  }
  const ko = (octets) => Math.round(octets / 102.4) / 10;
  const plafond = page.startsWith('dist/projets/') ? 800 * 1024 : page === 'dist/index.html' ? 300 * 1024 : 800 * 1024;
  if (total > plafond) signaler(page, `poids ${ko(total)} Ko au-delà du budget (${plafond / 1024} Ko)`);
  if (js > 60 * 1024) signaler(page, `JavaScript compressé ${ko(js)} Ko au-delà de 60 Ko (PF05)`);
  if (css > 30 * 1024) signaler(page, `CSS ${ko(css)} Ko au-delà de 30 Ko (PF08)`);
}

// AUTO-20 : une animation liée au défilement (scroll(), view()) reste en propriétés détaillées dans le CSS construit ;
// fusionnée dans le raccourci « animation » par la minification, elle est refusée par les navigateurs (M05, M11).
for (const feuille of lister('dist').filter((f) => f.endsWith('.css'))) {
  const fusion = lire(feuille).match(/animation:[^;}]*\b(?:scroll|view)\(/);
  if (fusion) signaler(feuille, `animation liée au défilement écrite en raccourci (« ${fusion[0]} ») : utiliser animation-name, animation-timeline…`);
}

// AUTO-15 : HTML valide (html-validate, règles recommandées ; réglages dans .htmlvalidate.json)
const validateur = new HtmlValidate(JSON.parse(lire('.htmlvalidate.json')));
for (const page of pages) {
  const rapport = await validateur.validateFile(page);
  for (const resultat of rapport.results) {
    for (const message of resultat.messages) {
      signaler(page, `HTML (${message.ruleId}) ligne ${message.line} : ${message.message}`);
    }
  }
}

// AUTO-18 : fichiers techniques produits et cohérents
const securite = 'dist/.well-known/security.txt';
if (!existsSync(securite)) erreurs.push('security.txt manquant (S05)');
else {
  const contenu = lire(securite);
  const expire = Date.parse(contenu.match(/^Expires: (.+)$/m)?.[1] ?? '');
  if (!/^Contact: (mailto:|https:\/\/|http:\/\/localhost)/m.test(contenu)) erreurs.push('security.txt : Contact absent');
  if (!(expire > Date.now() && expire < Date.now() + 366 * 864e5)) erreurs.push('security.txt : Expires absent ou hors délai');
}
if (!existsSync('dist/sitemap.xml')) erreurs.push('sitemap.xml manquant');
else {
  for (const [, adresse] of lire('dist/sitemap.xml').matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)) {
    const cible = join('dist', adresse === '/' ? 'index.html' : adresse);
    if (!existsSync(cible)) erreurs.push(`sitemap.xml : page absente ${adresse}`);
    if (sansIndexation.has(cible)) erreurs.push(`sitemap.xml : page non indexable ${adresse}`);
  }
}
// Adresses canoniques : celle de chaque page indexable figure au plan du site (accueil : « / », cahier 6.1)
const plan = new Set(
  existsSync('dist/sitemap.xml')
    ? [...lire('dist/sitemap.xml').matchAll(/<loc>https?:\/\/[^/<]+(\/[^<]*)<\/loc>/g)].map(([, adresse]) => adresse)
    : [],
);
for (const page of pages.filter((p) => !sansIndexation.has(p))) {
  const adresse = lire(page).match(/<link rel="canonical" href="https?:\/\/[^/"]+(\/[^"]*)"/)?.[1];
  if (!adresse) erreurs.push(`${page} : adresse canonique absente`);
  else if (!plan.has(adresse)) erreurs.push(`${page} : adresse canonique ${adresse} absente du plan du site`);
}
// Même version de Node.js en local (.nvmrc) et sur Netlify (NODE_VERSION de netlify.toml)
const nodeLocal = existsSync('.nvmrc') ? lire('.nvmrc').trim() : '';
const nodeNetlify = lire('netlify.toml').match(/NODE_VERSION\s*=\s*"([^"]+)"/)?.[1] ?? '';
if (!nodeLocal || nodeLocal !== nodeNetlify)
  erreurs.push(`version de Node.js : .nvmrc (${nodeLocal || 'absent'}) et netlify.toml (${nodeNetlify || 'absent'}) diffèrent`);
if (!existsSync('dist/robots.txt')) erreurs.push('robots.txt manquant');
else {
  const robots = lire('dist/robots.txt');
  if (production && !/Sitemap: https:\/\//.test(robots)) erreurs.push('robots.txt : plan du site absent en production');
  if (!production && !/Disallow: \//.test(robots)) erreurs.push('robots.txt : indexation non bloquée hors production');
}

// AUTO-09 et AUTO-14 : contrastes, thèmes clair et sombre (lecture commune : src/lib/jetons.js)
const jetons = lire('src/styles/jetons.css');
const { clair, sombre, blocs } = lireThemes(jetons);
const themes = { clair, sombre };

// AUTO-21 : thème sombre du système et thème sombre choisi avec le bouton (D51), mêmes déclarations
if (!blocs.sombreSysteme || !blocs.sombreChoisi) {
  erreurs.push('jetons.css : bloc du thème sombre absent (système ou bouton de thème)');
} else if (JSON.stringify(declarations(blocs.sombreSysteme)) !== JSON.stringify(declarations(blocs.sombreChoisi))) {
  erreurs.push('jetons.css : les deux blocs du thème sombre diffèrent (AUTO-21) ; écrire chaque valeur dans les deux');
}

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
  // AUTO-09 : texte, 4,5:1
  ...['texte', 'secondaire', 'principale'].flatMap((c) => ['fond', 'surface', 'accent-doux'].map((f) => [c, f, 4.5])),
  ['sur-principale', 'principale', 4.5],
  ['sur-principale', 'principale-survol', 4.5],
  ['erreur', 'fond', 4.5],
  ['erreur', 'surface', 4.5],
  // AUTO-14 : éléments non textuels, 3:1
  ['bordure-champ', 'fond', 3],
  ['bordure-champ', 'surface', 3],
  ['anneau-focus', 'fond', 3],
  ['anneau-focus', 'surface', 3],
  ['anneau-focus', 'accent-doux', 3],
  ['anneau-focus-inverse', 'principale', 3],
];
for (const [theme, couleurs] of Object.entries(themes)) {
  for (const [avant, arriere, minimum] of paires) {
    if (!couleurs[avant] || !couleurs[arriere]) {
      erreurs.push(`contraste ${theme} : couleur inconnue (${avant} ou ${arriere})`);
      continue;
    }
    const rapport = contraste(couleurs[avant], couleurs[arriere]);
    if (rapport < minimum) {
      erreurs.push(`contraste ${theme} : ${avant} sur ${arriere} = ${rapport.toFixed(2)} (${String(minimum).replace('.', ',')} au moins)`);
    }
  }
}

if (erreurs.length) {
  console.error(`${erreurs.length} problème(s) :\n- ${erreurs.join('\n- ')}`);
  process.exit(1);
}
console.log(`Règles respectées : ${pages.length} pages contrôlées (AUTO-01 à AUTO-18, AUTO-20, AUTO-21).`);
