// /.well-known/security.txt (RFC 9116, cahier v3, S05) : contact lu dans COURRIEL_CONTACT,
// expiration à 180 jours de la construction.
import { courriel } from '../../data/site.js';

export function GET({ site }) {
  const expiration = new Date(Date.now() + 180 * 24 * 60 * 60 * 1000);
  expiration.setUTCHours(0, 0, 0, 0);
  const contact = courriel ? `mailto:${courriel}` : new URL('/contact.html', site).href;
  const lignes = [
    `Contact: ${contact}`,
    `Expires: ${expiration.toISOString().replace('.000Z', 'Z')}`,
    'Preferred-Languages: fr, en',
    `Canonical: ${new URL('/.well-known/security.txt', site).href}`,
  ];
  return new Response(`${lignes.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
