// Fichier SVG autonome du schéma OSPF (« Ouvrir le schéma en grand », cahier v3, 7.6).
// Construit seulement si le projet est publié. Les couleurs sont lues dans jetons.css (thèmes clair et sombre),
// pour que jetons.css reste la seule source des couleurs.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { schemaGrand, titreSchema } from '../../data/schema-ospf.js';
import { projetVisible } from '../../lib/projets.js';

export async function getStaticPaths() {
  return (await projetVisible('reseau-ospf')) ? [{ params: { nom: 'reseau-ospf' } }] : [];
}

const noms = ['fond', 'surface', 'texte', 'secondaire', 'principale', 'bordure', 'accent-doux'];

function lireCouleurs() {
  const jetons = readFileSync(join(process.cwd(), 'src/styles/jetons.css'), 'utf8');
  const [clairSource, reste] = jetons.split('prefers-color-scheme: dark');
  const sombreSource = reste.split('@media')[0];
  const extraire = (bloc) => Object.fromEntries([...bloc.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));
  const clair = extraire(clairSource);
  return { clair, sombre: { ...clair, ...extraire(sombreSource) } };
}

const regles = (c) => `
  .s-fond { fill: ${c.surface}; }
  .s-coeur { fill: ${c['accent-doux']}; stroke: ${c.principale}; }
  .s-boite { fill: ${c.fond}; stroke: ${c.bordure}; }
  .s-lien { stroke: ${c.principale}; }
  .s-lan { fill: ${c.fond}; stroke: ${c.secondaire}; }
  .s-routeur { fill: ${c.fond}; stroke: ${c.principale}; }
  .s-routeur--bordure { fill: ${c.principale}; }
  .s-titre { fill: ${c.texte}; }
  .s-mono { fill: ${c.secondaire}; }
  .s-etiquette { fill: ${c.principale}; }
  .s-paquet { opacity: 0; }`;

export function GET() {
  const { clair, sombre } = lireCouleurs();
  for (const nom of noms) if (!clair[nom]) throw new Error(`Couleur ${nom} absente de jetons.css`);
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 560" width="1040" height="560" role="img" aria-labelledby="titre">
<title id="titre">${titreSchema}</title>
<style>
  @font-face { font-family: "Inter"; font-weight: 400; src: url("/fonts/inter-latin-400.woff2") format("woff2"); }
  @font-face { font-family: "Inter"; font-weight: 700; src: url("/fonts/inter-latin-700.woff2") format("woff2"); }
  @font-face { font-family: "JetBrains Mono"; src: url("/fonts/jetbrains-mono-latin-400.woff2") format("woff2"); }
  .s-titre { font-family: "Inter", system-ui, sans-serif; }
  .s-mono, .s-etiquette { font-family: "JetBrains Mono", ui-monospace, monospace; }
  ${regles(clair)}
  @media (prefers-color-scheme: dark) { ${regles(sombre)} }
</style>
${schemaGrand()}
</svg>
`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } });
}
