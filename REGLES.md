# Règles de développement du portfolio

Elles complètent la section 10 du cahier des charges (version 3) et la précisent pour le code.
`npm run verifier` construit le site puis contrôle automatiquement les règles marquées **(auto)**
(contrôles AUTO-01 à AUTO-18 du cahier, section 18.2, et AUTO-20 et AUTO-21, ajoutés depuis). `npm test` lance les tests de navigation et
d’accessibilité (Playwright et axe-core) sur le site construit.

## 1. Organisation

```
src/
├── data/                 textes et réglages communs
│   ├── site.js           nom, menu, profils, CV, contexte Netlify, interrupteurs des mentions légales
│   ├── accueil.js        textes de l’accueil       a-propos.js   textes de la page À propos
│   ├── stage.js          textes de la page Stage    badges.js     badges et légendes (4.2)
│   ├── icones.js         icônes du système de design (tracés Figma, currentColor)
│   └── schema-ospf.js    géométrie du schéma OSPF (une source pour les deux versions et le fichier autonome)
├── lib/
│   ├── typo.js           fr() : espaces insécables, traits d’union collés ; frMeta() ; enLettres() ; dateLongue()
│   ├── projets.js        projets visibles (publiés, ou brouillons si AFFICHER_BROUILLONS=1 hors production)
│   ├── theme.js          bouton de thème : clé de stockage, valeurs, script de tête (D51)
│   └── jetons.js         lecture des couleurs de jetons.css (vérificateur, schéma OSPF en grand)
├── layouts/Base.astro    squelette de toutes les pages (balises de 13.2, script de tête du thème, en-tête, pied, scripts)
├── components/           un fichier par bloc réutilisé (cahier, 8.6)
├── content/projets/      un fichier par projet : tout le contenu est dans l’en-tête YAML (voir 6)
├── pages/                un fichier par adresse ; robots.txt, sitemap.xml et .well-known/security.txt sont produits ici
├── scripts/              animations.js (GSAP et ScrollTrigger) et theme.js (bouton de thème), chargés par Base.astro ;
│                         contact.js (copie de l’adresse, contrôle de la pièce jointe), chargé par la page Contact
└── styles/
    ├── global.css        point d’entrée des styles communs (l’ordre compte)
    ├── jetons.css        toutes les valeurs : couleurs, tailles, espaces, durées
    ├── polices.css       polices
    ├── base.css          balises sans classe
    ├── mise-en-page.css  conteneur, sections, grilles
    ├── communs.css       classes partagées par plusieurs pages
    ├── mouvement.css     animations présentes sur toutes les pages, règles d’apparition (.apparait, .est-visible)
    ├── impression.css    feuille d’impression (11.4)
    └── pages/            une feuille par page (projet.css : pages projet ; projets.css : page Projets)
outils/verifier.mjs       contrôles automatiques
tests/                    tests Playwright et axe-core
```

## 2. Où écrire un style

| Le style concerne… | Il va dans… |
|---|---|
| une valeur (couleur, taille, espace, durée) | `styles/jetons.css` |
| une balise partout (`h1`, `a`, `body`) | `styles/base.css` |
| la largeur et le rythme des sections | `styles/mise-en-page.css` |
| une classe utilisée par plusieurs pages | `styles/communs.css` |
| un seul composant | le bloc `<style>` de ce composant (`is:global` pour l’en-tête, le pied, la marque, le logo et le bouton de thème : présents partout, noms uniques, CSS plus léger) |
| l’impression d’un composant | le bloc `<style>` de ce composant, dans `@media print` (`impression.css` est lue avant les composants) |
| une seule page | `styles/pages/<page>.css`, importé par la page |
| un dessin SVG inséré brut (`set:html`) | la feuille de la page, avec des classes préfixées (`s-…`) |

Si une règle de page sert à une deuxième page, elle monte dans `communs.css` ou devient un composant.
Une règle qui ne sert qu’à une page n’a rien à faire dans `communs.css` : elle alourdit toutes les autres.

## 3. CSS

- **(auto)** Aucune couleur ni valeur en `px` hors de `jetons.css` : utiliser `var(--…)`.
- **(auto)** Pas d’identifiant comme sélecteur, pas de `!important` (sauf réduction des animations).
- **(auto)** Points de rupture : seulement `(min-width: 48rem)`, `(min-width: 64rem)` et
  `(min-height: 32rem)`, plus les préférences (`prefers-color-scheme`, `prefers-reduced-motion`,
  `forced-colors`) et les médias `print` et `screen`. Une variable CSS ne fonctionne pas dans `@media` :
  la valeur s’écrit telle quelle.
- Entre deux points de rupture, un bloc s’adapte à **sa** largeur : requêtes de conteneur (`@container`),
  grilles intrinsèques (`repeat(auto-fit, minmax(min(100%, 16rem), 1fr))`), unités `cqi` pour les titres.
- Noms de classes en français, sans accent : `.carte`, `.carte__titre`, `.carte--douce`.
- Téléphone d’abord ; `flex` et `grid` ; aucune largeur fixe qui puisse dépasser 320 px.
- **(test)** Cartes et encadrés d’une même rangée : même hauteur, celle du plus grand ; le contenu reste
  en haut. Pas de `align-items: start` dans une grille de cartes. Sur téléphone, les blocs s’empilent.
- Une nouvelle couleur s’ajoute aux **deux** thèmes. **(auto)** Contraste du texte : 4,5:1 au moins ;
  bordure des champs, anneaux de focus et couleur d’erreur : 3:1 au moins sur leurs fonds.
- **(auto)** Le thème sombre tient dans deux blocs identiques de `jetons.css` : réglage du système
  (`:root:not([data-theme="clair"])`) et choix du bouton de thème (`:root[data-theme="sombre"]`) ; une
  valeur sombre s’écrit dans les deux (AUTO-21). Ces blocs ne valent qu’à l’écran : l’impression est claire.
- Toute animation reste sous `prefers-reduced-motion: no-preference` ; seuls `transform`, `opacity`
  et le tracé des SVG bougent ; aucune boucle.
- **(auto)** Une animation liée au défilement (`animation-timeline: scroll()` ou `view()`) s’écrit en
  propriétés détaillées (`animation-name`, `animation-timing-function`, `animation-fill-mode`,
  `animation-timeline`), jamais avec le raccourci `animation` : la minification fusionnerait les deux en
  une déclaration que les navigateurs refusent, et l’animation disparaîtrait du site construit (AUTO-20).
- **(auto)** Budgets : 30 Ko de CSS par page, non compressé (1 Ko = 1 024 octets dans les contrôles) ;
  60 Ko de JavaScript compressé ; 300 Ko pour l’accueil et 800 Ko pour une page projet, tout compris.

## 4. HTML et composants

- **(auto)** Un seul `h1` par page, un titre d’onglet unique ; HTML valide (`html-validate`).
- **(auto)** Aucun attribut `style` ou `onclick` ; toute image a `alt`, `width`, `height`.
- **(auto)** Aucun lien interne cassé ; `canonical`, `og:url`, `og:image` et description sur chaque page
  indexable ; `noindex` sur Merci et 404, et sur toutes les pages hors production.
- Un lien navigue (`a`), un bouton agit (`button`). Zone tactile : `--hauteur-cible` (44 px) pour le menu,
  les boutons et les champs ; 24 px au moins partout ailleurs.
- Un lien qui ouvre un nouvel onglet le dit (« (nouvel onglet) », texte masqué à l’écran) et porte
  `rel="noopener noreferrer"`.
- **(test)** En-tête du téléphone : menu sur une ligne, CV compris, et 120 px au plus, de 320 à 767 px
  (écart `--ecart-menu-telephone` : 12 px, réduit jusqu’à 8 px sous 360 px).
- Formulaire de contact (7.11, D52) : envoi Netlify en `multipart/form-data` ; pièce jointe facultative, un
  fichier PDF, `.docx` ou `.odt` de 3 Mo au plus (Netlify : 8 Mo par requête, 30 secondes par envoi), vérifié par
  `contact.js` (champ `aria-invalid`, aide en couleur d’erreur). **(test)** Réglages, formats, taille.
- Composants en `PascalCase` (`TitrePage.astro`), propriétés typées, une seule responsabilité.
- Une information répétée vient de `data/` ou de `content/`, jamais d’une copie.
- Tableaux : `table`, `caption`, `th` avec `scope`, dans une `section.tableau` qui défile au clavier.
  **(test)** Aucun mot coupé dans un tableau : colonnes de 8 rem au moins ; trop large pour l’écran, le
  tableau défile de côté dans sa zone (ombre sur le bord qui continue), sa légende reste lisible.
- Une `figcaption` est le premier ou le dernier élément de sa `figure`.

## 5. JavaScript

- Le site est complet sans JavaScript ; il sert aux animations, au bouton de thème et, sur la page Contact, à la
  copie de l’adresse et au contrôle de la pièce jointe. Sans lui, le thème suit le système, le bouton de thème et
  « Copier l’adresse » ne sont pas affichés.
- Deux modules, chargés par `Base.astro` : `src/scripts/theme.js`, puis `src/scripts/animations.js`. Un module
  propre à une page est importé par cette page seulement (`src/scripts/contact.js`) ; Astro l’écrit dans la page
  et ajoute son empreinte à la politique de sécurité.
- Un seul script écrit dans la page : le script de tête du thème (`src/lib/theme.js`), classique et placé avant
  les feuilles de style, pour que le thème choisi s’applique avant le premier affichage. Astro ne calcule pas
  l’empreinte d’un script « is:inline » : `Base.astro` l’ajoute à la politique de sécurité.
- Un bloc n’est masqué pour une animation que s’il est sous le premier écran, par la classe `.apparait`
  (jamais par un style écrit dans le HTML) ; il s’affiche au plus tard 3 s après son entrée dans l’écran,
  et toujours à l’impression.
- Pas de bibliothèque chargée depuis un CDN ; GSAP en version exacte dans `package.json`.

### Bouton de thème (décision D51)

- Sans choix, le site suit le réglage du système. Un clic affiche l’autre thème et garde ce choix dans le
  navigateur (`localStorage`, clé `theme`, valeur `clair` ou `sombre`), posé sur `<html data-theme>` ; un choix
  égal au thème du système est effacé. Les autres onglets suivent.
- Un bouton par disposition dans `Entete.astro` (téléphone : en haut à droite ; ordinateur : après le menu), un
  seul affiché, pour que l’ordre du code reste celui de l’écran. `<button aria-pressed>` nommé « Thème sombre ».
- Masqué sans JavaScript, à l’impression et en couleurs forcées. Changement en fondu (View Transitions) et
  icône qui tourne (M16), rien avec « réduire les animations ».
- **(test)** `tests/theme.spec.js`. Le composant Figma « Bouton de thème » fait référence pour le dessin.

## 6. Contenu des projets

- Un projet = un fichier `src/content/projets/<adresse>.md`. **Écart avec le cahier (16.4) :** tous les blocs
  (problème, rôle, démarche, résultats, limites…) sont dans l’en-tête YAML, pas dans le corps Markdown :
  le schéma (`src/content.config.ts`) les contrôle tous, et la page n’a qu’un seul modèle.
- `publie: false` = brouillon : construit seulement si `AFFICHER_BROUILLONS=1`, hors production.
  **(auto)** Aucun brouillon ni lien vers un brouillon dans un site construit sans cette variable ;
  la construction de production échoue si elle est définie.
- **(auto)** Un badge n’existe que par sa preuve : le schéma n’a pas de champ « badge », seulement
  `preuve` (type, date, source ou lien), et le badge en découle.
- Une ligne sans valeur est retirée ; un lien vers un dépôt non public n’est pas affiché (`public: false`).

## 7. Textes

- **(auto)** Apostrophe typographique (’) ; espace insécable avant `: ; ! ? %`, après `«` et avant `»`,
  et entre les milliers. Dans le code : `fr(texte)` pour une chaîne, `&nbsp;` dans un gabarit.
- **(auto)** Aucune information entre crochets, aucune mention d’examen, aucun numéro de téléphone.
- **(test)** Aucun mot coupé en fin de ligne, à aucune largeur : pas de `hyphens: auto` ; `fr()` colle le trait
  d’union au mot qui le suit (gluon invisible U+2060) ; `frMeta()` pour les balises de tête. Seule exception :
  une adresse e-mail (`.lien-long`), qui peut être plus longue qu’une ligne.
- Une information inconnue, non confirmée ou non prouvée n’est pas affichée : la ligne est retirée.
- Une phrase vraie sous condition est commandée par un interrupteur (`confidentialite` dans `site.js`) :
  double authentification, crédit GSAP.

## 8. Vie privée et secrets

- **(auto)** Aucune adresse e-mail réelle dans `src/` ou `public/` : elle vient de la variable
  `COURRIEL_CONTACT` (fichier `.env` en local, variable d’environnement sur Netlify).
  **(auto)** En production, la construction échoue si elle est vide.
- Seule donnée gardée dans le navigateur du visiteur : le choix du thème (clé `theme`), d’une visite à l’autre,
  dit dans les mentions légales. Aucun cookie. Pour la CNIL, ce stockage est un « traceur », exempté de
  consentement (personnalisation de l’interface demandée par le visiteur) : la page ne dit donc pas « aucun
  traceur ».
- Une pièce jointe envoyée par le formulaire est gardée avec le message (Netlify, puis messagerie), un an au plus,
  comme le message : les mentions légales le disent.
- Le fichier `.env` n’est jamais envoyé sur GitHub. Pour une construction d’essai :
  `COURRIEL_CONTACT=contact@exemple.test npm run verifier`.
- Les fichiers produits par l’assistant peuvent contenir un manifeste de provenance (C2PA) signé par
  Anthropic : il ne contient aucune donnée personnelle ; il est conservé.

## 9. Git

- `main` = en ligne ; `dev` = travail.
- Un commit = un changement : `type(portee): description`
  (`feat`, `fix`, `content`, `style`, `docs`, `chore`, `test`).
- Commits faits avec l’adresse noreply de GitHub.

## 10. Une étape est terminée quand…

- [ ] `npm run verifier` réussit (avec et sans `AFFICHER_BROUILLONS=1`)
- [ ] `npm test` réussit (affichage aux 10 largeurs, clair et sombre ; axe-core ; comportement ; bouton de thème)
- [ ] la navigation au clavier fonctionne, le focus est visible
- [ ] les textes correspondent au cahier des charges, et aucune information en attente n’est affichée
