---
# Publié le 11 décembre 2026 : dépôt public, captures et configurations (dépôt du 8 décembre 2026).
# Aucune durée de reconvergence n’a été mesurée : on montre le recalcul du chemin, jamais un temps.
ordre: 1
publie: true
couche: 2
domaine: "Réseaux"
nomCourt: "Réseau OSPF"
titre: "Réseau national de 25 routeurs en OSPF multi-zones"
titreCarte: "Réseau de 25 routeurs en OSPF multi-zones"
titreNav: "Réseau national de 25 routeurs en OSPF"
titreOnglet: "Réseau OSPF de 25 routeurs"
description: "Réseau simulé (eNSP) de 25 routeurs Huawei en OSPF multi-zones : six zones, cinq routeurs de bordure de zone, connectivité vérifiée, coupure du cœur contournée sans intervention."
surtitre: "Couche Réseaux"
resume: "Sous Huawei eNSP, j’ai conçu et configuré un réseau national simulé de 25 routeurs répartis en 6 zones OSPF autour d’un cœur en anneau à Antananarivo. J’ai vérifié voisins, LSDB et tables de routage, puis coupé un lien du cœur : OSPF a recalculé le chemin seul."
phrase: "Six zones, cinq routeurs de bordure, et une coupure du cœur contournée sans intervention."
technique: ["25 routeurs", "6 zones", "42 liens", "Huawei eNSP"]
etiquettes:
  pilier: "Réseau"
  techniques: ["OSPF multi-zones", "Huawei VRP", "Adressage IP"]
preuve:
  type: "teste"
  date: "2026-12-08"
  captures: ["/img/projets/ospf-voisins-r17.webp", "/img/projets/ospf-panne.webp", "/img/projets/ospf-convergence-r21.webp", "/img/projets/ospf-tracert-apres.webp"]
fiche:
  - { etiquette: "Année", valeur: "2024-2025, publié en décembre 2026" }
  - { etiquette: "Contexte", valeur: "Master 1 MISA, Université d’Antananarivo" }
  - { etiquette: "Équipe", valeur: "Projet individuel" }
  - { etiquette: "Outil", valeur: "Huawei eNSP, routeurs VRP (gamme AR), commutateurs S5700" }
  - { etiquette: "Preuves", valeur: "25 configurations, lab eNSP rejouable et 16 captures, dans le dépôt" }
chiffres:
  - { valeur: "25", libelle: "routeurs", source: "Madagascar.topo, dépôt du 8 décembre 2026" }
  - { valeur: "6", libelle: "zones OSPF", source: "Configurations R1 à R25" }
  - { valeur: "5", libelle: "routeurs de bordure de zone", source: "display ospf abr-asbr sur R21" }
  - { valeur: "6", libelle: "PC dans 6 réseaux locaux", source: "Madagascar.topo" }
  - { valeur: "42", libelle: "liens", source: "Madagascar.topo" }
  - { valeur: "66", libelle: "déclarations OSPF au lieu de 834 routes statiques", source: "README du projet 2, section 2" }
probleme: "Relier six régions de Madagascar par un réseau routé qui reste maintenable et résilient. En routage statique, il aurait fallu écrire 834 routes, et aucune ne se serait adaptée seule à une panne distante. Objectif : un routage OSPF hiérarchique où chaque routeur ne déclare que ses réseaux directement connectés, où une panne reste contenue dans sa zone et où un lien coupé dans le cœur est contourné automatiquement."
role: "Projet individuel : topologie, plan d’adressage, configuration des 25 routeurs en VRP, mise en service des routeurs de bordure de zone, tests de connectivité et de panne, documentation du dépôt."
architecture:
  forme: "ospf"
  zones:
    - { zone: "Zone 0 · Antananarivo", detail: "Cœur en anneau, R21 à R25 ; LAN et PC8 derrière R24 · bloc 1.1.0.0" }
    - { zone: "Zone 1 · Mahajanga", detail: "R1 à R4 · bordure R4 · bloc 1.2.0.0" }
    - { zone: "Zone 2 · Antsiranana", detail: "R5 à R8 · bordure R7 · bloc 1.3.0.0" }
    - { zone: "Zone 3 · Toamasina", detail: "R9 à R12 · bordure R11 · bloc 1.4.0.0" }
    - { zone: "Zone 4 · Fianarantsoa", detail: "R17 à R20 · bordure R17 · bloc 1.5.0.0" }
    - { zone: "Zone 5 · Toliary", detail: "R13 à R16 · bordure R14 · bloc 1.6.0.0" }
  legende: "Zone 0 : cœur en anneau à Antananarivo (R21 à R25). Zones 1 à 5 : une région chacune, en anneau de quatre routeurs, reliée au cœur par son routeur de bordure de zone (cercle plein, trait épais). Un bloc d’adresses par zone, de 1.1.0.0 (cœur) à 1.6.0.0 (Toliary), tous les réseaux en /24."
demarche:
  - { titre: "Trois routeurs en routage statique", texte: "Routes avec saut suivant, partage de charge (ECMP) et routes flottantes de secours : la bascule ne marche que si la panne est locale." }
  - { titre: "Le statique ne passe pas à l’échelle", texte: "36 réseaux et 25 routeurs : 834 routes à écrire à la main. Version abandonnée." }
  - { titre: "Plan d’adressage par zone", texte: "Un bloc par région, des Router ID qui suivent la même logique." }
  - { titre: "OSPF multi-zones", texte: "Zone 0 pour le cœur, une zone par région, un routeur de bordure par région : 66 déclarations network au total." }
  - { titre: "Raccorder la dernière zone", texte: "R17, le routeur de bordure de Fianarantsoa configuré en dernier, relie la zone 4 à la zone 0 : trois voisins Full et un ping de bout en bout à travers 9 routeurs." }
  - { titre: "Tests de panne", texte: "Lien R21-R25 coupé, nouveau chemin constaté au tracert, puis lien rétabli." }
resultats:
  legende: "Vérifications sous eNSP (captures du dépôt, 8 décembre 2026)"
  colonnes: ["Vérification", "Commande", "Résultat"]
  lignes:
    - ["Routeur de bordure de la zone 4 (R17)", "display ospf peer brief (R17)", "3 voisins Full : R24 en zone 0, R18 et R19 en zone 4"]
    - ["Routeurs de bordure vus du cœur", "display ospf abr-asbr (R21)", "Les 5 routeurs de bordure présents"]
    - ["Table de routage de R1", "display ip routing-table protocol ospf", "33 destinations, 64 routes ; ECMP par R2 et R3"]
    - ["LSDB de R1", "display ospf lsdb", "Zone 1 seule : 4 LSA de type 1, 4 de type 2, 31 de type 3 venues du routeur de bordure R4"]
    - ["Joignabilité", "ping de PC1 vers les 4 autres régions", "Toutes répondent"]
    - ["Coupure du lien R21-R25", "shutdown, puis tracert", "Détour par R23, R24 et R22 : coût 4 → 7, 7 → 10 sauts, sans intervention"]
  note: "Reconvergence constatée au tracert et dans la table de routage (chemin et coût) ; ce lab n’en mesure pas la durée."
captures:
  - { image: "/img/projets/ospf-topologie.webp", largeur: 1200, hauteur: 907, alt: "Topologie eNSP : cœur en anneau au centre, cinq régions autour, avec routeurs, commutateurs et PC.", legende: "Topologie complète dans eNSP (dépôt du 8 décembre 2026)." }
  - { image: "/img/projets/ospf-voisins-r17.webp", largeur: 1003, hauteur: 450, alt: "Console de R17 : trois voisins OSPF à l’état Full, un en zone 0 et deux en zone 4.", legende: "R17, routeur de bordure de la zone 4 : trois voisins Full, dans deux zones." }
  - { image: "/img/projets/ospf-convergence-r21.webp", largeur: 1003, hauteur: 687, alt: "Console de R21 : deux voisins restants et route vers 1.3.1.0 par 1.1.5.2 avec un coût de 7.", legende: "Après la coupure R21-R25 : la route passe par R23, coût 7 au lieu de 4." }
  - { image: "/img/projets/ospf-tracert-apres.webp", largeur: 1003, hauteur: 718, alt: "Tracert de R1 vers PC2 : dix sauts, en passant par R23, R24 et R22.", legende: "Chemin de secours : le trafic fait le tour de l’anneau par l’autre côté." }
limites: "Réseau simulé, sans trafic réel, avec un seul routeur de bordure par région. Pour un réseau de production : un second routeur de bordure par région, des coûts OSPF adaptés aux liens Gigabit (référence au-delà de 100 Mbit/s), l’authentification OSPF, le résumé de routes sur les routeurs de bordure, des interfaces passives vers les LAN et une plage d’adresses privée (le laboratoire utilise 1.0.0.0/8)."
exploitation: "Voisins OSPF, LSDB, tables de routage et événements de panne sont exactement ce qu’un outil de supervision doit suivre. Ce lab rejouable sert de banc d’essai pour collecter ces données et détecter des pannes automatiquement."
appris:
  - "Organiser un grand réseau en zones, et lire ce qu’un routeur de bordure annonce"
  - "Un plan d’adressage lisible facilite le dépannage"
  - "Vérifier chaque routeur sur sa console, pas seulement sur le schéma"
liens:
  - { texte: "Dépôt GitHub : configurations, lab eNSP et captures", href: "https://github.com/FreddyMahery/huawei-ensp-ospf-labs", public: true }
  - { texte: "Projet 2 : vérifications et analyse détaillées", href: "https://github.com/FreddyMahery/huawei-ensp-ospf-labs/blob/main/projets/02-madagascar-ospf-multiarea/README.md", public: true }
---
