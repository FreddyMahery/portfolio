// Textes de la page Stage (cahier v3, 7.3, textes validés ; déroulé proposé en D38, accepté le 5 décembre 2026,
// à accorder avec le règlement du stage MISA).
import { debutStage } from './site.js';

export const fiche = [
  { etiquette: 'Type', valeur: 'Stage de fin d’études de Master 2 MISA' },
  { etiquette: 'Domaines', valeur: 'Réseaux, télécommunications, systèmes' },
  { etiquette: 'Encadrement', valeur: 'Entreprise et formation MISA' },
  { etiquette: 'Lieu', valeur: 'Antananarivo, Madagascar' },
  { etiquette: 'Début et durée', valeur: `Dès ${debutStage} · 6 mois au minimum` },
  // Précision de Freddy, 15 décembre 2026 : préparation hors des heures de stage, une journée d’absence le jour de la soutenance.
  { etiquette: 'Disponibilité', valeur: 'Temps plein. Mon mémoire télécom est déjà rédigé : une seule journée d’absence à prévoir, pour la soutenance (date à fixer)' },
];

export const methode = [
  { titre: 'Observer l’existant', texte: 'Comprendre le réseau, les outils et les habitudes de l’équipe.' },
  { titre: 'Classer les problèmes', texte: 'Selon leur impact et les données disponibles.' },
  { titre: 'Comparer des solutions', texte: 'Avec et sans IA, en partant d’une référence simple.' },
  { titre: 'Formuler le sujet', texte: 'Avec l’entreprise et l’encadrant MISA.' },
  { titre: 'Réaliser et évaluer', texte: 'Mesurer le gain réel et écrire les limites.' },
];

export const exemples = [
  { icone: 'alarme', titre: 'Réduire le bruit des alarmes', texte: 'Regrouper et corréler les alarmes d’un centre de supervision.' },
  { icone: 'anomalie', titre: 'Détecter des anomalies', texte: 'Sur les indicateurs du réseau : trafic, erreurs, disponibilité.' },
  { icone: 'statistique', titre: 'Prévoir la charge', texte: 'Anticiper l’occupation des liens pour planifier la capacité.' },
  { icone: 'serveur', titre: 'Assistant documentaire', texte: 'Retrouver vite une procédure dans la documentation interne.' },
  { icone: 'antenne', titre: 'Prédire les pannes de sites', texte: 'Repérer les sites à risque à partir de leur historique.' },
];

export const niveaux = [
  { niveau: 'Niveau 1', titre: 'Données réelles anonymisées' },
  { niveau: 'Niveau 2', titre: 'Données agrégées' },
  { niveau: 'Niveau 3', titre: 'Banc d’essai simulé' },
];

export const deroule = {
  colonnes: ['Période (indicative)', 'Travail', 'Livrable'],
  lignes: [
    ['Mois 1', 'Observer l’existant, classer les problèmes, obtenir l’accès aux données', 'Note de cadrage validée par l’entreprise et l’encadrant'],
    ['Mois 2', 'Préparer les données, construire une référence simple', 'Jeu de données documenté ; référence mesurée'],
    ['Mois 3 et 4', 'Concevoir et tester la solution, avec et sans IA', 'Prototype et résultats intermédiaires'],
    ['Mois 5', 'Évaluer sur des cas réels, mesurer le gain, écrire les limites', 'Rapport d’évaluation'],
    ['Mois 6', 'Documenter, transmettre, rédiger le mémoire', 'Mémoire, documentation et passation à l’équipe'],
  ],
};

export const apports = [
  {
    nom: 'Réseaux',
    texte: 'Routage statique et OSPF, adressage IP, simulation sous Huawei eNSP, supervision Zabbix (SNMP, syslog) ; stage à la Télévision Malagasy (ORTM, 2021) : maintenance du réseau et du parc, maquette de téléphonie sur IP avec Asterisk ; administrateur réseau de la promotion MISA 2026 (2023-2025), environ 24 étudiants et d’autres classes : réhabilitation de l’accès à Internet dans trois salles, surveillance et dépannage',
  },
  { nom: 'Données et IA', texte: 'Préparation des données, modèles de classification (scikit-learn, XGBoost), validation sur des données jamais vues ; détection d’anomalies sur des mesures réseau' },
  { nom: 'Systèmes', texte: 'Services Linux installés et configurés : Apache, messagerie Dovecot et Postfix, DNS BIND9, annuaire Samba AD, Docker' },
  { nom: 'Développement', texte: 'Back-end complet en PHP, IA et données en Python, interfaces web en HTML, CSS et JavaScript : de quoi construire un outil de supervision de bout en bout' },
  { nom: 'Bases de données', texte: 'Relationnelles (MariaDB, SQL) et non relationnelles (MongoDB, Redis, Cassandra) pour stocker journaux et mesures' },
  { nom: 'Méthode', texte: 'Partir d’une référence simple, valider chaque étape, écrire les limites' },
  { nom: 'Documentation', texte: 'Rapports, README, schémas d’architecture' },
];
