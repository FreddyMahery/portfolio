// NAV-01, NAV-02, NAV-04 : aucun défilement horizontal, titre jamais coupé, en-tête compact (cahier v3, 6.3 et 9.8).
import { expect, test } from '@playwright/test';
import { largeurs, pages } from './pages.js';

for (const theme of ['light', 'dark']) {
  test.describe(`thème ${theme === 'light' ? 'clair' : 'sombre'}`, () => {
    test.use({ colorScheme: theme });
    for (const chemin of pages) {
      test(`${chemin} aux 10 largeurs`, async ({ page }) => {
        for (const largeur of largeurs) {
          await page.setViewportSize({ width: largeur, height: 900 });
          await page.goto(chemin);
          const mesure = await page.evaluate(() => {
            const racine = document.documentElement;
            const titre = document.querySelector('h1');
            const entete = document.querySelector('.entete').getBoundingClientRect();
            const menu = document.querySelector('.menu').getBoundingClientRect();
            return {
              deborde: racine.scrollWidth > racine.clientWidth,
              titreCoupe: titre.scrollWidth > titre.clientWidth,
              hauteurEntete: entete.height,
              menuSurUneLigne: Math.abs(menu.top - document.querySelector('.marque').getBoundingClientRect().top) < 24,
            };
          });
          expect(mesure.deborde, `défilement horizontal à ${largeur} px`).toBe(false);
          expect(mesure.titreCoupe, `titre coupé à ${largeur} px`).toBe(false);
          if (largeur < 768) expect(mesure.hauteurEntete, `en-tête à ${largeur} px`).toBeLessThanOrEqual(120);
          else expect(mesure.menuSurUneLigne, `en-tête sur une ligne à ${largeur} px`).toBe(true);
        }
      });
    }
  });
}
