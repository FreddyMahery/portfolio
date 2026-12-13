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
description: "Mémoire de recherche en télécommunications : prévoir le trafic entre les routeurs d’une dorsale et comparer trois façons de réserver la bande passante, sur les matrices de trafic réelles d’Abilene."
surtitre: "Couche Télécoms · Mémoire de recherche"
resume: "Mémoire de recherche de master en télécommunications. La question : quelle bande passante réserver entre deux routeurs avant de connaître la demande, comme le fait un opérateur sur une dorsale MPLS ? Après une revue de la littérature, j’ai travaillé sur les matrices de trafic réelles du réseau Abilene : prévision de la demande par des méthodes statistiques et de machine learning, puis comparaison de trois politiques de réservation, selon un protocole fixé avant l’évaluation finale."
phrase: "Quelle bande passante réserver avant de connaître la demande ? Une recherche sur un vrai réseau dorsal."
technique: ["MPLS-TE", "Matrices de trafic", "Python", "Séries temporelles"]
etiquettes:
  pilier: "Télécoms"
  techniques: ["Ingénierie de trafic", "Prévision", "Dimensionnement"]
fiche:
  - { etiquette: "Année", valeur: "2026" }
  - { etiquette: "Contexte", valeur: "Mémoire de master 2, Génie des réseaux et transmissions, CNTEMAD" }
  - { etiquette: "Équipe", valeur: "Travail individuel" }
  - { etiquette: "Données", valeur: "Matrices de trafic publiques du réseau dorsal Abilene (SNDlib), mars à septembre 2004" }
  - { etiquette: "Statut", valeur: "Mémoire remis, en relecture ; résultats présentés à la soutenance" }
chiffres:
  - { valeur: "12", libelle: "routeurs et 30 arcs du réseau dorsal reconstruit", source: "Mémoire, chapitre 3" }
  - { valeur: "132", libelle: "flux entre routeurs, mesurés toutes les 5 minutes", source: "Mémoire, chapitre 3" }
  - { valeur: "7 mois", libelle: "de trafic réel étudiés, de mars à septembre 2004", source: "Matrices Abilene (SNDlib)" }
  - { valeur: "18", libelle: "méthodes de prévision comparées, des plus simples au machine learning", source: "Mémoire, chapitre 6" }
  - { valeur: "3", libelle: "politiques de réservation simulées et comparées", source: "Mémoire, chapitre 7" }
  - { valeur: "93", libelle: "références lues : articles, normes UIT et IETF, ouvrages", source: "Mémoire, bibliographie" }
probleme: "Sur une dorsale MPLS, l’opérateur réserve une bande passante pour chaque tunnel avant de connaître la demande. Trop haute, la réservation reste inutilisée et bloque d’autres tunnels. Trop basse, une partie du trafic n’est pas servie. Le machine learning peut-il aider à réserver juste, et mieux qu’un simple ajustement sur le trafic récent ?"
role: "Tout le travail : cadrage, étude des données, reconstruction du réseau, simulation des réservations, modèles de prévision, protocole d’évaluation, rédaction du mémoire et des slides de soutenance."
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
  - { titre: "Lire la recherche", texte: "Articles sur la prévision du trafic et la réservation de ressources, normes de qualité de service (UIT, IETF), pratiques des opérateurs : de quoi poser la problématique et deux hypothèses." }
  - { titre: "Reconstruire le réseau", texte: "Topologie d’Abilene, chemins OSPF de coût minimal : la charge de chaque lien est la somme des flux qui le traversent." }
  - { titre: "Construire des références sans ML", texte: "Réservations statiques dimensionnées, puis auto-bandwidth : un ajustement horaire sur le trafic récent, comme sur les routeurs MPLS." }
  - { titre: "Prévoir la demande", texte: "18 méthodes par flux : persistance, moyennes mobiles, ARIMA, lissage exponentiel, Ridge, Random Forest, gradient boosting." }
  - { titre: "Transformer la prévision en réservation", texte: "Prévision d’un quantile élevé de la demande, avec une marge, pour protéger le service." }
  - { titre: "Évaluer avec rigueur", texte: "Règles fixées avant l’exécution finale, intervalles de confiance par rééchantillonnage, calculs reproductibles." }
limites: "Une dorsale académique de 2004, avec des chemins fixes et des moyennes sur 5 minutes : l’étude mesure le volume servi, pas les pertes ni les délais des paquets. Les résultats seront présentés après la soutenance."
exploitation: "La même démarche sert à dimensionner les liens de transmission d’un opérateur, ou les ressources d’une tranche de réseau 5G : comparer à la pratique existante, juger sur la ressource réservée et sur les flux les plus exposés."
appris:
  - "Comparer le ML à la pratique réelle de l’opérateur, pas à une solution facile"
  - "Une recherche commence par la littérature, pas par le code"
  - "Fixer les règles d’évaluation avant de regarder les résultats"
---
