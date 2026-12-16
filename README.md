# Portfolio de Freddy MAHERY NOMENA

**L’informatique et l’IA au service des télécommunications.**

Site personnel statique (Astro) d’un étudiant en Master 2 MISA (Mathématiques, informatique et statistique
appliquées, Université d’Antananarivo), diplômé en télécommunications (CNTEMAD), qui cherche un stage de fin
d’études à Madagascar : IA appliquée à la supervision et à l’exploitation des réseaux.

- **Maquette Figma** (pages, système de design, composants) :
  [figma.com/design/QXVIWQpka4O7y7NyQfJjuq](https://www.figma.com/design/QXVIWQpka4O7y7NyQfJjuq)
- **Dépôts des projets présentés** :

| Projet | Ce qu’il montre | Dépôt |
|---|---|---|
| Réseau national de 25 routeurs en OSPF multi-zones | Huawei eNSP, 6 zones, 5 routeurs de bordure de zone, connectivité vérifiée, coupure du cœur contournée sans intervention | [huawei-ensp-ospf-labs](https://github.com/FreddyMahery/huawei-ensp-ospf-labs) |
| Webmail sur une messagerie Postfix et Dovecot | PHP, TLS vérifié, CSP stricte, recette automatisée de 51 contrôles | [web-mail-freddy](https://github.com/FreddyMahery/web-mail-freddy) |
| Prévoir le départ des clients d’un opérateur télécom | Modèles comparés en validation croisée stricte ; 77 départs sur 95 repérés au test, ROC AUC 0,925 | [churn-telecom](https://github.com/FreddyMahery/churn-telecom) |
| Purificateur d’air à cyanobactéries | 2e prix au Science Hack Day Antananarivo 2023 : Arduino, Node.js | [purificateur-air-cyanobacteries](https://github.com/FreddyMahery/purificateur-air-cyanobacteries) |

## Ce que contient le site

| Page | Contenu |
|---|---|
| Accueil | Présentation, domaines, projets par couche (réseau, systèmes, IA) et distinction |
| Projets | Une page par projet : problème, rôle, architecture, démarche, résultats datés, captures, limites |
| Stage | Le stage recherché, le thème proposé et son déroulé |
| À propos | Parcours, compétences reliées à leurs preuves, méthode de travail |
| Contact | Formulaire (Netlify Forms, pièce jointe facultative), adresse e-mail, profils |

Points techniques : aucun JavaScript nécessaire pour lire le site ; thème clair ou sombre ; responsive de
320 px au grand écran ; accessibilité vérifiée par axe-core ; un badge de preuve n’existe que si sa preuve
(date, captures, lien) est enregistrée dans le contenu ; budgets de poids par page contrôlés à chaque construction.

## Technologies

| Domaine | Outils |
|---|---|
| Site | Astro 7 (site statique), HTML, CSS (variables, requêtes de conteneur), GSAP pour les animations |
| Contenu | Une collection Astro par projet, schéma contrôlé avec Zod (`src/content.config.ts`) |
| Qualité | Contrôles maison (`outils/verifier.mjs`), html-validate, Playwright et axe-core (129 tests) |
| CV | Généré en PDF depuis les mêmes données que le site (`outils/cv.mjs`, Playwright et pdf-lib) |
| Hébergement prévu | Netlify (en-têtes de sécurité dans `public/_headers`, formulaire Netlify) |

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
| `npm run cv` | CV public en PDF dans `brouillons/` ; `-- --complet` : CV à envoyer, avec en plus `TELEPHONE_CV_PRIVE` (jamais publié) ; `-- --publier` : CV public dans `public/cv/`, avec les numéros de `TELEPHONE_CV` |

La première fois, `npm test` demande un navigateur : `npx playwright install chromium`.
Si Playwright refuse de démarrer (« Executable doesn't exist ») : la version 1.65.2 attend la version 159 de Chromium ; un poste ou un
environnement qui n’a qu’une version plus ancienne, sans accès pour télécharger l’autre, peut la désigner avec `CHROMIUM_CHEMIN`
(chemin de `chrome` ou de `chrome-headless-shell`). Les tests passent avec la version 158. Les deux tests du formulaire
sont sautés tant que `COURRIEL_CONTACT` est vide : mettre une adresse de test dans `.env`.
Les tests servent `dist/` avec `outils/serveur.mjs` (pages `.html`, page 404, fichiers compressés comme sur Netlify).
Le rapport détaillé s’ouvre avec `npx playwright show-report rapport-tests`.

## Faire apparaître

- le bouton « CV (PDF) » : déposer `public/cv/CV_Freddy_MAHERY_NOMENA.pdf` ;
- LinkedIn : `publie: true` dans `src/data/site.js` (GitHub : déjà publié) ;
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
- [x] Étape 3 : liste des projets et pages projet (4 projets publiés le 11 décembre 2026, d’après leurs dépôts GitHub)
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
