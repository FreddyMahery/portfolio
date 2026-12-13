---
# 13 déc. 2026 : brouillon écrit à partir de la version finale du mémoire (27 nov. 2026) et des slides de soutenance.
# Ne pas publier avant l’accord de Freddy (et de son encadreur) : mémoire en relecture, soutenance à venir.
# Chiffres : tableaux 6.01, 6.02 et 7.03 du mémoire. Les hypothèses non confirmées sont des résultats, pas des erreurs.
ordre: 6
publie: false
couche: 2
domaine: "Télécoms"
nomCourt: "Mémoire télécom"
titre: "Prévoir la demande de bande passante d’une dorsale pour mieux la réserver"
titreCarte: "Prévoir la demande de bande passante d’une dorsale"
titreNav: "Prévoir la bande passante d’une dorsale"
titreOnglet: "Mémoire : bande passante d’une dorsale"
description: "Mémoire de master télécom : prévoir le trafic entre routeurs d’une dorsale et comparer trois façons de réserver la bande passante, sur les matrices de trafic réelles d’Abilene."
surtitre: "Couche Télécoms · Mémoire de master"
resume: "Objectif : décider quelle bande passante réserver entre deux routeurs avant de connaître la demande, comme le fait un opérateur sur une dorsale MPLS. Sur les matrices de trafic réelles du réseau Abilene (132 flux mesurés toutes les 5 minutes), j’ai comparé 18 méthodes de prévision, puis trois politiques de réservation : statique, ajustement sur le trafic récent (auto-bandwidth) et prévision par machine learning. L’évaluation finale suit des règles fixées avant son exécution."
phrase: "Quelle bande passante réserver avant de connaître la demande ? Trois politiques comparées sur un vrai réseau."
technique: ["MPLS-TE", "Matrices de trafic", "Python", "Séries temporelles"]
etiquettes:
  pilier: "Télécoms"
  techniques: ["Ingénierie de trafic", "Prévision", "Dimensionnement"]
fiche:
  - { etiquette: "Année", valeur: "2026" }
  - { etiquette: "Contexte", valeur: "Mémoire de master 2, Génie des réseaux et transmissions, CNTEMAD" }
  - { etiquette: "Équipe", valeur: "Travail individuel, sous la direction d’un encadreur" }
  - { etiquette: "Données", valeur: "Matrices de trafic publiques du réseau dorsal Abilene (SNDlib), mars à septembre 2004" }
  - { etiquette: "Statut", valeur: "Mémoire remis, en relecture ; soutenance à venir" }
chiffres:
  - { valeur: "132", libelle: "flux entre routeurs, mesurés toutes les 5 minutes", source: "Mémoire, chapitre 3 (12 routeurs, 30 arcs)" }
  - { valeur: "18", libelle: "méthodes de prévision comparées, de la persistance au Random Forest", source: "Mémoire, tableau 6.01" }
  - { valeur: "99 %", libelle: "du volume servi par l’ajustement horaire sur le trafic récent ; aucune réservation statique testée n’y arrive", source: "Mémoire, tableau 7.03" }
  - { valeur: "−2,35 %", libelle: "de bande passante réservée avec la prévision quantile, au même seuil ; gain pas encore établi", source: "Mémoire, tableau 7.03 (rapport 0,977, IC 95 % : 0,617 à 1,001)" }
  - { valeur: "11 520", libelle: "instants de l’évaluation finale, aux règles fixées d’avance", source: "Mémoire, tableau 7.01" }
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
  - { titre: "Reconstruire le réseau", texte: "Topologie d’Abilene, chemins OSPF de coût minimal : la charge de chaque lien est la somme des flux qui le traversent." }
  - { titre: "Construire des références sans ML", texte: "Réservations statiques dimensionnées, puis auto-bandwidth : un ajustement horaire sur le trafic récent, comme sur les routeurs MPLS." }
  - { titre: "Prévoir la demande", texte: "18 méthodes par flux : persistance, moyennes mobiles, ARIMA, lissage exponentiel, Ridge, Random Forest, gradient boosting." }
  - { titre: "Transformer la prévision en réservation", texte: "Prévision d’un quantile élevé de la demande, avec une marge, pour protéger le service." }
  - { titre: "Évaluer sans tricher", texte: "Règles fixées avant l’exécution finale, intervalles de confiance par rééchantillonnage, aucun réglage corrigé après coup." }
resultats:
  legende: "Évaluation finale, 1er août au 10 septembre 2004, seuil de 99 % du volume servi"
  colonnes: ["Question", "Comparaison", "Résultat"]
  lignes:
    - ["Le ML prévoit-il plus juste ?", "Random Forest retenu contre persistance", "Non établi : écart dans l’intervalle de confiance"]
    - ["S’adapter au trafic aide-t-il ?", "Statique contre auto-bandwidth, 1 h", "Oui : seul l’ajustement auto-bandwidth atteint 99 %"]
    - ["La prévision fait-elle mieux ?", "Prévision quantile contre auto-bandwidth, 1 h", "2,35 % de réservation en moins, gain pas encore établi"]
    - ["Et à plus long terme ?", "Prévision quantile contre auto-bandwidth, 6 h", "Non confirmé : protection irrégulière selon les semaines"]
  note: "Pour la précision seule, ARIMA prévoit le mieux sur la période finale : erreur moyenne inférieure de 1,6 % à la persistance, dans chacune des six semaines. Le résultat clé : un modèle de prévision doit être comparé à l’auto-bandwidth, pas à une réservation statique."
limites: "Dorsale académique de 2004, chemins fixes et moyennes sur 5 minutes : l’étude mesure le volume servi, pas les pertes ni les délais des paquets. Une partie de la période finale avait déjà été consultée. La prochaine étape : une période nouvelle et un second réseau."
exploitation: "La même démarche sert à dimensionner les liens de transmission d’un opérateur, ou les ressources d’une tranche de réseau 5G : comparer à la pratique existante, juger sur la ressource réservée et sur les flux les plus exposés."
appris:
  - "Comparer le ML à la pratique réelle de l’opérateur, pas à une solution facile"
  - "Une erreur de prévision plus faible ne garantit pas une meilleure réservation"
  - "Fixer les règles d’évaluation avant de regarder les résultats"
---
