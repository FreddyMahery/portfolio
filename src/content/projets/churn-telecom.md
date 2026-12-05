---
# Brouillon : publié seulement après la correction du pipeline et la relance du notebook (cahier v3, 5.3).
# Les chiffres de la version actuelle ne sont jamais affichés.
ordre: 3
publie: false
couche: 4
domaine: "IA et données"
nomCourt: "Churn télécom"
titre: "Prévoir le départ des clients d’un opérateur télécom"
titreCarte: "Prévoir le départ des clients d’un opérateur télécom"
titreNav: "Prévoir le départ des clients d’un opérateur"
titreOnglet: "Churn d’un opérateur télécom"
description: "Prévoir le départ des clients d’un opérateur avec une méthode vérifiable : validation, références simples, seuil selon le coût."
surtitre: "Couche 4 · IA et données"
resume: "Un modèle de classification qui repère les clients susceptibles de résilier, construit avec une méthode vérifiable : séparer les données d’abord, comparer à des références simples, choisir le seuil selon le coût des erreurs."
phrase: "Un modèle de classification, construit avec une méthode vérifiable."
technique: ["Python", "scikit-learn", "XGBoost"]
etiquettes:
  pilier: "IA et données"
  techniques: ["Python", "scikit-learn", "XGBoost"]
# Badge « Résultats de notebook » : ajouter la preuve après la relance, par exemple
# preuve: { type: "notebook", date: "AAAA-MM-JJ", lien: "https://github.com/…" }
fiche:
  - { etiquette: "Année", valeur: "2024-2025" }
  - { etiquette: "Contexte", valeur: "Cours de M. Carraz, formation MISA" }
  - { etiquette: "Équipe", valeur: "Projet individuel" }
  - { etiquette: "Données", valeur: "Jeu public BigML (« fourni par Orange Telecom » selon l’énoncé)" }
  - { etiquette: "Rapport", valeur: "20 février 2025" }
probleme: "Un opérateur perd des abonnés chaque mois. Repérer à l’avance ceux qui risquent de partir permet de leur proposer une offre avant la résiliation. Difficulté : les départs sont rares (14,2 % du jeu de test). Un modèle qui prédit « personne ne part » paraît bon, mais il est inutile."
role: "Tout le projet : analyse des données, modèles, évaluation et rapport."
architecture:
  forme: "flux"
  boites:
    - { titre: "Données", detail: "Séparation entraînement et test" }
    - { titre: "Préparation", detail: "Codage, normalisation" }
    - { titre: "Rééquilibrage", detail: "SMOTE dans la validation croisée" }
    - { titre: "Modèles", detail: "Références, forêt aléatoire, XGBoost" }
    - { titre: "Seuil", detail: "Selon le coût des erreurs" }
  legende: "Chaque transformation est apprise sur les données d’entraînement seulement, à l’intérieur de la validation croisée."
demarche:
  - { titre: "Séparer d’abord", texte: "Le jeu de test est mis de côté avant tout traitement." }
  - { titre: "Comparer à des références simples", texte: "Un modèle complexe doit faire mieux qu’une règle simple." }
  - { titre: "Rééquilibrer dans la validation", texte: "SMOTE appliqué seulement aux plis d’entraînement." }
  - { titre: "Coder correctement les variables", texte: "L’État n’est pas traité comme une échelle." }
  - { titre: "Choisir le seuil", texte: "Selon le coût d’un client perdu et d’une offre inutile." }
  - { titre: "Expliquer", texte: "Importance des variables par permutation." }
resultats:
  note: "Seuls les chiffres du pipeline corrigé seront publiés, avec la date d’exécution du notebook."
limites: "Jeu de données public, différent de celui d’un opérateur malgache. Le test du khi² montre un lien, pas une cause. Résultats à confirmer après la correction du pipeline."
exploitation: "La même méthode s’applique à la prédiction de pannes ou d’alarmes dans un réseau : classes rares, seuil choisi selon le coût, validation honnête."
appris:
  - "Une bonne validation compte plus que le choix du modèle"
  - "Les classes rares exigent d’autres mesures que l’exactitude"
  - "Une corrélation n’est pas une cause"
liens:
  - { texte: "Notebook et rapport", href: "https://github.com/maheryfreddy-telecom", public: false }
  - { texte: "Source des données (lien, sans republier les fichiers)", href: "https://www.bigml.com/", public: false }
---
