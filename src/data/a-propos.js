// Textes de la page À propos (cahier v3, 7.2, textes validés ; allègement D49).
// Une information qui attend une réponse de Freddy n’est pas écrite ici (règle 4.1) :
// bac A2 (A25), années à l’IT Club (A33), statut du M1 (A18), Java.
// 13 déc. 2026 : TECHLAB-ODOO et « Comment j’apprends » retirés, page allégée, deux masters expliqués (revue recruteur).
// C05 tranché le 12 déc. 2026 : PHP (back-end) et Python (IA) langages principaux ; MariaDB, MongoDB, Redis, Cassandra dans les dépôts privés.
import { debutStage } from './site.js';


export const fiche = [
  { etiquette: 'Basé à', valeur: 'Antananarivo, Madagascar' },
  { etiquette: 'Formation', valeur: 'Master 2 MISA (Mathématiques, informatique et statistique appliquées), Université d’Antananarivo, promotion 2026' },
  { etiquette: 'Domaines', valeur: 'Télécoms, réseaux, systèmes, développement back-end, données et IA' },
  // D50 (A40, 5 décembre) : texte validé, sans « niveau déclaré » (pratique courante, aucun certificat n’est cité).
  { etiquette: 'Langues', valeur: 'Malagasy (langue maternelle), français (B2), anglais (B1)' },
  { etiquette: 'Permis de conduire', valeur: 'Catégories A et B' },
  { etiquette: 'Recherche', valeur: `Un stage de fin d’études de 6 mois au minimum, dès ${debutStage}` },
];

export const histoire = [
  'Mon parcours a commencé dans les télécommunications, au CNTEMAD, avec une licence en télécommunication, parcours Génie des réseaux et transmissions, et un stage d’administration réseau à la Télévision Malagasy. J’y ai ensuite suivi un master 2, dont le mémoire est en relecture avant la soutenance.',
  'Pour acquérir des bases solides de raisonnement et de rigueur, j’ai étudié les mathématiques à l’Université d’Antananarivo. J’ai ensuite rejoint la formation MISA (Mathématiques, informatique et statistique appliquées), où j’ai appris à programmer, à analyser des données et à construire des modèles d’intelligence artificielle. Les cours du master 2 MISA sont terminés ; il reste le stage.',
  'Face à un problème, je privilégie une approche méthodique : comprendre la situation en profondeur, étudier les solutions existantes, puis proposer la solution la plus adaptée, la valider par des tests et l’améliorer en continu.',
];

export const motivation =
  'Les appareils connectés se multiplient et les réseaux deviennent plus difficiles à surveiller. L’intelligence artificielle permet de les analyser en continu, de détecter les pannes plus tôt et d’anticiper la charge. Je veux mettre mes compétences au service d’une équipe télécom pour y contribuer.';

// Frise à deux pistes, triée par année de début (l’ordre d’affichage sous 64 rem). Dates du CNTEMAD confirmées par Freddy le 16 décembre 2026.
export const parcours = [
  {
    // Point de départ commun aux deux pistes (ni CNTEMAD ni université) : pleine largeur, sans étiquette de piste.
    piste: 'les-deux',
    repere: '2018',
    titre: 'Baccalauréat série C',
    lieu: 'Lycée Andrianampoinimerina, Sabotsy Namehana',
    pastille: { texte: 'Obtenu', variante: 'obtenu' },
  },
  {
    piste: 'telecoms',
    repere: '2018-2021',
    titre: 'Licence en télécommunication',
    lieu: 'CNTEMAD, formation à distance',
    detail: 'Parcours Génie des réseaux et transmissions. Diplôme délivré en 2022.',
    pastille: { texte: 'Obtenue', variante: 'obtenu' },
  },
  {
    piste: 'universite',
    repere: '2021-2023',
    titre: 'Mathématiques et informatique (L1, L2)',
    lieu: 'Faculté des Sciences, Université d’Antananarivo',
    detail: 'Pour renforcer mes bases théoriques.',
  },
  {
    piste: 'telecoms',
    repere: '2021',
    titre: 'Stage d’administration réseau',
    lieu: 'Télévision Malagasy (ORTM), service informatique',
    // Rapport de stage « Mise en place d’une plate-forme VoIP au sein de l’ORTM » (2021). Ni adresse IP, ni nom de réseau,
    // ni faiblesse de l’entreprise ici ; la plate-forme est une maquette testée, pas une mise en service.
    detail: 'Trois mois de maintenance : une soixantaine de machines et leur réseau. Projet : une maquette de téléphonie sur IP avec Asterisk, appels testés sur ordinateur et smartphones.',
  },
  {
    piste: 'telecoms',
    repere: '2021-2023',
    titre: 'Master 2 en télécommunication',
    lieu: 'CNTEMAD',
    detail: 'Cours de 2021 à 2023. Mémoire commencé en 2024, remis à l’encadreur, en relecture ; soutenance à venir.',
  },
  {
    piste: 'universite',
    repere: '2023-2024',
    titre: 'Licence MISA',
    // Intitulé exact du diplôme (repris de la liste des formations, J22)
    lieu: 'Mention Informatique et technologie, parcours Mathématiques, informatique et statistique appliquées · Université d’Antananarivo',
    detail: 'Admission après entretien. Programmation, systèmes, statistique.',
    pastille: { texte: 'Obtenue', variante: 'obtenu' },
  },
  {
    // Déclaré par Freddy le 11 décembre 2026 ; pas de document : à confirmer en entretien.
    piste: 'universite',
    repere: '2023-2025',
    titre: 'Administrateur réseau de la promotion MISA 2026',
    lieu: 'Formation MISA, Université d’Antananarivo (L3, puis M1)',
    detail: 'Réseau partagé par environ 24 étudiants et d’autres classes. J’ai dirigé le remplacement des points d’accès saturés, puis assuré la surveillance et le dépannage.',
  },
  {
    piste: 'universite',
    repere: '2024-2026',
    titre: 'Master MISA (M1, puis M2)',
    lieu: 'Mathématiques, informatique et statistique appliquées · Université d’Antananarivo',
    detail: 'Apprentissage automatique, apprentissage profond, systèmes multi-agents ; PHP, bases de données, administration Linux. Cours terminés.',
  },
  {
    piste: 'les-deux',
    repere: 'Prochaine étape',
    titre: 'Stage de fin d’études',
    lieu: 'Réseaux, télécoms ou systèmes',
    detail: 'IA appliquée à la supervision et à l’exploitation des réseaux, ou un sujet proposé par l’entreprise.',
    finale: true,
  },
];

// Preuves : « projet » = identifiant d’un projet (lien seulement s’il est publié) ;
// « href » = page toujours présente.
const autresTravaux = { texte: 'Autres travaux', href: '/projets.html#autres-travaux' };

export const competences = [
  {
    icone: 'reseau',
    titre: 'Réseaux',
    texte: 'Adressage IP, routage statique, OSPF multi-zones, Huawei eNSP ; supervision Zabbix, SNMP, syslog ; téléphonie sur IP (Asterisk, SIP) ; Wi-Fi (points d’accès), DHCP, câblage RJ45',
    preuves: [
      { texte: 'Réseau OSPF de 25 routeurs', projet: 'reseau-ospf' },
      { texte: 'Supervision Zabbix et pannes', projet: 'supervision-ensp' },
      { texte: 'Stage à l’ORTM et réseau de la formation MISA', href: '/a-propos.html#parcours' },
    ],
  },
  {
    icone: 'serveur',
    titre: 'Systèmes et services',
    texte: 'Linux (Debian) : Apache, Postfix, Dovecot, BIND9, TLS, Samba AD ; Docker Compose',
    preuves: [{ texte: 'Webmail sur une messagerie Linux', projet: 'webmail' }, autresTravaux],
  },
  {
    icone: 'ia',
    titre: 'Données, statistique et IA',
    texte: 'Python, scikit-learn, XGBoost, PyTorch ; statistique appliquée, classes déséquilibrées, détection d’anomalies, validation croisée stricte',
    preuves: [
      { texte: 'Churn télécom', projet: 'churn-telecom' },
      { texte: 'Détection de pannes réseau', projet: 'supervision-ensp' },
      autresTravaux,
    ],
  },
  {
    icone: 'code',
    titre: 'Développement back-end et web',
    texte: 'PHP (back-end complet) et Python (IA, données) ; HTML, CSS, JavaScript, Node.js ; C++ (Arduino)',
    preuves: [
      { texte: 'Webmail', projet: 'webmail' },
      { texte: 'Churn télécom', projet: 'churn-telecom' },
      { texte: 'Purificateur d’air', projet: 'photobioreacteur' },
      autresTravaux,
    ],
  },
  {
    icone: 'base',
    titre: 'Bases de données',
    texte: 'MariaDB, SQLite, SQL ; MongoDB, Redis, Cassandra',
    preuves: [{ texte: 'Webmail (SQLite)', projet: 'webmail' }, autresTravaux],
  },
];

export const outils = 'Outils : Git, GitHub, LaTeX · Électronique : Arduino, capteurs, liaison série (purificateur d’air)';

// Comment je mène un projet (D38) : une étape n’apparaît que si l’une de ses preuves est publiée.
export const methode = [
  {
    titre: 'Cadrer',
    texte: 'Comprendre le besoin et écrire ce qui est attendu avant de produire.',
    preuves: [{ texte: 'Cahier des charges de ce site (« Ce portfolio »)', projet: 'ce-portfolio' }],
  },
  {
    titre: 'Concevoir',
    texte: 'Dessiner l’architecture et le plan avant d’écrire le code ou la configuration.',
    preuves: [
      { texte: 'Plan d’adressage par zone (OSPF)', projet: 'reseau-ospf' },
      { texte: 'architecture du webmail', projet: 'webmail' },
    ],
  },
  {
    titre: 'Avancer par étapes',
    texte: 'Du simple au complet, en vérifiant à chaque palier.',
    preuves: [
      { texte: '2 routeurs, puis 3, puis 25 (OSPF)', projet: 'reseau-ospf' },
      { texte: 'une page du site à la fois', projet: 'ce-portfolio' },
    ],
  },
  {
    titre: 'Vérifier',
    texte: 'Comparer à une référence simple et écrire les tests.',
    preuves: [
      { texte: 'Recette automatisée de 51 contrôles (webmail)', projet: 'webmail' },
      { texte: 'validation croisée stricte et test mis de côté (churn)', projet: 'churn-telecom' },
      { texte: 'tests du site', projet: 'ce-portfolio' },
    ],
  },
];

// Formations, expérience et attestations, groupées : source du CV (outils/cv.mjs). Sur le site, la frise du parcours
// porte ces informations (J22, 5 décembre 2026). Aucune mention d’examen (D33).
export const formations = [
  {
    groupe: 'En cours',
    lignes: [
      {
        intitule: 'Master MISA (M1 et M2)',
        lieu: 'Université d’Antananarivo',
        annees: '2024-2026',
        pastille: { texte: 'Cours terminés · stage à réaliser', variante: 'en-cours' },
        detail: 'Mathématiques, informatique et statistique appliquées ; apprentissage automatique, Linux.',
      },
      {
        intitule: 'Master 2 en télécommunication',
        lieu: 'CNTEMAD, formation à distance',
        annees: '2021-2023',
        pastille: { texte: 'Mémoire en relecture, soutenance à venir', variante: 'en-cours' },
      },
    ],
  },
  {
    groupe: 'Diplômes',
    lignes: [
      {
        intitule: 'Licence, mention Informatique et technologie, parcours Mathématiques, informatique et statistique appliquées',
        lieu: 'Université d’Antananarivo',
        annees: '2023-2024',
        pastille: { texte: 'Obtenue', variante: 'obtenu' },
      },
      {
        intitule: 'Licence en télécommunication, parcours Génie des réseaux et transmissions',
        lieu: 'CNTEMAD',
        annees: '2018-2021',
        pastille: { texte: 'Obtenue', variante: 'obtenu' },
      },
      {
        intitule: 'Baccalauréat série C',
        lieu: 'Lycée Andrianampoinimerina, Sabotsy Namehana',
        annees: '2018',
        pastille: { texte: 'Obtenu', variante: 'obtenu' },
      },
    ],
  },
  {
    groupe: 'Études',
    lignes: [
      {
        intitule: 'L1 et L2 de mathématiques et informatique',
        lieu: 'Université d’Antananarivo',
        annees: '2021-2023',
      },
    ],
  },
  {
    groupe: 'Expérience',
    lignes: [
      {
        intitule: 'Administrateur réseau de la promotion MISA 2026',
        lieu: 'Université d’Antananarivo',
        annees: '2023-2025',
        detail: 'Environ 24 étudiants et d’autres classes : points d’accès remplacés, câblage, dépannage.',
      },
      {
        intitule: 'Stage d’administration réseau',
        lieu: 'Télévision Malagasy (ORTM), service informatique',
        annees: 'septembre à décembre 2021',
        detail: 'Maintenance d’une soixantaine de machines et du réseau ; maquette VoIP avec Asterisk.',
      },
    ],
  },
  {
    groupe: 'Attestations',
    lignes: [
      { intitule: 'Participation au Science Hack Day Antananarivo, 9e édition', lieu: 'CIDST', annees: '2023' },
      { intitule: 'Stage d’administration réseau', lieu: 'ORTM', annees: '2021' },
    ],
  },
];

// Attestations : seule partie de la liste des formations absente de la frise (J22).
export const attestations = [
  { intitule: 'Participation au Science Hack Day Antananarivo, 9e édition', lieu: 'CIDST', annees: '2023' },
  { intitule: 'Stage d’administration réseau', lieu: 'ORTM', annees: '2021' },
];

export const horsCours = {
  prix: {
    titre: '2e prix au Science Hack Day Antananarivo 2023',
    texte: '9e édition, du 8 au 10 septembre 2023. Purificateur d’air à cyanobactéries, en équipe de 4 : j’ai réalisé la maquette, l’électronique, le code Arduino, le serveur et le tableau de bord.',
  },
  cartes: [
    {
      icone: 'puce',
      titre: 'Engagement',
      texte: 'IT Club Madagascar : c’est là que j’ai appris Arduino et que nous avons préparé le Science Hack Day 2023.',
    },
    {
      icone: 'antenne',
      titre: 'Centres d’intérêt',
      texte: 'Virtualisation des réseaux, edge computing, cloud. En dehors du travail : chant en chorale (LaMP), footing.',
    },
  ],
};
