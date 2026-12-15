import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un badge n’existe que par sa preuve (cahier v3, 4.2) : sans champ « preuve », aucun badge.
const preuve = z.discriminatedUnion('type', [
  z.object({ type: z.literal('teste'), date: z.string(), captures: z.array(z.string()).min(1) }),
  z.object({ type: z.literal('notebook'), date: z.string(), lien: z.string().url() }),
  z.object({ type: z.literal('recette'), date: z.string(), source: z.string() }),
  z.object({ type: z.literal('prix'), lien: z.string().url(), consulte: z.string() }),
]);

const ligne = z.object({ etiquette: z.string(), valeur: z.string() });
const boite = z.object({ titre: z.string(), detail: z.string().optional() });

const projets = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projets' }),
  schema: z.object({
    ordre: z.number().int().positive(),
    // false : le projet n’est construit qu’hors production, avec la mention « Brouillon ».
    publie: z.boolean().default(false),
    couche: z.union([z.literal(2), z.literal(3), z.literal(4), z.literal(5), z.literal('distinction'), z.literal('methode')]),
    domaine: z.string(),
    nomCourt: z.string(),
    titre: z.string(),
    titreCarte: z.string(),
    titreNav: z.string(),
    titreOnglet: z.string(),
    description: z.string(),
    surtitre: z.string(),
    resume: z.string(),
    phrase: z.string(),
    technique: z.array(z.string()).max(6),
    etiquettes: z.object({ pilier: z.string(), techniques: z.array(z.string()).max(3) }),
    preuve: preuve.optional(),
    fiche: z.array(ligne).default([]),
    chiffres: z.array(z.object({ valeur: z.string(), libelle: z.string(), source: z.string() })).max(6).default([]),
    probleme: z.string().optional(),
    role: z.string().optional(),
    architecture: z
      .object({
        forme: z.enum(['flux', 'branches', 'ospf']),
        boites: z.array(boite).default([]),
        branches: z.array(boite).default([]),
        autour: z.string().optional(),
        zones: z.array(z.object({ zone: z.string(), detail: z.string() })).default([]),
        legende: z.string(),
      })
      .optional(),
    demarche: z.array(z.object({ titre: z.string(), texte: z.string().optional() })).default([]),
    resultats: z
      .object({
        legende: z.string().optional(),
        colonnes: z.array(z.string()).default([]),
        lignes: z.array(z.array(z.string())).default([]),
        note: z.string().optional(),
      })
      .optional(),
    // Images à ajouter dans public/img/projets/ (2 à 4 captures, légendes datées ; photos avec crédit).
    captures: z
      .array(z.object({ image: z.string(), largeur: z.number(), hauteur: z.number(), alt: z.string(), legende: z.string() }))
      .default([]),
    photos: z
      .array(z.object({ image: z.string(), largeur: z.number(), hauteur: z.number(), alt: z.string(), legende: z.string(), credit: z.string() }))
      .default([]),
    // Un paragraphe, ou une liste de limites (titre et texte).
    limites: z.union([z.string(), z.array(z.object({ titre: z.string(), texte: z.string() }))]).optional(),
    exploitation: z.string().optional(),
    appris: z.array(z.string()).default([]),
    liens: z.array(z.object({ texte: z.string(), href: z.string(), public: z.boolean() })).default([]),
  }),
});

export const collections = { projets };
