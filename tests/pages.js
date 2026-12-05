// Pages construites, lues dans dist/ : les tests suivent ce qui est réellement publié (brouillons compris s’ils sont affichés).
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const lister = (dossier) =>
  readdirSync(dossier, { withFileTypes: true }).flatMap((entree) =>
    entree.isDirectory() ? lister(join(dossier, entree.name)) : [join(dossier, entree.name)],
  );

export const pages = lister('dist')
  .filter((fichier) => fichier.endsWith('.html'))
  .map((fichier) => `/${fichier.slice('dist/'.length)}`.replace(/^\/index\.html$/, '/'));

// Largeurs de test (9.8)
export const largeurs = [320, 360, 390, 414, 768, 834, 1024, 1280, 1440, 1920];
