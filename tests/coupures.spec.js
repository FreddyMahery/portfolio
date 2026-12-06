// Mots entiers et tableaux qui défilent (demande du 6 décembre 2026 ; cahier v3, 9.6).
// Aucun mot n’est coupé en fin de ligne (ni césure, ni coupure de secours, ni trait d’union), sauf une adresse
// e-mail (.lien-long), qui peut être plus longue qu’une ligne. Un tableau plus large que l’écran défile dans sa zone.
import { expect, test } from '@playwright/test';
import { largeurs, pages } from './pages.js';

const releve = () => {
  const coupes = [];
  const marcheur = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (noeud) => {
      const parent = noeud.parentElement;
      if (!parent || !noeud.textContent.trim()) return NodeFilter.FILTER_REJECT;
      if (parent.closest('script, style, svg, .visuellement-cache, .menu__pdf, [aria-hidden="true"], .lien-long')) {
        return NodeFilter.FILTER_REJECT;
      }
      return parent.checkVisibility() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  for (let noeud = marcheur.nextNode(); noeud; noeud = marcheur.nextNode()) {
    for (const mot of noeud.textContent.matchAll(/[^\s  ]{4,}/g)) {
      const plage = document.createRange();
      plage.setStart(noeud, mot.index);
      plage.setEnd(noeud, mot.index + mot[0].length);
      const lignes = new Set([...plage.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top)));
      if (lignes.size > 1) coupes.push(mot[0].replace(/⁠/g, ''));
    }
  }
  const tableaux = [...document.querySelectorAll('.tableau')].map((zone) => ({
    defile: getComputedStyle(zone).overflowX,
    largeurTableau: zone.querySelector('table').getBoundingClientRect().width,
    largeurZone: zone.getBoundingClientRect().width,
    cesure: [...zone.querySelectorAll('th, td')].some((c) => getComputedStyle(c).hyphens === 'auto'),
  }));
  return { coupes, tableaux, pageDeborde: document.documentElement.scrollWidth > document.documentElement.clientWidth };
};

for (const chemin of pages) {
  test(`${chemin} : mots entiers aux 10 largeurs`, async ({ page }) => {
    for (const largeur of largeurs) {
      await page.setViewportSize({ width: largeur, height: 900 });
      await page.goto(chemin);
      await page.evaluate(() => document.fonts.ready);
      const r = await page.evaluate(releve);
      expect(r.coupes, `mots coupés à ${largeur} px`).toEqual([]);
      expect(r.pageDeborde, `défilement horizontal de la page à ${largeur} px`).toBe(false);
      for (const t of r.tableaux) {
        expect(t.cesure, `césure dans un tableau à ${largeur} px`).toBe(false);
        expect(t.defile, `zone du tableau à ${largeur} px`).toBe('auto');
        if (t.largeurTableau > t.largeurZone) expect(largeur, 'un tableau ne défile que sur un écran étroit').toBeLessThan(768);
      }
    }
  });
}

test('tableau plus large que l’écran : il défile au clavier, sa légende reste lisible', async ({ page }) => {
  const chemin = ['/stage.html', ...pages.filter((p) => p.startsWith('/projets/'))].find((p) => pages.includes(p));
  test.skip(!chemin, 'aucune page avec tableau');
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(chemin);
  const zone = page.locator('.tableau').first();
  await zone.focus();
  await expect(zone).toBeFocused();
  const avant = await zone.evaluate((z) => ({ defilable: z.scrollWidth > z.clientWidth, gauche: z.scrollLeft }));
  expect(avant).toEqual({ defilable: true, gauche: 0 });
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => zone.evaluate((z) => z.scrollLeft)).toBeGreaterThan(0);
  const legende = await zone.evaluate((z) => {
    const l = z.querySelector('caption').getBoundingClientRect();
    const r = z.getBoundingClientRect();
    return { dedans: l.left >= r.left - 1 && l.right <= r.right + 1 };
  });
  expect(legende.dedans, 'légende dans la partie visible').toBe(true);
});
