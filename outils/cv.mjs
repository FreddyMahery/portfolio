// Génère le CV en PDF (cahier v3, D40 ; tests CV-01 à CV-03) à partir des données du site.
//   npm run cv                      → version publique, dans brouillons/ (jamais publiée)
//   npm run cv -- --complet         → version à envoyer (numéros publics + TELEPHONE_CV_PRIVE), dans brouillons/
//   npm run cv -- --publier         → version publique, dans public/cv/ (le bouton « CV » apparaît alors sur le site)
// L’adresse e-mail vient de COURRIEL_CONTACT ; les numéros de TELEPHONE_CV (publiés : les trois numéros, choix de Freddy du 16 décembre 2026)
// et de TELEPHONE_CV_PRIVE (version à envoyer seulement, jamais dans public/). Aucun numéro n’est écrit dans le code.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';
import { PDFDocument } from 'pdf-lib';
import { formations } from '../src/data/a-propos.js';
import { debutStage } from '../src/data/site.js';

const complet = process.argv.includes('--complet');
const publier = process.argv.includes('--publier');
if (complet && publier) throw new Error('La version à envoyer (numéros privés) ne se publie jamais sur le site (D40).');

const courriel = process.env.COURRIEL_CONTACT ?? '';
// Numéros séparés par « | », affichés sur une ligne sous le lien LinkedIn ; un numéro privé ne s’ajoute qu’à la version à envoyer.
const numeros = (texte) => (texte ?? '').split('|').map((n) => n.trim()).filter(Boolean);
const telephones = [...numeros(process.env.TELEPHONE_CV), ...(complet ? numeros(process.env.TELEPHONE_CV_PRIVE) : [])];
if (complet && !telephones.length) throw new Error('Version à envoyer : définir TELEPHONE_CV (les numéros ne sont jamais écrits dans le code).');
const site = process.env.ADRESSE_SITE ?? 'freddy-mahery-nomena.dev'; // D47 : domaine personnel depuis le 15 décembre 2026
const miseAJour = '17 décembre 2026';
const nom = 'Freddy MAHERY NOMENA';

const echapper = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const fr = (t) =>
  echapper(t)
    .replace(/ ([:;!?»%])/g, ' $1')
    .replace(/« /g, '« ')
    .replace(/(\d) (\d{3})(?!\d)/g, '$1 $2');

// Formations et expérience : reprises telles quelles du site (intitulés exacts, sans mention d’examen).
const groupe = (nomGroupe) => formations.find((g) => g.groupe === nomGroupe)?.lignes ?? [];
// Ordre chronologique inverse, selon l’année de début (« 2021-2023 » → 2021).
const debut = (ligne) => Number(ligne.annees?.match(/\d{4}/)?.[0] ?? 0);
const lignesFormation = [...groupe('En cours'), ...groupe('Diplômes'), ...groupe('Études')].sort((a, b) => debut(b) - debut(a));
const experience = groupe('Expérience');

const projets = [
  ['Supervision Zabbix d’un réseau simulé et détection de pannes', 'SNMP, syslog, Python (IsolationForest) : 12 pannes provoquées, IA comparée à un seuil, alarmes regroupées.'],
  ['Prévision de la bande passante d’une dorsale (mémoire télécom)', 'Trafic réel du réseau Abilene : 18 méthodes de prévision, 3 politiques de réservation simulées en Python.'],
  ['Réseau de 25 routeurs en OSPF multi-zones', 'Huawei eNSP : 6 zones, 5 routeurs de bordure ; voisinages et routes vérifiés, coupure du cœur contournée.'],
  ['Webmail sur une messagerie Postfix et Dovecot', 'PHP, IMAPS et SMTP avec TLS vérifié ; 51 contrôles de recette et 114 tests unitaires.'],
  ['Prévoir le départ des clients d’un opérateur télécom', 'Python, scikit-learn, XGBoost : validation croisée stricte ; 77 départs repérés sur 95 au test (AUC 0,925).'],
  ['Purificateur d’air à cyanobactéries · 2e prix, Science Hack Day Antananarivo 2023', 'En équipe de 4 : maquette, capteurs, Arduino, serveur Node.js et tableau de bord web, réalisés par moi.'],
];

const competences = [
  ['Réseaux', 'OSPF, adressage IP, Zabbix, SNMP, syslog, VoIP (Asterisk, SIP), Wi-Fi, DHCP, RJ45'],
  ['Systèmes', 'Linux, Apache, Dovecot, Postfix, BIND9, PAM, TLS, Samba AD, Docker'],
  ['Données et IA', 'Python, scikit-learn, XGBoost, PyTorch ; classes déséquilibrées, validation croisée stricte'],
  ['Développement', 'PHP (back-end complet), Python (IA, données) ; HTML, CSS, JavaScript, Node.js, C++'],
  ['Bases de données', 'MariaDB, SQL, SQLite ; MongoDB, Redis, Cassandra · Outils : Git, GitHub, LaTeX'],
  ['Langues', 'Malagasy (langue maternelle), français (B2), anglais (B1) · Permis A et B'],
];

const coordonnees = [
  'Antananarivo, Madagascar',
  courriel && `<a href="mailto:${echapper(courriel)}">${echapper(courriel)}</a>`,
  `<a href="https://${echapper(site)}">${echapper(site)}</a>`,
  '<a href="https://github.com/FreddyMahery">github.com/FreddyMahery</a>',
  '<a href="https://www.linkedin.com/in/freddy-mahery-nomena/">linkedin.com/in/freddy-mahery-nomena</a>',
].filter(Boolean);
// Numéros sur une seule ligne, sous LinkedIn et sur toute la largeur de l’en-tête : la colonne des coordonnées
// garde sa largeur et le bas du titre reste aligné sur le lien LinkedIn (demande de Freddy, 16 décembre 2026).
const ligneTelephones = telephones.map(echapper).join(' · ');

const photo = pathToFileURL(resolve('public/img/profil/freddy-avatar-256.jpg')).href;

const police = (fichier) => pathToFileURL(resolve('public/fonts', fichier)).href;

const html = `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>CV · ${nom}</title>
<style>
  @font-face { font-family: "Inter"; font-weight: 400; src: url("${police('inter-latin-400.woff2')}") format("woff2"); }
  @font-face { font-family: "Inter"; font-weight: 700; src: url("${police('inter-latin-700.woff2')}") format("woff2"); }
  @font-face { font-family: "JetBrains Mono"; src: url("${police('jetbrains-mono-latin-400.woff2')}") format("woff2"); }
  @page { size: A4; margin: 13mm 15mm 11mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 400 9.6pt/1.42 "Inter", sans-serif; color: #1b1b2f; }
  a { color: #4338ca; text-decoration: none; }
  header { display: grid; grid-template-columns: 1fr auto; align-items: last baseline; column-gap: 6mm; padding-bottom: 2.5mm; border-bottom: 1.2pt solid #4338ca; }
  .telephones { grid-column: 1 / -1; margin: 0; text-align: right; white-space: nowrap; font-size: 8.8pt; color: #4b4b66; }
  .identite { display: flex; align-items: center; gap: 4.5mm; }
  .photo { flex: none; width: 20mm; height: 20mm; border-radius: 50%; border: 1pt solid #4338ca; object-fit: cover; }
  h1 { margin: 0; white-space: nowrap; font-size: 21pt; line-height: 1.1; letter-spacing: -0.01em; }
  .titre { margin: 1.5mm 0 0; font-size: 10.5pt; color: #4b4b66; }
  .coordonnees { flex: none; margin: 0; padding: 0; list-style: none; text-align: right; font-size: 8.8pt; color: #4b4b66; }
  .coordonnees li { white-space: nowrap; }
  .objectif { margin: 3.5mm 0 0; padding: 2mm 3.5mm; border-left: 2.5pt solid #4338ca; background: #f3f3fb; }
  h2 { margin: 4.6mm 0 1.7mm; font: 400 8.2pt/1.3 "JetBrains Mono", monospace; letter-spacing: 0.08em; text-transform: uppercase; color: #4338ca; }
  .ligne { display: grid; grid-template-columns: 25mm 1fr; column-gap: 2mm; margin-bottom: 1.4mm; break-inside: avoid; }
  .date { font: 400 8.2pt/1.5 "JetBrains Mono", monospace; color: #4b4b66; }
  .intitule { font-weight: 700; }
  .lieu, .detail { color: #4b4b66; }
  /* Un lieu ou un statut ne se coupe pas : « Université d’Antananarivo » passe en entier à la ligne suivante,
     et le point médian reste en fin de ligne, collé à ce qui le précède. */
  .ligne .lieu { white-space: nowrap; }
  .projet { margin-bottom: 1.8mm; break-inside: avoid; }
  .competences { display: grid; grid-template-columns: max-content 1fr; column-gap: 4mm; row-gap: 1.1mm; margin: 0; }
  .competences dt { font-weight: 700; white-space: nowrap; }
  .competences dd { margin: 0; }
  .langues { margin: 0; }
  footer { margin-top: 3mm; padding-top: 1.5mm; border-top: 0.6pt solid #c9c9e0; font-size: 7.8pt; color: #4b4b66; display: flex; justify-content: space-between; }
</style></head>
<body>
<header>
  <div class="identite"><img class="photo" src="${photo}" alt="Portrait de ${nom}"><div><h1>${nom}</h1><p class="titre">${fr('Étudiant en Master 2 MISA · Double compétence télécoms et informatique')}</p></div></div>
  <ul class="coordonnees">${coordonnees.map((c) => `<li>${c}</li>`).join('')}</ul>
  ${ligneTelephones ? `<p class="telephones">${ligneTelephones}</p>` : ''}
</header>
<p class="objectif"><strong>${fr('Recherche un stage de fin d’études')}</strong>${fr(` de 6 mois au minimum, dès ${debutStage}, à Antananarivo : IA appliquée à la supervision et à l’exploitation des réseaux.`)}</p>

<h2>Expérience</h2>
${experience
  .map(
    (l) => `<div class="ligne"><span class="date">${fr(l.annees)}</span><div><span class="intitule">${fr(l.intitule)}</span><span class="lieu"> ·</span> <span class="lieu">${fr(l.lieu)}</span><br><span class="detail">${fr(l.detail)}</span></div></div>`,
  )
  .join('')}

<h2>Projets</h2>
${projets.map(([titre, texte]) => `<div class="projet"><span class="intitule">${fr(titre)}</span><br><span class="detail">${fr(texte)}</span></div>`).join('')}

<h2>Formation</h2>
${lignesFormation
  .map(
    (l) => `<div class="ligne"><span class="date">${fr(l.annees ?? '')}</span><div><span class="intitule">${fr(l.intitule)}</span><span class="lieu"> ·</span> <span class="lieu">${fr(l.lieu)}</span>${l.pastille ? `<span class="lieu"> ·</span> <span class="lieu">${fr(l.pastille.texte)}</span>` : ''}${l.detail ? `<br><span class="detail">${fr(l.detail)}</span>` : ''}</div></div>`,
  )
  .join('')}

<h2>Compétences et langues</h2>
<dl class="competences">${competences.map(([titre, texte]) => `<dt>${fr(titre)}</dt><dd>${fr(texte)}</dd>`).join('')}</dl>

<footer><span>${fr(`Mis à jour le ${miseAJour}`)}</span><span>${fr('Copies des diplômes et attestations sur demande')}</span></footer>
</body></html>`;

const dossier = publier ? 'public/cv' : 'brouillons';
mkdirSync(dossier, { recursive: true });
const fichier = join(dossier, complet ? 'CV_Freddy_MAHERY_NOMENA_complet.pdf' : 'CV_Freddy_MAHERY_NOMENA.pdf');

const navigateur = await chromium.launch(process.env.CHROMIUM_CHEMIN ? { executablePath: process.env.CHROMIUM_CHEMIN } : {});
const page = await navigateur.newPage();
// Ouvert depuis un fichier local, pour que les polices du site (fichiers locaux) se chargent.
const source = resolve('brouillons', 'cv-source.html');
mkdirSync('brouillons', { recursive: true });
writeFileSync(source, html);
await page.goto(pathToFileURL(source).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const brut = await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true });
const pages = await page.evaluate(() => Math.ceil(document.documentElement.scrollHeight / ((297 - 26) * 96 / 25.4)));
await navigateur.close();
if (!process.argv.includes('--garder-html')) rmSync(source);

// Métadonnées propres (CV-03) : titre et auteur ; aucune trace de l’outil.
const pdf = await PDFDocument.load(brut);
pdf.setTitle(`CV · ${nom}`);
pdf.setAuthor(nom);
pdf.setSubject('Curriculum vitae');
pdf.setKeywords(['télécommunications', 'réseaux', 'IA', 'stage de fin d’études', 'MISA']);
pdf.setCreator(nom);
pdf.setProducer(nom);
pdf.setLanguage('fr-FR');
writeFileSync(fichier, await pdf.save());
console.log(`${fichier} : ${pdf.getPageCount()} page(s)${pdf.getPageCount() > 1 || pages > 1 ? ' (au-delà d’une page A4 : à raccourcir, CV-01)' : ''}`);
