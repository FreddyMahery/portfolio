import { defineConfig } from 'astro/config';

export default defineConfig({
  // Netlify fournit URL pendant la construction ; en local, l'adresse du serveur suffit.
  site: process.env.URL ?? 'http://localhost:4321',
  build: {
    format: 'file', // a-propos.html, projets.html : adresses du plan du site
    inlineStylesheets: 'never', // aucune feuille de style dans le HTML
  },
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self'",
        "font-src 'self'",
        "form-action 'self'",
        "base-uri 'none'",
        "object-src 'none'",
      ],
    },
  },
  devToolbar: { enabled: false },
});
