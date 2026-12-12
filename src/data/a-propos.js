// Textes de la page À propos (cahier v3, 7.2, textes validés ; allègement D49).
// Une information qui attend une réponse de Freddy n’est pas écrite ici (règle 4.1) :
// bac A2 (A25), années à l’IT Club (A33), statut du M1 (A18), année TECHLAB-ODOO (A32), Java.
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
  'J’ai commencé par les télécommunications, à distance, au CNTEMAD. Apprendre avec des supports à distance m’a appris à travailler en autonomie.',
  'Pour mieux comprendre les bases théoriques, je me suis inscrit en mathématiques à l’Université d’Antananarivo. J’ai ensuite rejoint la formation MISA (Mathématiques, informatique et statistique appliquées), où j’ai étudié l’informatique et la statistique appliquée, puis le machine learning, l’apprentissage profond et les systèmes multi-agents. J’y ai aussi développé des applications complètes : le back-end en PHP, avec des bases relationnelles et non relationnelles (MariaDB, MongoDB), le web en HTML, CSS et JavaScript, et tous mes travaux d’intelligence artificielle en Python. J’ai également installé et configuré des services Linux : messagerie, DNS, annuaire Samba AD.',
  'Aujourd’hui, je relie ces deux mondes. Mon domaine reste celui des télécoms : je veux y développer des solutions qui résolvent leurs problèmes grâce à mes connaissances en informatique.',
];

export const motivation =
  'Les réseaux produisent des données en continu : journaux, mesures, alarmes. Je veux les mettre au travail pour les équipes qui les exploitent.';

// Frise à deux pistes, triée par année de début (l’ordre d’affichage sous 64 rem).
export const parcours = [
  {
    piste: 'telecoms',
    repere: '2018',
    titre: 'Baccalauréat série C',
    lieu: 'Lycée Andrianampoinimerina, Sabotsy Namehana',
    pastille: { texte: 'Obtenu', variante: 'obtenu' },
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
    detail: 'Trois mois, du 7 septembre au 7 décembre : maintenance et surveillance du réseau, étude de la téléphonie sur IP.',
  },
  {
    piste: 'telecoms',
    repere: '2022',
    titre: 'Licence en télécommunication',
    lieu: 'CNTEMAD, formation à distance',
    detail: 'Parcours Génie des réseaux et transmissions.',
    pastille: { texte: 'Obtenue', variante: 'obtenu' },
  },
  {
    piste: 'telecoms',
    repere: 'Depuis 2023',
    titre: 'Master 2 en télécommunication',
    lieu: 'CNTEMAD',
    detail: 'Mémoire de fin d’études en cours de finalisation.',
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
    detail: 'Responsable du réseau dans l’enceinte de MISA. La connexion était lente, car les points d’accès saturaient. J’ai dirigé leur remplacement avec les étudiants : trois points d’accès fixés au mur, câblage RJ45, DHCP et deux routeurs. J’ai ensuite assuré la surveillance et le dépannage, y compris chez les enseignants.',
  },
  {
    piste: 'universite',
    repere: '2024-2026',
    titre: 'Master MISA (M1, puis M2)',
    lieu: 'Mathématiques, informatique et statistique appliquées · Université d’Antananarivo',
    detail: 'Algorithmique, systèmes multi-agents, machine learning, apprentissage profond ; back-end en PHP, bases de données, IA en Python, administration Linux. Cours terminés.',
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
    texte: 'Adressage IP, routage statique, OSPF multi-zones, Huawei eNSP ; Wi-Fi (points d’accès), DHCP, câblage RJ45',
    preuves: [
      { texte: 'Réseau OSPF de 25 routeurs', projet: 'reseau-ospf' },
      { texte: 'Accès à Internet de la formation MISA', href: '/a-propos.html#parcours' },
    ],
  },
  {
    icone: 'serveur',
    titre: 'Systèmes et services',
    texte: 'Linux (Debian) : installation et configuration de services ; Apache, Dovecot, Postfix, BIND9, PAM, TLS ; annuaire Samba AD (DNS, Kerberos, LDAPS) ; Docker Compose',
    preuves: [{ texte: 'Webmail sur une messagerie Linux', projet: 'webmail' }, autresTravaux],
  },
  {
    icone: 'ia',
    titre: 'Données et IA',
    texte: 'Python, scikit-learn, XGBoost ; classes déséquilibrées ; validation sans fuite de données ; PyTorch (cours d’apprentissage profond)',
    preuves: [{ texte: 'Churn télécom', projet: 'churn-telecom' }, autresTravaux],
  },
  {
    icone: 'statistique',
    titre: 'Statistique appliquée',
    texte: 'Analyse exploratoire, tests statistiques, classes déséquilibrées ; régressions, SVM et k plus proches voisins programmés pas à pas',
    preuves: [{ texte: 'Churn télécom', projet: 'churn-telecom' }, autresTravaux],
  },
  {
    icone: 'code',
    titre: 'Développement back-end',
    texte: 'PHP et Python, mes langages principaux : PHP pour un back-end complet (routes, sessions, authentification, protection CSRF), Python pour l’IA et le traitement des données ; côté web : HTML, CSS, JavaScript (Node.js, Express) ; aussi C++ (Arduino)',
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
    texte: 'Relationnelles : MariaDB, SQL, SQLite (schémas, index, requêtes) ; non relationnelles : MongoDB, Redis, Cassandra. Utile pour stocker et interroger journaux, mesures et alarmes réseau',
    preuves: [{ texte: 'Webmail (SQLite)', projet: 'webmail' }, autresTravaux],
  },
  {
    icone: 'graphe',
    titre: 'Algorithmique et IA symbolique',
    texte: 'Satisfaction de contraintes (backtracking, AC-3), bin packing, systèmes multi-agents (MaDKit)',
    preuves: [autresTravaux],
  },
];

export const outils = 'Outils : Git, GitHub, LaTeX · Électronique : Arduino, capteurs, liaison série (purificateur d’air) · Permis de conduire A et B';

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
      { texte: 'fuite de données trouvée et corrigée (churn)', projet: 'churn-telecom' },
      { texte: 'tests du site', projet: 'ce-portfolio' },
    ],
  },
  {
    titre: 'Documenter',
    texte: 'Laisser une trace lisible : README, rapport, limites, décisions datées.',
    preuves: [
      { texte: 'Pages projet', page: 'projets' },
      { texte: 'dépôts', profil: 'GitHub' },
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
        intitule: 'Master MISA, 2e année',
        lieu: 'Université d’Antananarivo',
        annees: '2025-2026',
        pastille: { texte: 'Cours terminés · stage à réaliser', variante: 'en-cours' },
      },
      {
        intitule: 'Master 2 en télécommunication',
        lieu: 'CNTEMAD, formation à distance',
        annees: 'depuis 2023',
        pastille: { texte: 'Mémoire en cours', variante: 'en-cours' },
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
        annees: '2022',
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
      { intitule: 'Master MISA, 1re année', lieu: 'Université d’Antananarivo', annees: '2024-2025' },
      {
        intitule: 'L1 et L2 de mathématiques et informatique',
        lieu: 'Faculté des Sciences, Université d’Antananarivo',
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
        detail: 'Réhabilitation de l’accès à Internet, saturé : 3 nouveaux points d’accès fixés au mur, câblage RJ45, DHCP, 2 routeurs ; puis surveillance et dépannage, en L3 et M1.',
      },
      {
        intitule: 'Stage d’administration réseau',
        lieu: 'Télévision Malagasy (ORTM), service informatique',
        annees: 'sept.-déc. 2021',
        detail: 'Maintenance et surveillance du réseau ; étude et modélisation de la téléphonie sur IP.',
      },
    ],
  },
  {
    groupe: 'Attestations',
    lignes: [
      { intitule: 'Participation au Science Hack Day Antananarivo, 9e édition', lieu: 'CIDST', annees: '2023' },
      { intitule: 'Stage d’administration réseau', lieu: 'ORTM', annees: '2021' },
      { intitule: 'Session TECHLAB-ODOO', lieu: 'etech consulting' },
    ],
  },
];

// Attestations : seule partie de la liste des formations absente de la frise (J22).
export const attestations = [
  { intitule: 'Participation au Science Hack Day Antananarivo, 9e édition', lieu: 'CIDST', annees: '2023' },
  { intitule: 'Stage d’administration réseau', lieu: 'ORTM', annees: '2021' },
  { intitule: 'Session TECHLAB-ODOO', lieu: 'etech consulting' },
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
      texte: 'Virtualisation des réseaux, edge computing, cloud : les directions qui m’intéressent pour la suite. En dehors du travail : musique, chant dans la chorale de la LaMP, footing.',
    },
    {
      icone: 'diplome',
      titre: 'Comment j’apprends',
      texte: 'Je transforme mes cours en notes structurées : modèle OSI, sécurité informatique, systèmes multi-agents.',
    },
  ],
};
