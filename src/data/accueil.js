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

export const noeuds = [
  { icone: 'antenne', titre: 'Télécommunications', texte: 'Mon point de départ et mon domaine' },
  { icone: 'code', titre: 'Informatique et statistique', texte: 'Programmer, administrer, analyser des données' },
  { icone: 'ia', titre: 'IA et machine learning', texte: 'Des outils pour résoudre les problèmes des télécoms' },
];

export const friseCourte = [
  {
    repere: 'Point de départ',
    titre: 'Télécommunications',
    lieu: 'CNTEMAD, formation à distance ; stage à l’ORTM',
    detail: 'Licence en télécommunication (2022) ; stage d’administration réseau à la Télévision Malagasy (2021) ; master 2 en télécommunication, soutenance à venir.',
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
    titre: 'Machine learning et IA',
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
  phrase: 'Licence en Génie des réseaux et transmissions (CNTEMAD, 2022) et stage d’administration réseau à la Télévision Malagasy (ORTM, 2021) ; master télécom en fin de parcours.',
  technique: ['Réseaux et transmission', 'Téléphonie sur IP'],
  lien: { href: '/a-propos.html#parcours', texte: 'Voir mon parcours' },
};
