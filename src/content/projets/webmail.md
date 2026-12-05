---
# Brouillon : publié après le dépôt propre et les captures (cahier v3, 5.2 et 5.3).
# Avant publication : copier les dépendances localement (sinon, remettre la limite sur le CDN).
ordre: 2
publie: false
couche: 3
domaine: "Systèmes et services"
nomCourt: "Webmail"
titre: "Webmail sur une messagerie Linux complète"
titreCarte: "Webmail sur une messagerie Linux"
titreNav: "Webmail sur une messagerie Linux"
titreOnglet: "Webmail sur messagerie Linux"
description: "Interface web en PHP branchée sur Dovecot, Postfix, Apache et BIND9 : architecture, sécurité, recette et limites."
surtitre: "Couche 3 · Systèmes et services"
resume: "Une interface web en PHP pour lire et envoyer des courriels, branchée sur une messagerie Linux : Dovecot pour la lecture (IMAPS), Postfix pour l’envoi (SMTP 587 avec STARTTLS), Apache en HTTPS et DNS BIND9."
phrase: "Lire et envoyer des courriels via Dovecot et Postfix, en HTTPS."
technique: ["PHP", "Dovecot", "Postfix", "Apache"]
etiquettes:
  pilier: "Système"
  techniques: ["PHP", "Dovecot", "Postfix"]
preuve: { type: "recette", date: "2026-10-17", source: "README du dépôt" }
fiche:
  - { etiquette: "Année", valeur: "2024-2025" }
  - { etiquette: "Contexte", valeur: "Master 1 MISA, Université d’Antananarivo" }
  - { etiquette: "Équipe", valeur: "Projet individuel" }
  - { etiquette: "Code", valeur: "PHP (Twig), licence MIT, intégration continue" }
  - { etiquette: "Dépôt", valeur: "Publié en octobre 2026 (8 commits, du 15 au 17 octobre)" }
chiffres:
  - { valeur: "28 sur 28", libelle: "contrôles de recette selon le README", source: "README du dépôt, 17 octobre 2026" }
  - { valeur: "5", libelle: "services intégrés", source: "README et architecture : Apache et PHP, Dovecot, Postfix, BIND9, PAM" }
probleme: "Donner un accès web à une messagerie installée sur des serveurs Linux, sans sacrifier la sécurité : échanges chiffrés (TLS), protection contre les requêtes forgées (CSRF), authentification par le système."
role: "Projet individuel : architecture, code applicatif, intégration avec Dovecot, Postfix, Apache et BIND9, documentation."
architecture:
  forme: "branches"
  boites:
    - { titre: "Navigateur", detail: "HTTPS" }
    - { titre: "Apache et PHP (Twig)", detail: "Webmail" }
  branches:
    - { titre: "Dovecot", detail: "IMAPS · lecture" }
    - { titre: "Postfix", detail: "SMTP 587 · envoi" }
  autour: "Autour : DNS BIND9 et authentification PAM."
  legende: "Le navigateur parle uniquement en HTTPS au webmail ; le webmail lit les messages chez Dovecot et les envoie par Postfix."
demarche:
  - { titre: "Services de messagerie en place", texte: "Dovecot, Postfix et BIND9 configurés sur Linux." }
  - { titre: "Lecture des messages", texte: "Dossiers et messages lus en IMAPS." }
  - { titre: "Envoi", texte: "SMTP sur le port 587 avec STARTTLS." }
  - { titre: "Sécurité", texte: "HTTPS, jetons CSRF, gestion des sessions." }
  - { titre: "Recette et documentation", texte: "Contrôles listés et documentés dans le README." }
resultats:
  legende: "Recette du webmail"
  colonnes: ["Recette", "Résultat", "Source et date"]
  lignes:
    - ["UID et dossiers, MIME, brouillons", "Réussi", "README, 17 octobre 2026"]
    - ["CSRF, TLS, suppression ciblée", "Réussi", "README, 17 octobre 2026"]
    - ["Total", "28 contrôles sur 28", "Recette non rejouée depuis"]
  note: "Badge « Recette documentée » : les tests sont décrits dans la documentation, mais n’ont pas été rejoués récemment."
limites: "Déploiement décrit mais pas automatisé. Recette non rejouée depuis le 17 octobre 2026."
exploitation: "Une messagerie se supervise : journaux de Postfix et de Dovecot, files d’attente, échecs d’authentification. Ce sont des signaux qu’un modèle peut apprendre à surveiller."
appris:
  - "Faire dialoguer une application avec des services système"
  - "Sécuriser une application web (TLS, CSRF)"
  - "Documenter une recette"
liens:
  - { texte: "Dépôt GitHub", href: "https://github.com/maheryfreddy-telecom", public: false }
  - { texte: "README et recette", href: "https://github.com/maheryfreddy-telecom", public: false }
---
