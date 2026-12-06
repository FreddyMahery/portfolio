// Bouton de thème (décision D51 ; composant BasculeTheme, src/scripts/theme.js, script de tête de Base.astro).
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { pages } from './pages.js';

// Couleurs de fond attendues (jetons.css) : --fond clair #ffffff, sombre #111122.
const fondClair = 'rgb(255, 255, 255)';
const fondSombre = 'rgb(17, 17, 34)';

const etat = (page) =>
  page.evaluate(() => {
    const visibles = [...document.querySelectorAll('.bascule-theme')].filter((b) => b.checkVisibility());
    let choix = null;
    try {
      choix = localStorage.getItem('theme');
    } catch {}
    return {
      theme: document.documentElement.dataset.theme ?? null,
      choix,
      fond: getComputedStyle(document.body).backgroundColor,
      schema: getComputedStyle(document.documentElement).colorScheme,
      visibles: visibles.length,
      presse: visibles[0]?.getAttribute('aria-pressed') ?? null,
    };
  });

const bouton = (page) => page.getByRole('button', { name: 'Thème sombre' });

test.describe('système en thème clair', () => {
  test.use({ colorScheme: 'light', reducedMotion: 'reduce' });

  test('sans choix, le site suit le système ; un clic passe en sombre, un second revient au système', async ({ page }) => {
    await page.goto('/');
    expect(await etat(page)).toEqual({ theme: null, choix: null, fond: fondClair, schema: 'light dark', visibles: 1, presse: 'false' });
    await bouton(page).click();
    expect(await etat(page)).toEqual({ theme: 'sombre', choix: 'sombre', fond: fondSombre, schema: 'dark', visibles: 1, presse: 'true' });
    await bouton(page).click();
    expect(await etat(page)).toEqual({ theme: null, choix: null, fond: fondClair, schema: 'light dark', visibles: 1, presse: 'false' });
  });

  test('le choix suit la visite, d’une page à l’autre et après rechargement', async ({ page }) => {
    await page.goto('/');
    await bouton(page).click();
    for (const chemin of ['/a-propos.html', '/contact.html', '/404.html']) {
      await page.goto(chemin);
      expect((await etat(page)).fond, chemin).toBe(fondSombre);
      await expect(bouton(page), chemin).toHaveAttribute('aria-pressed', 'true');
    }
    await page.reload();
    expect((await etat(page)).theme).toBe('sombre');
  });

  test('les autres onglets suivent le choix', async ({ context }) => {
    const premier = await context.newPage();
    const second = await context.newPage();
    await premier.goto('/');
    await second.goto('/stage.html');
    await bouton(premier).click();
    await expect.poll(async () => (await etat(second)).theme).toBe('sombre');
    await expect(bouton(second)).toHaveAttribute('aria-pressed', 'true');
  });

  test('à l’impression, le thème clair revient même si le sombre est choisi', async ({ page }) => {
    await page.goto('/');
    await bouton(page).click();
    await page.emulateMedia({ media: 'print' });
    const couleur = await page.evaluate(() => getComputedStyle(document.body).color);
    expect(couleur).toBe('rgb(27, 27, 47)'); // --texte clair
  });

  test('accessibilité (axe) avec le thème sombre choisi', async ({ page }) => {
    for (const chemin of ['/', pages.find((p) => p.startsWith('/projets/')) ?? '/projets.html']) {
      await page.goto(chemin);
      await page.evaluate(() => localStorage.setItem('theme', 'sombre'));
      await page.reload();
      const resultat = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect(resultat.violations.map((v) => `${v.id} (${v.nodes.length})`), chemin).toEqual([]);
    }
  });
});

test.describe('système en thème sombre', () => {
  test.use({ colorScheme: 'dark', reducedMotion: 'reduce' });

  test('un clic passe en clair, même si le système est sombre', async ({ page }) => {
    await page.goto('/projets.html');
    expect(await etat(page)).toEqual({ theme: null, choix: null, fond: fondSombre, schema: 'dark', visibles: 1, presse: 'true' });
    await bouton(page).click();
    expect(await etat(page)).toEqual({ theme: 'clair', choix: 'clair', fond: fondClair, schema: 'light', visibles: 1, presse: 'false' });
  });

  test('accessibilité (axe) avec le thème clair choisi', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('theme', 'clair'));
    await page.reload();
    const resultat = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(resultat.violations.map((v) => `${v.id} (${v.nodes.length})`)).toEqual([]);
  });
});

test('réglage du système changé sans choix gardé : le thème et l’état du bouton suivent', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(bouton(page)).toHaveAttribute('aria-pressed', 'false');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(bouton(page)).toHaveAttribute('aria-pressed', 'true');
  expect((await etat(page)).fond).toBe(fondSombre);
});

test('le script de tête est un script classique placé avant les feuilles de style (pas d’instant dans le mauvais thème)', () => {
  for (const chemin of pages) {
    const fichier = chemin === '/' ? 'dist/index.html' : `dist${chemin}`;
    const html = readFileSync(fichier, 'utf8');
    const script = html.search(/<script>\(function\(\)\{var r=document\.documentElement;/);
    const feuille = html.search(/<link rel="stylesheet"/);
    expect(script, chemin).toBeGreaterThan(0);
    expect(script < feuille || feuille < 0, chemin).toBe(true);
  }
});

test.describe('un seul bouton visible, à sa place, à chaque largeur', () => {
  test.use({ reducedMotion: 'reduce' });
  for (const largeur of [320, 360, 390, 768, 1024, 1440]) {
    test(`${largeur} px`, async ({ page }) => {
      await page.setViewportSize({ width: largeur, height: 800 });
      await page.goto('/a-propos.html');
      const mesure = await page.evaluate(() => {
        const visibles = [...document.querySelectorAll('.bascule-theme')].filter((b) => b.checkVisibility());
        const b = visibles[0].getBoundingClientRect();
        const marque = document.querySelector('.marque').getBoundingClientRect();
        const nav = document.querySelector('.entete__nav').getBoundingClientRect();
        const entete = document.querySelector('.entete').getBoundingClientRect();
        return {
          nombre: visibles.length,
          taille: [b.width, b.height],
          dansEntete: b.top >= entete.top && b.bottom <= entete.bottom && b.right <= innerWidth,
          ligneMarque: b.top < marque.bottom && b.bottom > marque.top,
          apresMenu: b.left >= nav.right,
          deborde: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        };
      });
      expect(mesure.nombre).toBe(1);
      expect(mesure.taille).toEqual([44, 44]);
      expect(mesure.dansEntete).toBe(true);
      expect(mesure.deborde).toBe(false);
      if (largeur < 768) expect(mesure.ligneMarque, 'sur la ligne de la marque').toBe(true);
      else expect(mesure.apresMenu, 'après le menu').toBe(true);
    });
  }
});

test.describe('clavier', () => {
  test.use({ viewport: { width: 1280, height: 800 }, colorScheme: 'light', reducedMotion: 'reduce' });
  test('atteint après le menu, anneau de focus visible, Espace et Entrée basculent', async ({ page }) => {
    await page.goto('/');
    const liens = await page.locator('.menu__lien').count();
    for (let i = 0; i < 1 + 1 + liens + 1; i++) await page.keyboard.press('Tab'); // évitement, marque, menu, bouton
    await expect(bouton(page)).toBeFocused();
    const anneau = await bouton(page).evaluate((b) => [getComputedStyle(b).outlineStyle, getComputedStyle(b).outlineWidth]);
    expect(anneau).toEqual(['solid', '3px']);
    await page.keyboard.press('Space');
    expect((await etat(page)).theme).toBe('sombre');
    await page.keyboard.press('Enter');
    expect((await etat(page)).theme).toBe(null);
  });
});

test('sans JavaScript : aucun bouton, et le thème suit toujours le système', async ({ browser }) => {
  const contexte = await browser.newContext({ javaScriptEnabled: false, colorScheme: 'dark' });
  const page = await contexte.newPage();
  await page.goto('/');
  const resultat = await page.evaluate(() => ({
    visibles: [...document.querySelectorAll('.bascule-theme')].filter((b) => b.checkVisibility()).length,
    places: [...document.querySelectorAll('.entete__bascule')].filter((b) => b.checkVisibility()).length,
    fond: getComputedStyle(document.body).backgroundColor,
  }));
  expect(resultat).toEqual({ visibles: 0, places: 0, fond: 'rgb(17, 17, 34)' });
  await contexte.close();
});

test('couleurs forcées : le bouton n’est pas affiché', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/');
  expect(await page.locator('.bascule-theme:visible').count()).toBe(0);
});

test.describe('fondu entre les thèmes (View Transitions)', () => {
  const compterTransitions = () => {
    window.transitionsTheme = 0;
    const origine = Document.prototype.startViewTransition;
    if (!origine) return;
    Document.prototype.startViewTransition = function (...args) {
      window.transitionsTheme += 1;
      return origine.apply(this, args);
    };
  };

  test('avec les animations : un fondu par clic', async ({ page }) => {
    await page.addInitScript(compterTransitions);
    await page.emulateMedia({ reducedMotion: 'no-preference', colorScheme: 'light' });
    await page.goto('/merci.html');
    test.skip(!(await page.evaluate(() => 'startViewTransition' in document)), 'navigateur sans View Transitions');
    await bouton(page).click();
    await expect.poll(() => page.evaluate(() => document.documentElement.dataset.theme)).toBe('sombre');
    expect(await page.evaluate(() => window.transitionsTheme)).toBe(1);
  });

  test('« réduire les animations » : changement direct, sans fondu', async ({ page }) => {
    await page.addInitScript(compterTransitions);
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' });
    await page.goto('/merci.html');
    await bouton(page).click();
    expect(await page.evaluate(() => window.transitionsTheme)).toBe(0);
    expect((await etat(page)).theme).toBe('sombre');
  });
});

test('schéma OSPF en grand : le lien suit le thème choisi', async ({ page, request }) => {
  test.skip(!pages.includes('/projets/reseau-ospf.html'), 'projet OSPF non construit');
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.goto('/projets/reseau-ospf.html');
  const lien = page.locator('a[data-adresse-theme]');
  await expect(lien).toHaveAttribute('href', '/schemas/reseau-ospf.svg');
  await bouton(page).click();
  await expect(lien).toHaveAttribute('href', '/schemas/reseau-ospf-sombre.svg');
  const reponse = await request.get('/schemas/reseau-ospf-sombre.svg');
  expect(reponse.status()).toBe(200);
  expect(await reponse.text()).toContain('.s-fond { fill: #1e1e33; }');
  await bouton(page).click();
  await expect(lien).toHaveAttribute('href', '/schemas/reseau-ospf.svg');
});
