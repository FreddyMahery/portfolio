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

// Le lien CV n’apparaît qu’une fois le PDF publié (D36) : on l’ajoute ici au menu, comme dans le code, pour vérifier
// dès maintenant que l’en-tête reste compact sur téléphone (menu sur une ligne, 120 px au plus).
test('avec le lien CV, le menu tient sur une ligne sur téléphone', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    if (document.querySelector('.menu__cv')) return;
    const entree = document.createElement('li');
    entree.innerHTML = '<a class="menu__lien menu__cv" href="/">CV<span class="menu__pdf"> (PDF)</span></a>';
    document.querySelector('.menu').append(entree);
  });
  for (const largeur of largeurs.filter((l) => l < 768)) {
    await page.setViewportSize({ width: largeur, height: 900 });
    const mesure = await page.evaluate(() => ({
      lignes: new Set([...document.querySelectorAll('.menu li')].map((e) => Math.round(e.getBoundingClientRect().top))).size,
      entete: document.querySelector('.entete').getBoundingClientRect().height,
    }));
    expect(mesure.lignes, `menu à ${largeur} px`).toBe(1);
    expect(mesure.entete, `en-tête à ${largeur} px`).toBeLessThanOrEqual(120);
  }
});
