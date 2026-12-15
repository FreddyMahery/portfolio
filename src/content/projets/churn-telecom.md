---
# Publié le 11 décembre 2026 : pipeline final, exécuté le 9 décembre 2026 (dépôt churn-telecom).
# 12 déc. 2026 (demande de Freddy) : décrire l’objectif, la démarche et le résultat, jamais l’histoire d’une erreur à corriger.
# Seuil retenu : F1 maximal hors-pli (0,35). SMOTE testé, puis écarté. Les règles de coût sont des illustrations.
ordre: 4
publie: true
couche: 4
domaine: "IA et données"
nomCourt: "Churn télécom"
titre: "Prévoir le départ des clients d’un opérateur télécom"
titreCarte: "Prévoir le départ des clients d’un opérateur télécom"
titreNav: "Prévoir le départ des clients d’un opérateur télécom"
titreOnglet: "Churn d’un opérateur télécom"
description: "Prévoir le départ des clients d’un opérateur télécom pour agir avant la résiliation : modèles comparés, validation stricte ; 77 départs sur 95 repérés au test."
surtitre: "Couche IA et données"
resume: "Objectif : repérer à l’avance les clients d’un opérateur qui risquent de résilier, pour leur proposer une offre avant leur départ. J’ai comparé plusieurs modèles à des références simples, avec une validation croisée stricte, puis choisi le seuil de décision. Sur 667 clients jamais vus, le modèle retenu (XGBoost) repère 77 départs sur 95, pour 11 fausses alertes."
phrase: "Repérer à l’avance les clients qui vont résilier : 77 départs sur 95 détectés au test."
technique: ["Python", "scikit-learn", "XGBoost"]
etiquettes:
  pilier: "IA et données"
  techniques: ["Python", "scikit-learn", "XGBoost"]
preuve:
  type: "notebook"
  date: "2026-12-09"
  lien: "https://github.com/FreddyMahery/churn-telecom/blob/main/notebooks/analyse_churn.ipynb"
fiche:
  - { etiquette: "Année", valeur: "2025, repris en décembre 2026" }
  - { etiquette: "Contexte", valeur: "Cours de M. Carraz, formation MISA" }
  - { etiquette: "Équipe", valeur: "Projet individuel" }
  - { etiquette: "Données", valeur: "Jeu public Telecom Churn (BigML, issu d’Orange Telecom) : 2 666 clients en apprentissage, 667 en test" }
  - { etiquette: "Exécution", valeur: "9 décembre 2026, versions figées" }
chiffres:
  - { valeur: "0,925", libelle: "ROC AUC sur le test (intervalle de confiance à 95 % : 0,876 à 0,963)", source: "reports/results/resume.json, 9 décembre 2026" }
  - { valeur: "0,877", libelle: "PR AUC sur le test, contre 0,14 pour le hasard", source: "reports/results/resume.json" }
  - { valeur: "77 sur 95", libelle: "départs repérés au seuil 0,35", source: "reports/results/04_test_par_seuil.csv" }
  - { valeur: "11", libelle: "fausses alertes sur 572 clients fidèles", source: "reports/results/04_test_par_seuil.csv" }
  - { valeur: "9", libelle: "pipelines comparés en validation croisée à 5 plis, de la référence simple à XGBoost", source: "reports/results/02_comparaison_modeles_cv.csv" }
  - { valeur: "667", libelle: "clients de test, mis de côté avant tout et consultés une seule fois", source: "reports/results/resume.json (77 + 11 + 18 + 561)" }
probleme: "Un opérateur perd des abonnés chaque mois. Repérer à l’avance ceux qui risquent de partir permet de leur proposer une offre avant la résiliation. Difficulté : les départs sont rares (14,5 % des clients). Un modèle qui prédit « personne ne part » aurait 85,5 % d’exactitude, et ne servirait à rien."
role: "Tout le projet : exploration des données, modèles, évaluation et rapport ; puis, en décembre 2026, la reprise complète : code réorganisé, validation stricte, résultats et figures publiés."
architecture:
  forme: "flux"
  boites:
    - { titre: "Données", detail: "Test mis de côté avant tout" }
    - { titre: "Préparation", detail: "État américain en one-hot, colonnes redondantes retirées" }
    - { titre: "Pipeline par pli", detail: "Normalisation apprise dans chaque pli" }
    - { titre: "Modèles", detail: "Références, forêts, HistGradientBoosting, XGBoost" }
    - { titre: "Seuil", detail: "Choisi hors-pli : F1 maximal, 0,35" }
  legende: "Chaque transformation est apprise sur les plis d’apprentissage seulement ; le jeu de test n’est consulté qu’une fois, à la fin."
demarche:
  - { titre: "Protéger le jeu de test", texte: "667 clients mis de côté avant tout ; normalisation et rééquilibrage appris dans chaque pli de la validation croisée, jamais sur les données d’évaluation." }
  - { titre: "Comparer à des références simples", texte: "Classe majoritaire et régression logistique : 0,500 et 0,805 d’AUC." }
  - { titre: "Tester SMOTE, puis l’écarter", texte: "Il n’apporte rien de mesurable à XGBoost ; le déséquilibre se gère par le seuil." }
  - { titre: "Coder les variables selon leur nature", texte: "L’État américain du client en indicatrices (one-hot), pas en échelle de 0 à 50 ; les colonnes de coût, égales à minutes × tarif, retirées car redondantes." }
  - { titre: "Choisir le seuil hors-pli", texte: "Fixé sur l’apprentissage (F1 maximal), puis appliqué au test." }
  - { titre: "Expliquer sans conclure trop vite", texte: "Importance par permutation : des associations, pas des causes." }
resultats:
  legende: "Jeu de test : 667 clients, dont 95 partants (seuils fixés hors-pli, sur l’apprentissage)"
  colonnes: ["Règle de seuil", "Précision et rappel", "Départs repérés", "Fausses alertes"]
  lignes:
    - ["Par défaut, seuil 0,50", "0,94 et 0,72", "68 sur 95", "4"]
    - ["F1 maximal, seuil 0,35 (retenu)", "0,88 et 0,81", "77 sur 95", "11"]
    - ["Coût : un départ manqué vaut 5 offres inutiles, seuil 0,29", "0,83 et 0,82", "78 sur 95", "16"]
    - ["Coût : un départ manqué vaut 10 offres inutiles, seuil 0,17", "0,71 et 0,86", "82 sur 95", "33"]
  note: "En validation croisée, les arbres boostés dominent : XGBoost 0,907 à 0,913 d’AUC et HistGradientBoosting 0,910, contre 0,805 pour la régression logistique. Les règles de coût sont des illustrations : avec le prix réel d’une offre et la valeur d’un client, en ariary par exemple, le seuil se recalcule."
captures:
  - { image: "/img/projets/churn-roc-pr.webp", largeur: 1200, hauteur: 491, alt: "Courbes ROC et précision-rappel du modèle sur le jeu de test.", legende: "Courbes ROC et précision-rappel sur le test (9 décembre 2026)." }
  - { image: "/img/projets/churn-seuils.webp", largeur: 1050, hauteur: 630, alt: "Précision, rappel et F1 selon le seuil de décision, calculés hors-pli.", legende: "Précision, rappel et F1 selon le seuil, hors-pli : le F1 culmine à 0,35." }
  - { image: "/img/projets/churn-confusion.webp", largeur: 1200, hauteur: 520, alt: "Matrices de confusion sur le test, au seuil 0,50 et au seuil retenu 0,35.", legende: "Matrices de confusion au seuil 0,50 et au seuil retenu." }
  - { image: "/img/projets/churn-importance.webp", largeur: 1050, hauteur: 675, alt: "Importance des variables par permutation : minutes de journée, appels au service client et forfait international en tête.", legende: "Variables les plus associées au départ : minutes de journée, appels au service client, forfait international." }
limites: "Un seul jeu de données public, ancien et américain, sans dimension temporelle : différent des données d’un opérateur à Madagascar. 95 partants au test : les intervalles de confiance restent larges. Les seuils de coût sont illustratifs. Les variables importantes montrent des associations, à valider par une expérience avant toute décision."
exploitation: "La même méthode s’applique à la prédiction de pannes ou d’alarmes dans un réseau : classes rares, seuil choisi selon le coût, validation stricte."
appris:
  - "Un score ne vaut que par le protocole qui le mesure"
  - "Les classes rares exigent d’autres mesures que l’exactitude"
  - "Une corrélation n’est pas une cause"
liens:
  - { texte: "Dépôt GitHub : code, résultats et figures", href: "https://github.com/FreddyMahery/churn-telecom", public: true }
  - { texte: "Notebook commenté du pipeline final", href: "https://github.com/FreddyMahery/churn-telecom/blob/main/notebooks/analyse_churn.ipynb", public: true }
  - { texte: "Source des données (Kaggle)", href: "https://www.kaggle.com/datasets/mnassrib/telecom-churn-datasets", public: true }
---
