// Petit serveur statique pour les tests (npm test) : sert dist/ comme Netlify (pages .html, 404.html,
// fichiers texte compressés), pour que les mesures locales ressemblent à celles du site en ligne.
// Sans dépendance ; Astro 7 lance sa propre prévisualisation en arrière-plan, ce qui gêne Playwright.
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, sep } from 'node:path';
import { gzipSync } from 'node:zlib';

const racine = 'dist';
const port = Number(process.argv[2] ?? 4321);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.pdf': 'application/pdf',
};

createServer((requete, reponse) => {
  let chemin;
  try {
    chemin = decodeURIComponent(new URL(requete.url, 'http://localhost').pathname);
  } catch {
    reponse.writeHead(400).end();
    return;
  }
  let fichier = normalize(join(racine, chemin === '/' ? 'index.html' : chemin));
  if (!fichier.startsWith(racine + sep)) fichier = join(racine, '404.html');
  if (existsSync(fichier) && statSync(fichier).isDirectory()) fichier = join(fichier, 'index.html');
  if (!existsSync(fichier) && existsSync(`${fichier}.html`)) fichier = `${fichier}.html`;
  const trouve = existsSync(fichier);
  const servi = trouve ? fichier : join(racine, '404.html');
  const type = types[extname(servi)] ?? 'application/octet-stream';
  let corps = readFileSync(servi);
  const entetes = { 'Content-Type': type, Vary: 'Accept-Encoding' };
  if (/text|javascript|xml|svg/.test(type) && /gzip/.test(requete.headers['accept-encoding'] ?? '')) {
    corps = gzipSync(corps);
    entetes['Content-Encoding'] = 'gzip';
  }
  reponse.writeHead(trouve ? 200 : 404, entetes);
  reponse.end(corps);
}).listen(port, '127.0.0.1', () => console.log(`dist/ servi sur http://127.0.0.1:${port}`));
