// Plan du site : pages indexables seulement (ni Merci ni 404 ; projets publiés, ou brouillons affichés hors production).
import { adresseProjet, projetsVisibles } from '../lib/projets.js';

const pages = ['/', '/projets.html', '/stage.html', '/a-propos.html', '/contact.html', '/confidentialite.html'];

export async function GET({ site }) {
  const projets = (await projetsVisibles()).map(adresseProjet);
  const adresses = [...pages, ...projets].map((chemin) => `  <url><loc>${new URL(chemin, site).href}</loc></url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${adresses.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
