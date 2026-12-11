// Informations communes à tout le site : une seule source pour le menu, le pied de page et les pages.
import { existsSync } from 'node:fs';

const cheminCv = '/cv/CV_Freddy_MAHERY_NOMENA.pdf';

export const nom = 'Freddy MAHERY NOMENA';
export const prenom = 'Freddy';
export const accroche = 'L’informatique et l’IA au service des télécommunications.';
export const ville = 'Antananarivo, Madagascar';

// Passer à false quand le stage est trouvé (cahier, 20.3).
export const rechercheStage = true;

// Début du stage : une seule valeur pour l’accueil, Stage, À propos et Contact (D53).
// À mettre à jour en janvier 2027 si la date change.
export const debutStage = 'décembre 2026 ou janvier 2027';

// Adresse de contact : lue dans le fichier .env (ou dans Netlify), jamais écrite dans le code.
// import.meta.env n’existe que dans Astro : outils/cv.mjs lit aussi ce fichier, sous Node.
export const courriel = import.meta.env?.COURRIEL_CONTACT ?? process.env.COURRIEL_CONTACT ?? '';

// Contexte de construction fourni par Netlify : production, deploy-preview ou branch-deploy.
// Sur le poste de travail, il n’est pas défini.
export const contexte = import.meta.env?.CONTEXT ?? process.env.CONTEXT ?? 'local';
export const enProduction = contexte === 'production';

// S09 (AUTO-10) : sans adresse de contact, la construction de production échoue.
if (enProduction && !courriel) {
  throw new Error('COURRIEL_CONTACT est vide : la construction de production est arrêtée (S09).');
}

// Le lien vers le CV apparaît dès que le PDF est déposé dans public/cv/.
export const cv = {
  chemin: cheminCv,
  disponible: existsSync(`${process.cwd()}/public${cheminCv}`),
};

export const menu = [
  { cle: 'projets', href: '/projets.html', texte: 'Projets' },
  { cle: 'stage', href: '/stage.html', texte: 'Stage' },
  { cle: 'a-propos', href: '/a-propos.html', texte: 'À propos' },
  { cle: 'contact', href: '/contact.html', texte: 'Contact' },
];

// Passer « publie » à true seulement quand le profil est prêt à être vu.
export const profils = [
  {
    nom: 'LinkedIn',
    texte: 'freddy-mahery-nomena',
    href: 'https://www.linkedin.com/in/freddy-mahery-nomena-a6218a2b3/',
    publie: false,
  },
  {
    nom: 'GitHub',
    texte: 'FreddyMahery',
    href: 'https://github.com/FreddyMahery',
    publie: true,
  },
];

// Page « Mentions légales et confidentialité » (cahier v3, 7.13) :
// - miseAJour : date du dernier changement du texte ;
// - doubleAuthentification : passer à true seulement quand l’accès à Netlify et à la messagerie
//   est réellement protégé par une double authentification (SEC-05) ;
// - gsap : true dès que les animations GSAP sont en place (crédit de licence).
export const confidentialite = { miseAJour: '2026-12-07', doubleAuthentification: false, gsap: true };
