// Schéma du réseau OSPF (cahier v3, 7.6 et F11) : une seule source de géométrie pour
// - la version « grand » (ordinateur, d’après le cadre Figma 15:1767, 1040 × 560),
// - la version « petit » (téléphone, simplifiée : cœur et cinq régions numérotées),
// - le fichier autonome « Ouvrir le schéma en grand » (/schemas/reseau-ospf.svg).
// Écart avec la maquette : dans les zones 4 et 5, le texte passe sous les routeurs pour que
// les liaisons vers le cœur ne le traversent plus.
// Les couleurs viennent des classes CSS (s-…) : thème clair et sombre.

export const titreSchema =
  'Schéma du réseau : un cœur en anneau de cinq routeurs à Antananarivo, relié à cinq régions (Mahajanga, Antsiranana, Toamasina, Fianarantsoa, Toliary) par un routeur de bordure chacune ; un réseau local avec un PC dans chaque région et dans le cœur. Le détail suit dans le tableau des zones.';

const anneau = {
  R25: [520, 230],
  R22: [586, 278],
  R24: [561, 356],
  R23: [479, 356],
  R21: [453, 278],
};
const etiquettesAnneau = {
  R25: [520, 212, 'middle'],
  R22: [604, 272, 'start'],
  R24: [574, 342, 'start'],
  R23: [461, 361, 'end'],
  R21: [435, 272, 'end'],
};
const aretesAnneau = [
  ['R25', 'R22'],
  ['R22', 'R24'],
  ['R24', 'R23'],
  ['R23', 'R21'],
  ['R21', 'R25'],
];

// x, y : coin de la boîte (230 × 128) ; texte en haut ou en bas ; routeurs en carré ;
// « bordure » : indice du routeur de bordure ; « lan » : routeur relié au commutateur et au PC.
const regions = [
  { zone: 1, nom: 'Mahajanga', bloc: '1.2.0.0', routeur: 'R4', coeur: 'R21', x: 55, y: 115, texte: 'haut', bordure: 3, lan: [0, -1], etiquette: [12, -10, 'start'] },
  { zone: 2, nom: 'Antsiranana', bloc: '1.3.0.0', routeur: 'R7', coeur: 'R25', x: 405, y: 15, texte: 'haut', bordure: 3, lan: [1, 1], etiquette: [14, 5, 'start'] },
  { zone: 3, nom: 'Toamasina', bloc: '1.4.0.0', routeur: 'R11', coeur: 'R22', x: 765, y: 195, texte: 'haut', bordure: 2, lan: [1, 1], etiquette: [-14, -10, 'end'] },
  { zone: 4, nom: 'Fianarantsoa', bloc: '1.5.0.0', routeur: 'R17', coeur: 'R24', x: 625, y: 415, texte: 'bas', bordure: 0, lan: [3, 1], etiquette: [-14, 20, 'end'] },
  { zone: 5, nom: 'Toliary', bloc: '1.6.0.0', routeur: 'R14', coeur: 'R23', x: 165, y: 415, texte: 'bas', bordure: 1, lan: [0, -1], etiquette: [14, 20, 'start'] },
];

// Épaisseurs et tailles en unités du dessin (attributs SVG, pas de CSS) : elles suivent l’échelle du schéma.
const epaisseurs = { 's-lien': 2, 's-lien s-lien--bordure': 3, 's-lien s-lien--fin': 1.5 };
const tailles = { 's-titre': 'font-size="15" font-weight="700"', 's-titre s-titre--petit': 'font-size="16" font-weight="700"', 's-mono': 'font-size="13"', 's-etiquette': 'font-size="13"' };

const echapper = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const cercle = (x, y, r, classe) => `<circle class="${classe}" cx="${x}" cy="${y}" r="${r}" stroke-width="${r > 8 ? 3 : 2.5}"/>`;
const ligne = (a, b, classe) =>
  `<line class="${classe}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke-width="${epaisseurs[classe]}"/>`;
const texte = (x, y, contenu, classe, ancre = 'start') =>
  `<text class="${classe}" x="${x}" y="${y}" ${tailles[classe]}${ancre === 'start' ? '' : ` text-anchor="${ancre}"`}>${echapper(contenu)}</text>`;

/** Contenu SVG de la version ordinateur (sans la balise svg). Groupes : liaisons, zones, anneau (animation M08). */
export function schemaGrand() {
  const liaisons = [];
  const zones = [];
  let depart;
  let arrivee;

  for (const r of regions) {
    const haut = r.texte === 'haut';
    const y0 = haut ? r.y + 70 : r.y + 25;
    const routeurs = [
      [r.x + 60, y0],
      [r.x + 120, y0],
      [r.x + 60, y0 + 39],
      [r.x + 120, y0 + 39],
    ];
    const bordure = routeurs[r.bordure];
    if (r.zone === 1) depart = bordure;
    if (r.zone === 3) arrivee = bordure;
    liaisons.push(ligne(bordure, anneau[r.coeur], 's-lien s-lien--bordure'));

    const zone = [`<rect class="s-boite" x="${r.x}" y="${r.y}" width="230" height="128" rx="10" stroke-width="1.5"/>`];
    const yTitre = haut ? r.y + 26 : r.y + 97;
    zone.push(texte(r.x + 14, yTitre, `Zone ${r.zone} · ${r.nom}`, 's-titre'));
    zone.push(texte(r.x + 14, yTitre + 20, `${r.bloc} · bordure ${r.routeur}`, 's-mono'));
    for (const [a, b] of [[0, 1], [0, 2], [1, 3], [2, 3]]) zone.push(ligne(routeurs[a], routeurs[b], 's-lien'));
    // commutateur et PC accrochés à un routeur, à gauche (-1) ou à droite (1)
    const [indice, sens] = r.lan;
    const [lx, ly] = routeurs[indice];
    const commutateur = sens > 0 ? lx + 14 : lx - 32;
    const pc = sens > 0 ? lx + 36 : lx - 52;
    zone.push(ligne([sens > 0 ? lx + 10 : lx - 10, ly], [sens > 0 ? commutateur : commutateur + 18, ly], 's-lien s-lien--fin'));
    zone.push(ligne([sens > 0 ? commutateur + 18 : pc + 16, ly], [sens > 0 ? pc : commutateur, ly], 's-lien s-lien--fin'));
    zone.push(`<rect class="s-lan" x="${commutateur}" y="${ly - 6}" width="18" height="12" rx="3" stroke-width="1.5"/>`);
    zone.push(`<rect class="s-lan" x="${pc}" y="${ly - 6}" width="16" height="12" rx="3" stroke-width="1.5"/>`);
    routeurs.forEach(([x, y], i) => zone.push(cercle(x, y, 10, i === r.bordure ? 's-routeur s-routeur--bordure' : 's-routeur')));
    const [dx, dy, ancre] = r.etiquette;
    zone.push(texte(bordure[0] + dx, bordure[1] + dy, r.routeur, 's-etiquette', ancre));
    zones.push(`<g class="s-zone">${zone.join('')}</g>`);
  }

  const cercleAnneau = [];
  for (const [a, b] of aretesAnneau) cercleAnneau.push(ligne(anneau[a], anneau[b], 's-lien s-lien--bordure'));
  for (const [nom, [x, y]] of Object.entries(anneau)) {
    cercleAnneau.push(cercle(x, y, 10, 's-routeur'));
    const [ex, ey, ancre] = etiquettesAnneau[nom];
    cercleAnneau.push(texte(ex, ey, nom, 's-etiquette', ancre));
  }
  // LAN du cœur : commutateur et PC8 derrière R24 (1.1.6.0/24), à droite du routeur.
  const [x24, y24] = anneau.R24;
  cercleAnneau.push(ligne([x24 + 10, y24], [x24 + 24, y24], 's-lien s-lien--fin'));
  cercleAnneau.push(ligne([x24 + 42, y24], [x24 + 54, y24], 's-lien s-lien--fin'));
  cercleAnneau.push(`<rect class="s-lan" x="${x24 + 24}" y="${y24 - 6}" width="18" height="12" rx="3" stroke-width="1.5"/>`);
  cercleAnneau.push(`<rect class="s-lan" x="${x24 + 54}" y="${y24 - 6}" width="16" height="12" rx="3" stroke-width="1.5"/>`);

  // Trajet du paquet (M08) : de R4 (zone 1) à R11 (zone 3), à travers le cœur par R21 et R22.
  const trajet = [depart, anneau.R21, anneau.R22, arrivee].map((p) => p.join(',')).join(' ');

  return [
    `<rect class="s-fond" width="1040" height="560" rx="16"/>`,
    `<circle class="s-coeur" cx="520" cy="290" r="140" stroke-width="1.5" stroke-dasharray="6 5"/>`,
    `<g class="s-liaisons">${liaisons.join('')}</g>`,
    zones.join(''),
    `<g class="s-anneau">${cercleAnneau.join('')}</g>`,
    texte(520, 394, 'Zone 0 · Antananarivo', 's-titre', 'middle'),
    texte(520, 413, 'cœur · 1.1.0.0', 's-mono', 'middle'),
    `<circle class="s-paquet" cx="${depart[0]}" cy="${depart[1]}" r="7" data-trajet="${trajet}"/>`,
  ].join('');
}

/** Contenu SVG de la version téléphone (342 × 312), textes de 16 unités : 12 px au moins dès 260 px de large. */
export function schemaPetit() {
  const centre = [171, 190];
  const rayon = 34;
  const angle = (deg) => [
    Math.round((centre[0] + rayon * Math.cos((deg * Math.PI) / 180)) * 10) / 10,
    Math.round((centre[1] + rayon * Math.sin((deg * Math.PI) / 180)) * 10) / 10,
  ];
  const points = { R25: angle(-90), R22: angle(-18), R24: angle(54), R23: angle(126), R21: angle(198) };
  const boites = [
    { texte: 'Z2 · Antsiranana', x: 88, y: 8, l: 166, depart: [171, 44], coeur: 'R25' },
    { texte: 'Z1 · Mahajanga', x: 4, y: 60, l: 146, depart: [120, 96], coeur: 'R21' },
    { texte: 'Z3 · Toamasina', x: 192, y: 60, l: 146, depart: [222, 96], coeur: 'R22' },
    { texte: 'Z5 · Toliary', x: 4, y: 268, l: 146, depart: [120, 268], coeur: 'R23' },
    { texte: 'Z4 · Fianarantsoa', x: 172, y: 268, l: 166, depart: [222, 268], coeur: 'R24' },
  ];
  const morceaux = [`<rect class="s-fond" width="342" height="312" rx="12"/>`];
  morceaux.push(`<circle class="s-coeur" cx="${centre[0]}" cy="${centre[1]}" r="58" stroke-width="1.5" stroke-dasharray="5 4"/>`);
  for (const b of boites) morceaux.push(ligne(b.depart, points[b.coeur], 's-lien s-lien--bordure'));
  for (const [a, b] of aretesAnneau) morceaux.push(ligne(points[a], points[b], 's-lien s-lien--bordure'));
  for (const [x, y] of Object.values(points)) morceaux.push(cercle(x, y, 6, 's-routeur'));
  morceaux.push(texte(centre[0], centre[1] + 6, 'Z0', 's-titre s-titre--petit', 'middle'));
  for (const b of boites) {
    morceaux.push(`<rect class="s-boite" x="${b.x}" y="${b.y}" width="${b.l}" height="36" rx="8" stroke-width="1.5"/>`);
    morceaux.push(texte(b.x + b.l / 2, b.y + 24, b.texte, 's-titre s-titre--petit', 'middle'));
  }
  return morceaux.join('');
}
