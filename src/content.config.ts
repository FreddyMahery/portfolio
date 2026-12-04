import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projets = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projets' }),
  schema: z.object({
    ordre: z.number().int().positive(),
    nomCourt: z.string(),
    titre: z.string(),
    titreOnglet: z.string(),
    description: z.string(),
    surtitre: z.string(),
    resume: z.string(),
  }),
});

export const collections = { projets };
