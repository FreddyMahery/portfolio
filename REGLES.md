# Règles de développement du portfolio

Elles complètent la section 10 du cahier des charges et la précisent pour le code.
`npm run verifier` contrôle automatiquement les règles marquées **(auto)**.

## 1. Organisation

```
src/
├── data/site.js          informations communes : nom, menu, profils, CV
├── layouts/Base.astro    squelette de toutes les pages
├── components/           un fichier par bloc réutilisé
├── content/projets/      un fichier par projet
├── pages/                un fichier par adresse du site
└── styles/
    ├── global.css        point d’entrée des styles communs
    ├── jetons.css        toutes les variables
    ├── polices.css       polices
    ├── base.css          balises sans classe
    ├── mise-en-page.css  grandes zones
    ├── communs.css       classes partagées
    ├── mouvement.css     animations CSS
    └── pages/            une feuille par page
```

## 2. Où écrire un style

| Le style concerne… | Il va dans… |
|---|---|
| une valeur (couleur, taille, espace, durée) | `styles/jetons.css` |
| une balise partout (`h1`, `a`, `body`) | `styles/base.css` |
| la largeur et le rythme des sections | `styles/mise-en-page.css` |
| une classe utilisée par plusieurs pages | `styles/communs.css` |
| un seul composant | le bloc `<style>` de ce composant |
| une seule page | `styles/pages/<page>.css`, importé par la page |

Si une règle de page sert à une deuxième page, elle monte dans `communs.css` ou devient un composant.

## 3. CSS

- **(auto)** Aucune couleur ni valeur en `px` hors de `jetons.css` : utiliser `var(--…)`.
- **(auto)** Pas d’identifiant comme sélecteur, pas de `!important` (sauf réduction des animations).
- Noms de classes en français, sans accent : `.carte`, `.carte__titre`, `.carte--active`.
- Téléphone d’abord ; un seul point de rupture, `@media (min-width: 48rem)`. Une variable CSS ne
  fonctionne pas dans `@media` : la valeur s’écrit telle quelle.
- `flex` et `grid` ; pas de largeur fixe qui puisse dépasser 320 px.
- Une nouvelle couleur s’ajoute aux **deux** thèmes. **(auto)** Contraste du texte : 4,5:1 au moins.
- Toute animation reste sous `prefers-reduced-motion: no-preference`.

## 4. HTML et composants

- **(auto)** Un seul `h1` par page, un titre d’onglet unique.
- **(auto)** Aucun attribut `style` ou `onclick` ; toute image a `alt`, `width`, `height`.
- **(auto)** Aucun lien interne cassé.
- Un lien navigue (`a`), un bouton agit (`button`). Zone tactile : `--hauteur-cible`.
- Composants en `PascalCase` (`TitrePage.astro`), propriétés typées, une seule responsabilité.
- Une information répétée vient de `data/site.js` ou de `content/`, jamais d’une copie.

## 5. JavaScript

- Le site est complet sans JavaScript ; il ne sert qu’aux animations.
- Un seul point d’entrée, `src/scripts/animations.js`, créé à l’étape des animations.
- Pas de bibliothèque chargée depuis un CDN ; 60 Ko compressés au plus par page.

## 6. Textes

- **(auto)** Apostrophe typographique (’) et espace insécable (`&nbsp;`) avant `: ; ! ?`.
- **(auto)** Aucune information entre crochets, aucune mention d’examen, aucun numéro de téléphone.
- Une information inconnue ou non prouvée n’est pas affichée : la ligne est retirée.
- Un badge de preuve n’apparaît que lorsque la preuve existe (cahier, 6.2).

## 7. Vie privée et secrets

- **(auto)** Aucune adresse e-mail réelle dans `src/` ou `public/` : elle vient de la variable
  `COURRIEL_CONTACT` (fichier `.env` en local, variable d’environnement sur Netlify).
- Le fichier `.env` n’est jamais envoyé sur GitHub.

## 8. Git

- `main` = en ligne ; `dev` = travail.
- Un commit = un changement : `type(portee): description`
  (`feat`, `fix`, `content`, `style`, `docs`, `chore`).

## 9. Une étape est terminée quand…

- [ ] `npm run verifier` réussit
- [ ] la page tient à 320, 390 et 1440 px, en clair et en sombre
- [ ] la navigation au clavier fonctionne, le focus est visible
- [ ] les textes correspondent à la section 8 du cahier
