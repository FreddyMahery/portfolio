// robots.txt selon le contexte Netlify (S11) : indexation seulement en production.
import { enProduction } from '../data/site.js';

export function GET({ site }) {
  const texte = enProduction
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(texte, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
