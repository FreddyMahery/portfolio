// Informations communes à tout le site : une seule source pour le menu et le pied de page.
import { existsSync } from 'node:fs';

const cheminCv = '/cv/CV_Freddy_MAHERY_NOMENA.pdf';

export const nom = 'Freddy MAHERY NOMENA';
export const accroche = 'L’informatique et l’IA au service des télécommunications.';

// Adresse de contact : lue dans le fichier .env (voir .env.exemple), jamais écrite dans le code.
export const courriel = import.meta.env.COURRIEL_CONTACT ?? '';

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
    texte: 'maheryfreddy-telecom',
    href: 'https://github.com/maheryfreddy-telecom',
    publie: false,
  },
];
