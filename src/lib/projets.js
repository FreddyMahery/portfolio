// Accès aux projets (cahier v3, 16.4).
// Un projet « publie: false » est un brouillon : il n’est construit que si AFFICHER_BROUILLONS=1,
// hors production. En production, cette variable fait échouer la construction (AUTO-12).
import { getCollection } from 'astro:content';
import { enProduction } from '../data/site.js';

export const afficherBrouillons = import.meta.env.AFFICHER_BROUILLONS === '1';

if (enProduction && afficherBrouillons) {
  throw new Error('AFFICHER_BROUILLONS=1 est interdit en production : aucun brouillon ne doit être publié.');
}

/** Projets à construire, dans l’ordre de navigation (OSPF, supervision, webmail, churn, photobioréacteur, mémoire). */
export async function projetsVisibles() {
  const tous = await getCollection('projets');
  return tous
    .filter((projet) => projet.data.publie || afficherBrouillons)
    .sort((a, b) => a.data.ordre - b.data.ordre);
}

/** Projet visible par son identifiant (nom du fichier), ou undefined. */
export async function projetVisible(id) {
  return (await projetsVisibles()).find((projet) => projet.id === id);
}

/** Les couches techniques publiées, de la couche 5 (exploitation) à la couche 2 (réseaux, télécoms). */
export async function couches() {
  const projets = await projetsVisibles();
  return projets
    .filter((projet) => typeof projet.data.couche === 'number')
    .sort((a, b) => b.data.couche - a.data.couche);
}

export async function distinction() {
  return (await projetsVisibles()).find((projet) => projet.data.couche === 'distinction');
}

/** Projets comptés dans le chapeau de la page Projets (sans « Ce portfolio »). */
export async function nombreDeProjets() {
  return (await projetsVisibles()).filter((projet) => projet.data.couche !== 'methode').length;
}

export const adresseProjet = (projet) => `/projets/${projet.id}.html`;
