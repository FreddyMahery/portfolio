// Animations (11.1, 11.3), impression (11.4), formulaire (7.11), clavier et erreurs JavaScript.
import { expect, test } from '@playwright/test';
import { pages } from './pages.js';

test('aucune erreur JavaScript, aucune ressource tierce', async ({ page }) => {
  for (const chemin of pages) {
    const erreurs = [];
    const tierces = [];
    page.on('pageerror', (erreur) => erreurs.push(String(erreur)));
    page.on('request', (requete) => {
      if (!requete.url().startsWith('http://127.0.0.1:4321')) tierces.push(requete.url());
    });
    await page.goto(chemin, { waitUntil: 'networkidle' });
    expect(erreurs, chemin).toEqual([]);
    expect(tierces, chemin).toEqual([]);
    page.removeAllListeners();
  }
});

test.describe('animations réduites', () => {
  test.use({ reducedMotion: 'reduce' });
  test('rien n’est masqué ni animé', async ({ page }) => {
    await page.goto('/');
    expect(await page.locator('.apparait').count()).toBe(0);
  });
});

test('les blocs animés apparaissent au défilement et restent visibles à l’impression', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/', { waitUntil: 'networkidle' });
  const animes = await page.locator('.apparait').count();
  expect(animes).toBeGreaterThan(0);
  expect(await page.evaluate(() => [...document.querySelectorAll('.apparait')].some((e) => e.getBoundingClientRect().top < innerHeight))).toBe(false);
  await page.emulateMedia({ media: 'print' });
  expect(await page.evaluate(() => [...document.querySelectorAll('.apparait')].filter((e) => getComputedStyle(e).opacity !== '1').length)).toBe(0);
  await page.emulateMedia({ media: 'screen' });
  for (let i = 0; i < 30; i++) await page.mouse.wheel(0, 500);
  await page.waitForTimeout(1500);
  expect(await page.locator('.apparait:not(.est-visible)').count()).toBe(0);
});

test.describe('animations liées au défilement (M05, M11)', () => {
  test.use({ viewport: { width: 1280, height: 800 } });
  test('l’en-tête et la frise gardent leur animation après la minification', async ({ page }) => {
    await page.goto('/a-propos.html');
    test.skip(!(await page.evaluate(() => CSS.supports('animation-timeline: view()'))), 'navigateur sans frise de défilement');
    const noms = await page.evaluate(() => ({
      entete: getComputedStyle(document.querySelector('.entete')).animationName,
      logo: getComputedStyle(document.querySelector('.entete .logo')).animationName,
      frise: getComputedStyle(document.querySelector('.frise__etape'), '::after').animationName,
    }));
    expect(noms).toEqual({ entete: 'ombre-entete', logo: 'reduit-logo', frise: 'remplit' });
  });
});

test('impression : en-tête réduit au nom ; menu, bouton de thème, navigation et pied masqués, sauf « © »', async ({ page }) => {
  // Page projet si l’une est construite (elle a la navigation entre projets), sinon l’accueil.
  const chemin = pages.find((p) => p.startsWith('/projets/')) ?? '/';
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(chemin);
  await page.emulateMedia({ media: 'print' });
  const etat = await page.evaluate(() => {
    const affichage = (selecteur) => {
      const element = document.querySelector(selecteur);
      return element ? getComputedStyle(element).display : 'absent';
    };
    const masques = ['.entete__nav', '.entete .logo', '.bascule-theme', '.bandeau', '.nav-projet', '.pied__grille', '.pied__bas a'];
    return {
      visibles: masques.filter((s) => !['none', 'absent'].includes(affichage(s))),
      position: getComputedStyle(document.querySelector('.entete')).position,
      marge: getComputedStyle(document.querySelector('.pied')).paddingTop,
      droits: affichage('.pied__droits'),
    };
  });
  expect(etat.visibles, chemin).toEqual([]);
  expect(etat.position).toBe('static');
  expect(etat.marge).toBe('0px');
  expect(etat.droits).not.toBe('none');
});

test('lien d’évitement : visible au focus, mène au contenu', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const lien = page.locator('.evitement');
  await expect(lien).toBeFocused();
  expect(await lien.evaluate((e) => e.getBoundingClientRect().left >= 0)).toBe(true);
  await page.keyboard.press('Enter');
  expect(page.url()).toContain('#contenu');
});

test.describe('formulaire', () => {
  // Sans transition (M13), la couleur lue est la couleur finale.
  test.use({ reducedMotion: 'reduce' });
  test('formulaire de contact : réglages Netlify, champs requis, état invalide', async ({ page }) => {
    await page.goto('/contact.html');
    const formulaire = page.locator('form[name="contact"]');
    await expect(formulaire).toHaveAttribute('data-netlify', 'true');
    await expect(formulaire).toHaveAttribute('data-netlify-honeypot', 'champ-piege');
    await expect(formulaire).toHaveAttribute('action', '/merci.html');
    await expect(page.locator('input[name="champ-piege"]')).toBeHidden();
    for (const nom of ['name', 'email', 'objet', 'message']) {
      await expect(page.locator(`[name="${nom}"]`)).toHaveAttribute('required', '');
    }
    const taille = await page.locator('#champ-nom').evaluate((e) => parseFloat(getComputedStyle(e).fontSize));
    expect(taille).toBeGreaterThanOrEqual(16);
    await page.fill('#champ-courriel', 'pas-une-adresse');
    await page.click('#champ-nom');
    const couleurs = await page.evaluate(() => {
      const aide = getComputedStyle(document.querySelector('#aide-courriel')).color;
      const erreur = getComputedStyle(document.documentElement).getPropertyValue('--erreur').trim();
      return { aide, erreur };
    });
    expect(couleurs.aide).not.toBe('');
    const bordure = await page.locator('#champ-courriel').evaluate((e) => getComputedStyle(e).borderTopColor);
    expect(bordure).toBe(couleurs.aide);
  });
});

test.describe('contact : autres moyens', () => {
  test.use({ permissions: ['clipboard-read', 'clipboard-write'] });
  test('adresse en mailto:, « Écrire avec Gmail » dans un nouvel onglet, « Copier l’adresse »', async ({ page }) => {
    await page.goto('/contact.html');
    const lien = page.locator('.encart a[href^="mailto:"]');
    test.skip((await lien.count()) === 0, 'construction sans COURRIEL_CONTACT');
    const adresse = (await lien.getAttribute('href')).slice('mailto:'.length);
    const gmail = page.locator('.encart a[href^="https://mail.google.com/"]');
    await expect(gmail).toHaveAttribute('href', `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(adresse)}`);
    await expect(gmail).toHaveAttribute('target', '_blank');
    await expect(gmail).toHaveAttribute('rel', /noopener/);
    await expect(gmail).toContainText('nouvel onglet');
    const copier = page.locator('.copier');
    await expect(copier).toBeVisible();
    await copier.click();
    await expect(page.locator('#etat-copie')).toHaveText('Adresse copiée.');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(adresse);
  });
});

test.describe('contact sans JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('pas de bouton « Copier » ; adresse et lien Gmail présents', async ({ page }) => {
    await page.goto('/contact.html');
    test.skip((await page.locator('.encart a[href^="mailto:"]').count()) === 0, 'construction sans COURRIEL_CONTACT');
    await expect(page.locator('.copier')).toBeHidden();
    await expect(page.locator('.encart a[href^="https://mail.google.com/"]')).toBeVisible();
  });
});
