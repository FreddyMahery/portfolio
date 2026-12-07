# Portfolio de Freddy MAHERY NOMENA

Site statique (Astro) : télécommunications, réseaux, systèmes et IA.

## Voir le site en local

Il faut **Node.js 24**, la version de Netlify, indiquée dans `.nvmrc` (au minimum 22.23.4 pour Astro ;
vérifier avec `node -v`). Avec nvm, dans ce dossier : `nvm install`, puis `nvm use`. Avec une autre
version, `npm install` s’arrête (`.npmrc` : `engine-strict`).

1. `npm ci` (installe exactement les versions de `package-lock.json`)
2. Créer le fichier `.env` à partir du modèle : `cp exemple.env .env`, puis ouvrir `.env`
   (`nano .env` ou l’éditeur de votre choix) et remplacer `contact@exemple.test` par votre adresse e-mail
3. `npm run dev`, puis ouvrir l’adresse affichée

Le fichier `.env` reste sur votre ordinateur : il n’est jamais envoyé sur GitHub (`.gitignore`).
Sur Netlify, la même variable `COURRIEL_CONTACT` se règle dans les paramètres du site.

`AFFICHER_BROUILLONS=1` (déjà dans le modèle) montre aussi les projets non publiés, avec un bandeau
« Brouillon ». Ne jamais définir cette variable sur Netlify : la construction de production échouerait,
et c’est voulu.

## Commandes

| Commande | Effet |
|---|---|
| `npm run dev` | voir le site pendant l’écriture |
| `npm run build` | construire le site dans `dist/` |
| `npm run preview` | voir la version construite |
| `npm run verifier` | construire puis contrôler les règles (AUTO-01 à AUTO-18, AUTO-20, AUTO-21) |
| `npm test` | tests d’affichage, d’accessibilité, de comportement (formulaire, pièce jointe, copie de l’adresse), des mots entiers et du bouton de thème sur `dist/` (après `npm run verifier`) |
| `npm run cv` | CV public en PDF dans `brouillons/` ; `-- --complet` : version avec téléphone (`TELEPHONE_CV`), jamais publiée ; `-- --publier` : CV public dans `public/cv/` |

La première fois, `npm test` demande un navigateur : `npx playwright install chromium`.
Si Playwright refuse de démarrer (« Executable doesn't exist ») : la version 1.65.2 attend la version 159 de Chromium ; un poste ou un
environnement qui n’a qu’une version plus ancienne, sans accès pour télécharger l’autre, peut la désigner avec `CHROMIUM_CHEMIN`
(chemin de `chrome` ou de `chrome-headless-shell`). Les 137 tests passent avec la version 158. Les deux tests du formulaire
sont sautés tant que `COURRIEL_CONTACT` est vide : mettre une adresse de test dans `.env`.
Les tests servent `dist/` avec `outils/serveur.mjs` (pages `.html`, page 404, fichiers compressés comme sur Netlify).
Le rapport détaillé s’ouvre avec `npx playwright show-report rapport-tests`.

## Faire apparaître

- le bouton « CV (PDF) » : déposer `public/cv/CV_Freddy_MAHERY_NOMENA.pdf` ;
- LinkedIn et GitHub : `publie: true` dans `src/data/site.js` ;
- l’adresse e-mail : variable `COURRIEL_CONTACT` ;
- un projet : `publie: true` dans son fichier `src/content/projets/…`, une fois les conditions
  de publication du cahier remplies (5.2) ; un badge : son champ `preuve` ;
- la phrase sur la double authentification (mentions légales) : `doubleAuthentification: true`
  dans `src/data/site.js`, seulement quand c’est vrai.

## Structure et règles de codage

Voir [REGLES.md](REGLES.md).

## État

- [x] Étape 1 : structure, variables CSS, en-tête, pied de page, en-têtes des pages
- [x] Étape 2 : Accueil et À propos
- [x] Étape 3 : liste des projets et pages projet (en brouillon jusqu’à leur validation)
- [x] Étape 4 : Stage, Contact, Merci, Mentions légales, 404, Ce portfolio (brouillon)
- [x] Étape 5 : animations
- [x] Bouton de thème clair ou sombre (décision D51, 6 décembre 2026)
- [x] Contact : « Écrire avec Gmail », « Copier l’adresse », pièce jointe facultative (D52, 7 décembre 2026)
- [ ] Étape 6 : tests en ligne (aperçu Netlify) et mise en ligne

## Licence et crédits

Code : licence MIT (`LICENSE`). Textes, photos, schémas et logo : tous droits réservés.
Polices Inter et JetBrains Mono : SIL Open Font License 1.1 (`public/fonts/`).
Animations : GSAP, licence standard gratuite.
Site conçu et réalisé par Freddy MAHERY NOMENA avec l’aide d’un assistant d’IA (Claude, d’Anthropic).
