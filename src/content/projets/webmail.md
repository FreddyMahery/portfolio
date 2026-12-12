---
# Publié le 11 décembre 2026 : version 1.4.1 du 9 décembre 2026, intégration continue réussie ce jour-là
# (tests unitaires, style, audit des dépendances et recette d’intégration de 51 contrôles).
ordre: 2
publie: true
couche: 3
domaine: "Systèmes et services"
nomCourt: "Webmail"
titre: "Webmail sur une messagerie Postfix et Dovecot"
titreCarte: "Webmail sur une messagerie Linux"
titreNav: "Webmail sur une messagerie Linux"
titreOnglet: "Webmail sur messagerie Linux"
description: "Webmail en PHP pour un serveur Postfix et Dovecot : TLS vérifié, CSP stricte, recette automatisée de 51 contrôles sur une messagerie jetable."
surtitre: "Couche Systèmes et services"
resume: "Un webmail complet en PHP pour une messagerie Linux : lecture en IMAPS chez Dovecot, envoi en SMTP 587 avec STARTTLS par Postfix, brouillons, pièces jointes, conversations et carnet d’adresses. Une recette automatisée de 51 contrôles le teste à chaque modification contre de vrais serveurs Postfix et Dovecot jetables."
phrase: "Lire et envoyer des courriels via Dovecot et Postfix, avec une recette de 51 contrôles."
technique: ["PHP 8.2", "Postfix", "Dovecot", "Docker"]
etiquettes:
  pilier: "Système"
  techniques: ["PHP", "Postfix et Dovecot", "Docker"]
preuve:
  type: "teste"
  date: "2026-12-09"
  captures: ["/img/projets/webmail-lecture.webp", "/img/projets/webmail-conversations.webp", "/img/projets/webmail-mobile.webp"]
fiche:
  - { etiquette: "Année", valeur: "2024-2025, repris et publié en 2026" }
  - { etiquette: "Contexte", valeur: "Master 1 MISA, Université d’Antananarivo" }
  - { etiquette: "Équipe", valeur: "Projet individuel" }
  - { etiquette: "Code", valeur: "PHP 8.2 et 8.3 (Twig), licence MIT, intégration continue GitHub Actions" }
  - { etiquette: "Version", valeur: "1.4.1, du 9 décembre 2026" }
chiffres:
  - { valeur: "51", libelle: "contrôles de recette automatisés", source: "tests/integration/run.py, intégration continue du 9 décembre 2026" }
  - { valeur: "114", libelle: "tests unitaires", source: "Journal des modifications, version 1.4.1" }
  - { valeur: "2", libelle: "versions de PHP testées (8.2 et 8.3)", source: ".github/workflows/ci.yml" }
probleme: "Donner un accès web à une messagerie installée sur des serveurs Linux sans affaiblir sa sécurité : certificats vérifiés pour IMAP et SMTP, protection contre les requêtes forgées et l’injection de code, mots de passe jamais stockés en clair. Et le prouver par des tests rejouables, pas seulement par une démonstration."
role: "Projet individuel : architecture, code PHP et JavaScript, intégration avec Postfix et Dovecot, recette automatisée, démonstration Docker et documentation."
architecture:
  forme: "branches"
  boites:
    - { titre: "Navigateur", detail: "HTTPS" }
    - { titre: "WebMail (PHP, Twig)", detail: "Apache ou serveur PHP" }
  branches:
    - { titre: "Dovecot", detail: "IMAPS 993 · lecture" }
    - { titre: "Postfix", detail: "SMTP 587 et STARTTLS · envoi" }
  autour: "Autour : SQLite pour les préférences, jamais de mot de passe ; au laboratoire, DNS BIND9 et comptes Linux (PAM)."
  legende: "Le navigateur ne parle qu’au webmail ; le webmail lit les messages chez Dovecot et les envoie par Postfix. Les messages restent sur le serveur IMAP."
demarche:
  - { titre: "Messagerie du laboratoire", texte: "BIND9 pour les noms et le MX, Postfix, Dovecot, comptes Linux en Maildir." }
  - { titre: "Lecture IMAP", texte: "Messages MIME imbriqués, dossiers spéciaux découverts par IMAP, actions ciblées par UID." }
  - { titre: "Envoi et brouillons", texte: "Copie dans Envoyés, brouillons sur le serveur, réponses avec en-têtes de fil, transferts avec pièces jointes." }
  - { titre: "Sécurité", texte: "TLS vérifié, jetons CSRF, CSP stricte sans script intégré, session chiffrée (AES-256-GCM), HTML reçu assaini, connexions limitées." }
  - { titre: "Recette automatisée", texte: "Postfix et Dovecot jetables dans Docker, 51 contrôles, relancés par l’intégration continue." }
  - { titre: "Accessibilité", texte: "Utilisable au clavier, contraste AA en clair et en sombre, de 360 px au grand écran." }
resultats:
  legende: "Intégration continue du 9 décembre 2026 (version 1.4.1)"
  colonnes: ["Contrôle", "Résultat", "Outil"]
  lignes:
    - ["Recette d’intégration : TLS, connexion, envoi, brouillons, CSRF, HTML hostile, CSP…", "51 contrôles réussis", "Postfix et Dovecot jetables (Docker)"]
    - ["Tests unitaires", "114 tests réussis, PHP 8.2 et 8.3", "PHPUnit 10"]
    - ["Style du code", "Conforme", "PHP_CodeSniffer (PSR-12)"]
    - ["Failles connues des dépendances", "Aucune signalée", "composer audit"]
  note: "La recette ne valide ni un autre serveur mail, ni Apache HTTPS en production, ni la délivrabilité sur Internet."
captures:
  - { image: "/img/projets/webmail-lecture.webp", largeur: 1200, hauteur: 750, alt: "Webmail en trois colonnes : dossiers, liste des messages et lecture d’un message avec pièce jointe.", legende: "Lecture d’un message, compte de démonstration (9 décembre 2026)." }
  - { image: "/img/projets/webmail-conversations.webp", largeur: 1200, hauteur: 750, alt: "Liste de messages regroupés en conversations, avec un fil déplié à la lecture.", legende: "Conversations groupées et fil dépliable (version 1.3)." }
  - { image: "/img/projets/webmail-mobile.webp", largeur: 1200, hauteur: 610, alt: "Quatre écrans de téléphone : liste, menu des dossiers, lecture et paramètres.", legende: "Sur téléphone : liste, dossiers, lecture et paramètres." }
limites: "Testé contre une messagerie jetable et le serveur du laboratoire, pas en production. Pas de double authentification. L’extension IMAP de PHP, retirée du cœur de PHP 8.4, devra être remplacée. Conversations regroupées par le webmail, pas encore par le serveur IMAP."
exploitation: "Une messagerie se supervise : journaux de Postfix et de Dovecot, files d’attente, échecs d’authentification. Ce sont des signaux qu’un modèle peut apprendre à surveiller."
appris:
  - "Faire dialoguer une application avec des services système (IMAP, SMTP, TLS)"
  - "Sécuriser une application web sans la rendre pénible à utiliser"
  - "Une recette automatisée vaut mieux qu’une démonstration"
liens:
  - { texte: "Dépôt GitHub", href: "https://github.com/FreddyMahery/web-mail-freddy", public: true }
  - { texte: "Recette et tests", href: "https://github.com/FreddyMahery/web-mail-freddy#tests", public: true }
  - { texte: "Construire le serveur mail du laboratoire", href: "https://github.com/FreddyMahery/web-mail-freddy/blob/main/docs/serveur-mail.md", public: true }
---
