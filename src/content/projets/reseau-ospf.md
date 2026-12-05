---
# Brouillon : publié après les corrections et les tests (cahier v3, 5.2 et 5.3).
ordre: 1
publie: false
couche: 2
domaine: "Réseaux"
nomCourt: "Réseau OSPF"
titre: "Réseau national de 25 routeurs en OSPF multi-zones"
titreCarte: "Réseau de 25 routeurs en OSPF multi-zones"
titreNav: "Réseau national de 25 routeurs en OSPF"
titreOnglet: "Réseau OSPF de 25 routeurs"
description: "Réseau simulé de 25 routeurs en OSPF multi-zones sous Huawei eNSP : six zones, cœur en anneau à Antananarivo."
surtitre: "Couche 2 · Réseaux"
resume: "Sous Huawei eNSP, j’ai conçu et configuré un réseau simulé de 25 routeurs répartis en 6 zones OSPF, autour d’un cœur en anneau à Antananarivo."
phrase: "Un réseau simulé de 6 zones, avec un cœur en anneau à Antananarivo."
technique: ["25 routeurs", "6 zones", "41 liens", "Huawei eNSP"]
etiquettes:
  pilier: "Réseau"
  techniques: ["OSPF", "Huawei eNSP", "Adressage IP"]
# Badge « Testé, preuves jointes » : ajouter ici la preuve après les tests, par exemple
# preuve: { type: "teste", date: "AAAA-MM-JJ", captures: ["ospf-voisins.png"] }
fiche:
  - { etiquette: "Année", valeur: "2024-2025" }
  - { etiquette: "Contexte", valeur: "Master 1 MISA, Université d’Antananarivo" }
  - { etiquette: "Équipe", valeur: "Projet individuel" }
  - { etiquette: "Outil", valeur: "Huawei eNSP (simulateur)" }
chiffres:
  - { valeur: "25", libelle: "routeurs", source: "Topologie eNSP (P01), à revérifier pendant les tests" }
  - { valeur: "6", libelle: "zones OSPF", source: "Topologie eNSP (P01)" }
  - { valeur: "5", libelle: "routeurs de bordure", source: "Topologie eNSP (P01)" }
  - { valeur: "6", libelle: "commutateurs S5700", source: "Topologie eNSP (P01)" }
  - { valeur: "5", libelle: "PC", source: "Topologie eNSP (P01)" }
  - { valeur: "41", libelle: "liens", source: "Topologie eNSP (P01), à revérifier pendant les tests" }
probleme: "Objectif : montrer qu’un réseau de 25 routeurs reste maintenable et résilient avec un routage OSPF hiérarchique. Une panne doit rester locale à sa zone, et un lien coupé dans le cœur doit être contourné automatiquement, sans aucune route statique."
role: "Projet individuel : conception de la topologie, plan d’adressage, configuration des 25 routeurs, tests de connectivité et de panne."
architecture:
  forme: "ospf"
  zones:
    - { zone: "Zone 0 · Antananarivo", detail: "Cœur en anneau, R21 à R25 · bloc 1.1.0.0" }
    - { zone: "Zone 1 · Mahajanga", detail: "R1 à R4 · bordure R4 · bloc 1.2.0.0" }
    - { zone: "Zone 2 · Antsiranana", detail: "R5 à R8 · bordure R7 · bloc 1.3.0.0" }
    - { zone: "Zone 3 · Toamasina", detail: "R9 à R12 · bordure R11 · bloc 1.4.0.0" }
    - { zone: "Zone 4 · Fianarantsoa", detail: "R17 à R20 · bordure R17 · bloc 1.5.0.0" }
    - { zone: "Zone 5 · Toliary", detail: "R13 à R16 · bordure R14 · bloc 1.6.0.0" }
  legende: "Zone 0 : cœur en anneau à Antananarivo (R21 à R25). Zones 1 à 5 : une région chacune, reliée au cœur par son routeur de bordure (cercle plein, trait épais). Un bloc d’adresses par zone, de 1.1.0.0 (cœur) à 1.6.0.0 (Toliary)."
demarche:
  - { titre: "Deux routeurs en routage statique", texte: "Premier essai : relier deux réseaux à la main." }
  - { titre: "Trois routeurs, toujours en statique", texte: "Les limites apparaissent : chaque ajout impose de modifier les routes partout." }
  - { titre: "Vingt-cinq routeurs : plan d’adressage", texte: "Un bloc d’adresses par région, pour garder un plan lisible." }
  - { titre: "Passage à OSPF multi-zones", texte: "Six zones, cinq routeurs de bordure, plus aucune route statique." }
  - { titre: "Tests", texte: "Adjacences, tables de routage, pannes et reconvergence." }
resultats:
  note: "Les résultats seront publiés après les tests, avec leurs captures et leur date."
limites: "Chaque région n’est reliée au cœur que par un seul routeur de bordure : sa panne isolerait la région. Le réseau est simulé, sans trafic réel. Les adresses du laboratoire (1.0.0.0/8) appartiennent à une plage publique : une plage privée serait de rigueur en production."
exploitation: "Adjacences, tables de routage et temps de reconvergence sont exactement ce qu’un outil de supervision doit suivre. Ce réseau peut servir de banc d’essai pour détecter des pannes automatiquement."
appris:
  - "Organiser un grand réseau en zones"
  - "Un plan d’adressage lisible facilite le dépannage"
  - "Vérifier la configuration enregistrée, pas seulement le schéma"
liens:
  - { texte: "Dépôt GitHub : configurations, mots de passe masqués", href: "https://github.com/maheryfreddy-telecom", public: false }
  - { texte: "Plan de tests et captures", href: "https://github.com/maheryfreddy-telecom", public: false }
---
