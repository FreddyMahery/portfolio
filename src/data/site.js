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

// Numéro WhatsApp (demande de Freddy, 11 décembre 2026) : lu dans .env ou dans Netlify, jamais écrit dans le code,
// au format international, par exemple « +261 34 00 000 00 ». Vide : rien ne s’affiche. Le numéro n’est pas écrit
// en clair sur les pages (règle AUTO du vérificateur) : seul le lien « Écrire sur WhatsApp » le contient.
const numeroWhatsapp = (import.meta.env?.WHATSAPP_CONTACT ?? process.env.WHATSAPP_CONTACT ?? '').trim();
const messageWhatsapp = 'Bonjour Freddy, je vous contacte au sujet d’un stage.';
export const whatsapp = numeroWhatsapp
  ? {
      numero: numeroWhatsapp,
      lien: `https://wa.me/${numeroWhatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(messageWhatsapp)}`,
    }
  : null;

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
    publie: true,
  },
  {
    nom: 'GitHub',
    texte: 'FreddyMahery',
    href: 'https://github.com/FreddyMahery',
    publie: true,
  },
  {
    // Adresse du profil à donner par Freddy ; publie: true seulement quand le profil est prêt.
    nom: 'Facebook',
    texte: '',
    href: '',
    publie: false,
  },
];

// Page « Mentions légales et confidentialité » (cahier v3, 7.13) :
// - miseAJour : date du dernier changement du texte ;
// - doubleAuthentification : passer à true seulement quand l’accès à Netlify et à la messagerie
//   est réellement protégé par une double authentification (SEC-05) ;
// - gsap : true dès que les animations GSAP sont en place (crédit de licence).
export const confidentialite = { miseAJour: '2026-12-11', doubleAuthentification: false, gsap: true };
