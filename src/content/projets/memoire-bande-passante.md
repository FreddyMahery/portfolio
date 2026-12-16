---
# 13 déc. 2026 : page publiée à la demande de Freddy, sans résultats chiffrés ni nom d’encadreur :
# le mémoire est en relecture, les résultats seront présentés à la soutenance (à ajouter ensuite).
ordre: 6
publie: true
couche: 2
domaine: "Télécoms"
nomCourt: "Mémoire télécom"
titre: "Prévoir la demande de bande passante d’une dorsale pour mieux la réserver"
titreCarte: "Prévoir la demande de bande passante d’une dorsale"
titreNav: "Prévoir la bande passante d’une dorsale"
titreOnglet: "Mémoire : bande passante d’une dorsale"
description: "Mémoire de master télécom : prévoir le trafic d’une dorsale MPLS et comparer trois façons de réserver la bande passante, sur les données réelles d’Abilene."
surtitre: "Couche Télécoms · Mémoire de recherche"
resume: "Mémoire de recherche de master en télécommunications. La question : quelle bande passante réserver entre deux routeurs avant de connaître la demande, comme le fait un opérateur sur une dorsale MPLS ? Après une revue de la littérature, j’ai travaillé sur les matrices de trafic réelles du réseau Abilene : prévision de la demande par des méthodes statistiques et d’apprentissage automatique, puis comparaison de trois politiques de réservation, selon un protocole fixé avant l’évaluation finale."
phrase: "Quelle bande passante réserver avant de connaître la demande ? Une recherche sur un vrai réseau dorsal."
technique: ["MPLS-TE", "Matrices de trafic", "Python", "Séries temporelles"]
etiquettes:
  pilier: "Télécoms"
  techniques: ["Ingénierie de trafic", "Prévision", "Dimensionnement"]
fiche:
  - { etiquette: "Année", valeur: "Depuis 2024" }
  - { etiquette: "Contexte", valeur: "Mémoire de master 2, Génie des réseaux et transmissions, CNTEMAD" }
  - { etiquette: "Équipe", valeur: "Travail individuel" }
  - { etiquette: "Outils", valeur: "Python (pandas, scikit-learn, statsmodels), notebooks, LaTeX" }
  - { etiquette: "Données", valeur: "Matrices de trafic publiques du réseau dorsal Abilene (SNDlib), mars à septembre 2004" }
  - { etiquette: "Statut", valeur: "Mémoire remis, en relecture ; résultats présentés à la soutenance" }
chiffres:
  - { valeur: "12", libelle: "routeurs et 30 arcs du réseau dorsal reconstruit", source: "Mémoire, chapitre 3" }
  - { valeur: "132", libelle: "flux entre routeurs, mesurés toutes les 5 minutes", source: "Mémoire, chapitre 3" }
  - { valeur: "7 mois", libelle: "de trafic réel étudiés, de mars à septembre 2004", source: "Matrices Abilene (SNDlib)" }
  - { valeur: "18", libelle: "méthodes de prévision comparées, des plus simples aux plus avancées", source: "Mémoire, chapitre 6" }
  - { valeur: "3", libelle: "politiques de réservation simulées et comparées", source: "Mémoire, chapitre 7" }
  - { valeur: "93", libelle: "références lues : articles, normes UIT et IETF, ouvrages", source: "Mémoire, bibliographie" }
probleme: "Sur une dorsale MPLS, l’opérateur réserve une bande passante pour chaque tunnel avant de connaître la demande. Trop haute, la réservation reste inutilisée et bloque d’autres tunnels. Trop basse, une partie du trafic n’est pas servie. L’apprentissage automatique peut-il aider à réserver juste, et mieux qu’un simple ajustement sur le trafic récent ?"
role: "Tout le travail : cadrage, revue de la littérature, choix et étude des données, reconstruction du réseau, simulation des réservations, modèles de prévision, protocole d’évaluation, rédaction du mémoire et des slides de soutenance."
architecture:
  forme: "flux"
  boites:
    - { titre: "Données", detail: "Matrices Abilene, 5 minutes, contrôlées" }
    - { titre: "Réseau", detail: "12 routeurs, 30 arcs, chemins OSPF fixes" }
    - { titre: "Prévision", detail: "18 méthodes par flux, choix sur juillet" }
    - { titre: "Réservation", detail: "Statique, auto-bandwidth, prévision quantile" }
    - { titre: "Évaluation", detail: "Août à septembre, règles gelées" }
  legende: "Chaque décision n’utilise que le passé disponible à son instant ; les réglages sont choisis sur mars à juillet, puis figés avant l’évaluation finale."
demarche:
  - { titre: "Lire la recherche et cadrer", texte: "Articles sur la prévision du trafic et la réservation de ressources, normes de qualité de service (UIT, IETF), pratiques des opérateurs, guide méthodologique du master : une problématique et deux hypothèses à tester." }
  - { titre: "Choisir le jeu de données", texte: "Six sources publiques comparées (Abilene, GÉANT, nobel-germany, germany50, BRAIN, traces MAWI) : il fallait les flux entre routeurs au pas de 5 minutes, la topologie, les capacités et une provenance documentée." }
  - { titre: "Préparer et contrôler les données", texte: "48 096 fichiers XML lus, une grille de 5 minutes du 1er mars au 10 septembre 2004, les absences laissées manquantes, sans interpolation." }
  - { titre: "Reconstruire le réseau", texte: "12 routeurs, 15 liaisons, 30 arcs et leurs capacités ; chemins OSPF de coût minimal : la charge de chaque lien est la somme des flux qui le traversent." }
  - { titre: "Construire un moteur de simulation", texte: "Réservation par flux, admission lien par lien, trafic servi et non servi, ressource réservée : des mesures communes à toutes les politiques, contrôlées par des tests." }
  - { titre: "Établir des références sans apprentissage automatique", texte: "Réservations statiques dimensionnées sur l’historique, puis auto-bandwidth : un ajustement sur le trafic récent, avec une marge, comme sur les routeurs MPLS." }
  - { titre: "Prévoir la demande", texte: "18 méthodes au pas de 5 minutes, de la persistance au Random Forest ; puis prévision du maximum de l’heure suivante, transformée en réservation." }
  - { titre: "Fixer le protocole d’avance", texte: "Mars à juillet pour choisir les réglages, août à septembre pour l’évaluation ; variables connues avant chaque décision, règles gelées avant l’exécution finale." }
  - { titre: "Évaluer et vérifier", texte: "Comparaison finale avec intervalles de confiance, tests de sensibilité (capacité réduite, mesures en retard), valeurs relues par un programme distinct ; 13 notebooks Python." }
  - { titre: "Rédiger et préparer la soutenance", texte: "Un mémoire en trois parties et huit chapitres, 11 annexes avec le code complet, puis les slides de soutenance en LaTeX." }
limites: "Une dorsale académique de 2004, avec des chemins fixes et des moyennes sur 5 minutes : l’étude mesure le volume servi, pas les pertes ni les délais des paquets. Les résultats seront présentés après la soutenance."
exploitation: "La même démarche sert à dimensionner les liens de transmission d’un opérateur, ou les ressources d’une tranche de réseau 5G : comparer à la pratique existante, juger sur la ressource réservée et sur les flux les plus exposés."
appris:
  - "Comparer l’apprentissage automatique à la pratique réelle de l’opérateur, pas à une solution facile"
  - "Une recherche commence par la littérature, pas par le code"
  - "Fixer les règles d’évaluation avant de regarder les résultats"
---
