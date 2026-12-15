---
# Brouillon (D38, complété le 7 décembre 2026, D54) : publié avec les autres projets à la mise en ligne.
# Tests, contrôles, accessibilité et poids relancés le 12 décembre 2026 ; lien du dépôt public ajouté le même jour.
# À refaire le jour de la mise en ligne : Lighthouse sur le site déployé (mesures du 7 décembre en local).
# 13 déc. 2026 : « appris » écrits à partir des idées de Freddy (sa méthode de travail), page publiée.
ordre: 7
publie: true
couche: "methode"
domaine: "Méthode"
nomCourt: "Ce portfolio"
titre: "Ce portfolio, mené comme un projet"
titreCarte: "Ce portfolio : cahier des charges, design, tests et sécurité"
titreNav: "Ce portfolio, mené comme un projet"
titreOnglet: "Ce portfolio"
description: "Comment ce site a été mené : besoin, cahier des charges, design, code, tests et sécurité."
surtitre: "Méthode · Conception"
resume: "Comment j’ai conduit ce site, du besoin à la mise en ligne : cahier des charges, design, code, tests et sécurité."
phrase: "Cahier des charges, design, code, tests et sécurité."
technique: ["Figma", "Astro", "Netlify", "Git"]
chiffres:
  - { valeur: "137", libelle: "tests automatiques réussis", source: "Playwright 1.65, 12 décembre 2026, site construit en local" }
  - { valeur: "0", libelle: "violation d’accessibilité détectée", source: "axe-core, 13 pages, thèmes clair et sombre, 390 et 1 280 px, 12 décembre 2026" }
  - { valeur: "98 à 99", libelle: "Lighthouse, performance mobile", source: "Lighthouse 12.8.2, build de production, 7 décembre 2026" }
  - { valeur: "100", libelle: "Lighthouse, accessibilité et référencement", source: "Lighthouse 12.8.2, build de production, 7 décembre 2026" }
etiquettes:
  pilier: "Méthode"
  techniques: ["Figma", "Astro", "Netlify"]
fiche:
  - { etiquette: "Période", valeur: "novembre et décembre 2026" }
  - { etiquette: "Mon rôle", valeur: "Chef de projet et propriétaire du contenu" }
  - { etiquette: "Aide", valeur: "Rédaction, maquettes et code produits avec un assistant d’IA (Claude, d’Anthropic), sous ma direction" }
  - { etiquette: "Outils", valeur: "Figma, Astro, Netlify, Git" }
probleme: "Un recruteur doit comprendre mon profil en 30 secondes sur un téléphone ; un chef de service technique doit pouvoir vérifier mes projets en 5 minutes."
role: "J’ai défini le besoin, choisi entre plusieurs propositions (palette, polices, design, logo), validé chaque texte et chaque page, et je publie. Un assistant d’IA a rédigé, dessiné et codé sous ma direction ; tout ce qui est affiché a été vérifié."
demarche:
  - { titre: "Cadrer", texte: "Cahier des charges, versions 1.0 à 3.0." }
  - { titre: "Concevoir", texte: "Trois directions comparées, système de design, logo redessiné à partir de ma signature." }
  - { titre: "Construire", texte: "Une page à la fois, règles de code contrôlées automatiquement." }
  - { titre: "Vérifier", texte: "Affichage de 320 à 1 920 px, accessibilité, sécurité, performance." }
  - { titre: "Publier et entretenir", texte: "Mise en ligne sur Netlify après le feu vert ; tests et mesures relancés à chaque changement." }
resultats:
  legende: "Tests, règles, accessibilité et poids du 12 décembre 2026 ; Lighthouse du 7 décembre 2026. Mesures sur le site construit en local, à relancer sur le site déployé le jour de la mise en ligne."
  colonnes: ["Mesure", "Résultat", "Outil"]
  lignes:
    - ["Tests de navigation, d’affichage et de comportement", "137 réussis", "Playwright 1.65"]
    - ["Règles du code (une information, une source ; styles, sécurité)", "20 contrôles respectés sur 13 pages", "npm run verifier"]
    - ["Accessibilité", "0 violation sur 13 pages, 2 thèmes, 2 largeurs", "axe-core 4.14"]
    - ["Performance sur mobile", "98 à 99 sur 100", "Lighthouse 12.8.2"]
    - ["Accessibilité, bonnes pratiques, référencement", "100 sur 100 chacun", "Lighthouse 12.8.2"]
    - ["Poids du HTML d’une page", "16 Ko au plus, compressé", "gzip"]
    - ["Sécurité", "En-têtes HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy ; aucun cookie", "Fichier _headers, lu à la main"]
  note: "Lighthouse varie d’un point selon la machine : les scores sont mesurés sur un poste partagé."
appris:
  - "Cadrer avant de coder : cahier des charges, puis maquettes, puis intégration"
  - "L’accessibilité se vérifie : tous les tests relancés à chaque ajout"
  - "Avec un assistant d’IA : relire, faire corriger, tester, puis valider moi-même"
liens:
  - { texte: "Code source du site (GitHub)", href: "https://github.com/FreddyMahery/portfolio", public: true }
limites: "Site conçu avec l’aide d’une IA : ma part est le pilotage, les choix et la vérification. Pas de mesure d’audience, par choix : le site ne dépose aucun traceur."
---
