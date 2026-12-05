// Tests de navigation et d’accessibilité (cahier v3, 18.3 ; D46). Lancer après une construction :
//   npm run verifier && npm test
// Première fois sur un poste : npx playwright install chromium
// Dans un environnement qui a déjà Chromium, indiquer son chemin dans CHROMIUM_CHEMIN.
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  timeout: 60_000,
  fullyParallel: true,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'rapport-tests' }]],
  use: {
    baseURL: 'http://127.0.0.1:4321',
    browserName: 'chromium',
    launchOptions: process.env.CHROMIUM_CHEMIN ? { executablePath: process.env.CHROMIUM_CHEMIN } : {},
  },
  webServer: {
    // Serveur statique du dépôt (outils/serveur.mjs) : « astro preview » passe en arrière-plan avec Astro 7.
    command: 'node outils/serveur.mjs 4321',
    url: 'http://127.0.0.1:4321',
    reuseExistingServer: !process.env.CI,
  },
});
