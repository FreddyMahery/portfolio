# Portfolio de Freddy MAHERY NOMENA

Site statique : télécommunications, réseaux, systèmes et IA.

## Voir le site en local

Il faut Node.js 22.23.4 ou plus récent (`node -v`).

1. `npm install`
2. Créer à la racine un fichier nommé `.env` avec une ligne : `COURRIEL_CONTACT=` suivie de votre adresse e-mail
3. `npm run dev`, puis ouvrir l’adresse affichée

## Commandes

| Commande | Effet |
|---|---|
| `npm run dev` | voir le site pendant l’écriture |
| `npm run build` | construire le site dans `dist/` |
| `npm run preview` | voir la version construite |
| `npm run verifier` | construire puis contrôler les règles |

## Faire apparaître

- le bouton « CV (PDF) » : déposer `public/cv/CV_Freddy_MAHERY_NOMENA.pdf` ;
- LinkedIn et GitHub dans le pied de page : `publie: true` dans `src/data/site.js` ;
- l’adresse e-mail : variable `COURRIEL_CONTACT`.

## Structure et règles de codage

Voir [REGLES.md](REGLES.md).

## État

- [x] Étape 1 : structure, variables CSS, en-tête, pied de page, en-têtes des pages
- [ ] Étape 2 : Accueil et À propos
- [ ] Étape 3 : liste des projets et quatre pages projet
- [ ] Étape 4 : Stage, Contact, Merci, Mentions légales, 404
- [ ] Étape 5 : animations
- [ ] Étape 6 : tests et mise en ligne

## Licence et crédits

Code : licence MIT (`LICENSE`). Textes, photos, schémas et logo : tous droits réservés.
Polices Inter et JetBrains Mono : SIL Open Font License 1.1 (`public/fonts/`).
