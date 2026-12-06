// Cartes et encadrés d’une même rangée : même hauteur, celle du plus grand (REGLES.md, 3 ; demande de Freddy
// du 6 décembre 2026). Contrôlé à partir de 48 rem, là où les blocs se placent côte à côte.
import { expect, test } from '@playwright/test';
import { largeurs, pages } from './pages.js';

// Dans chaque grille ou rangée flexible : les blocs visibles (cadre ou fond) d’un même composant, placés sur
// la même ligne, comparés deux à deux. Un bloc est l’élément de la grille lui-même ou la boîte qui le remplit.
const rangeesInegales = () => {
  const visible = (el) => {
    const style = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return style.display !== 'none' && style.visibility !== 'hidden' && r.width > 0 && r.height > 0;
  };
  const encadre = (el) => {
    const style = getComputedStyle(el);
    const cotes = ['Top', 'Right', 'Bottom', 'Left'].filter(
      (c) => parseFloat(style[`border${c}Width`]) > 0 && style[`border${c}Style`] !== 'none',
    );
    const fond = !/rgba\(0, 0, 0, 0\)|transparent/.test(style.backgroundColor);
    return cotes.length >= 3 || fond;
  };
  const sorte = (el) => `${el.tagName.toLowerCase()}.${String(el.className).trim().split(/\s+/)[0]}`;
  const ecarts = [];
  for (const conteneur of document.querySelectorAll('body *')) {
    const style = getComputedStyle(conteneur);
    if (!/grid|flex/.test(style.display) || (style.display.includes('flex') && style.flexDirection.startsWith('column'))) continue;
    const rangees = new Map();
    for (const element of [...conteneur.children].filter(visible)) {
      const r = element.getBoundingClientRect();
      const bloc = encadre(element)
        ? element
        : [...element.querySelectorAll('*')].find((d) => {
            const rd = d.getBoundingClientRect();
            return Math.abs(rd.width - r.width) < 2 && Math.abs(rd.left - r.left) < 2 && encadre(d) && visible(d);
          });
      if (!bloc) continue;
      const rb = bloc.getBoundingClientRect();
      if (rb.width < 80 || rb.height < 40) continue; // des blocs, pas des étiquettes ni des boutons
      const cle = `${Math.round(r.top + scrollY)}|${sorte(bloc)}`;
      if (!rangees.has(cle)) rangees.set(cle, []);
      rangees.get(cle).push(bloc);
    }
    for (const [cle, blocs] of rangees) {
      const hauteurs = blocs.map((b) => b.getBoundingClientRect().height);
      if (blocs.length > 1 && Math.max(...hauteurs) - Math.min(...hauteurs) > 1.5) {
        ecarts.push(`${cle.split('|')[1]} à ${cle.split('|')[0]} px : ${hauteurs.map(Math.round).join(', ')} px`);
      }
    }
  }
  return ecarts;
};

test.use({ reducedMotion: 'reduce' });

for (const chemin of pages) {
  test(`${chemin} : blocs d’une même rangée à la même hauteur`, async ({ page }) => {
    for (const largeur of largeurs.filter((l) => l >= 768)) {
      await page.setViewportSize({ width: largeur, height: 900 });
      await page.goto(chemin);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(rangeesInegales), `rangées inégales à ${largeur} px`).toEqual([]);
    }
  });
}
