// Textes de l’accueil (cahier v3, 7.1, textes validés). La page les met en forme.
import { debutStage } from './site.js';

export const ficheStage = [
  { etiquette: 'Type', valeur: 'Stage de fin d’études, Master 2 MISA' },
  { etiquette: 'Domaines', valeur: 'Réseaux, télécommunications, systèmes' },
  { etiquette: 'Thème envisagé', valeur: 'IA appliquée à la supervision et à l’exploitation des réseaux' },
  { etiquette: 'Sujet', valeur: 'Construit avec l’entreprise, à partir de ses problèmes' },
  { etiquette: 'Lieu', valeur: 'Antananarivo, Madagascar' },
  { etiquette: 'Début et durée', valeur: `Dès ${debutStage} · 6 mois au minimum` },
];

// Couverture du site : quatre preuves, lisibles en dix secondes par un recruteur (15 décembre 2026).
export const reperes = [
  { titre: 'Réseau et supervision', texte: '25 routeurs OSPF simulés, suivis par Zabbix, 12 pannes provoquées et analysées', href: '/projets/supervision-ensp.html' },
  { titre: 'Mémoire télécom', texte: 'prévoir la bande passante à réserver sur une dorsale MPLS', href: '/projets/memoire-bande-passante.html' },
  { titre: 'Terrain', texte: 'stage réseau de trois mois à la Télévision Malagasy, puis deux ans à gérer le réseau de ma promotion', href: '/a-propos.html#parcours' },
];

export const noeuds = [
  { icone: 'antenne', titre: 'Télécommunications', texte: 'Mon point de départ et mon domaine' },
  { icone: 'code', titre: 'Informatique et statistique', texte: 'Programmer, administrer, analyser des données' },
  { icone: 'ia', titre: 'IA et apprentissage automatique', texte: 'Des outils pour résoudre les problèmes des télécoms' },
];

export const friseCourte = [
  {
    repere: 'Point de départ',
    titre: 'Télécommunications',
    lieu: 'CNTEMAD, formation à distance ; stage à l’ORTM',
    detail: 'Licence en télécommunication (2018 à 2021) ; stage d’administration réseau et maquette de téléphonie sur IP à la Télévision Malagasy (2021) ; master 2 en télécommunication, soutenance à venir.',
  },
  {
    repere: 'Bases théoriques',
    titre: 'Mathématiques',
    lieu: 'Faculté des Sciences, Université d’Antananarivo',
    detail: 'L1 et L2 de mathématiques et informatique, pour renforcer mes fondations.',
  },
  {
    repere: 'Spécialisation',
    titre: 'Informatique et statistique appliquée',
    lieu: 'MISA, Université d’Antananarivo',
    detail: 'Programmation (PHP, Python), systèmes, bases de données, analyse de données.',
  },
  {
    repere: 'Outils',
    titre: 'Apprentissage automatique et IA',
    lieu: 'Master MISA',
    detail: 'Classification, apprentissage profond, systèmes multi-agents.',
  },
  {
    repere: 'Prochaine étape',
    titre: 'L’IA au service des télécoms',
    lieu: 'Stage de fin d’études',
    detail: 'Réseaux, télécommunications ou systèmes.',
    finale: true,
  },
];

// Couche 1 : la formation, socle du récit (carte sans badge, lien vers le parcours).
export const coucheBase = {
  numero: 1,
  domaine: 'Télécommunications',
  titre: 'Ma base : les télécommunications',
  phrase: 'Licence en télécommunication, parcours Génie des réseaux et transmissions (CNTEMAD, 2018 à 2021) et stage d’administration réseau à la Télévision Malagasy (ORTM, 2021) ; master télécom en fin de parcours.',
  technique: ['Réseaux et transmission', 'Téléphonie sur IP (Asterisk, SIP)'],
  lien: { href: '/a-propos.html#parcours', texte: 'Voir mon parcours' },
};
