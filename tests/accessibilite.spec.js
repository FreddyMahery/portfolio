// Accessibilité automatisée avec axe-core (WCAG 2.2 AA), thèmes clair et sombre, téléphone et ordinateur.
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { pages } from './pages.js';

for (const theme of ['light', 'dark']) {
  for (const largeur of [390, 1280]) {
    test.describe(`${theme === 'light' ? 'clair' : 'sombre'}, ${largeur} px`, () => {
      test.use({ colorScheme: theme, viewport: { width: largeur, height: 900 }, reducedMotion: 'reduce' });
      for (const chemin of pages) {
        test(`axe sur ${chemin}`, async ({ page }) => {
          await page.goto(chemin);
          const resultat = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
            .analyze();
          const resume = resultat.violations.map((v) => `${v.id} (${v.nodes.length}) : ${v.help}`);
          expect(resume).toEqual([]);
        });
      }
    });
  }
}
