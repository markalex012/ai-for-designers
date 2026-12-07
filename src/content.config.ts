import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Learning modules. One file per module per locale:
 *   src/content/modules/<locale>/<section>/<slug>.mdx
 * The `id` matches CONTENT_MAP.md and is identical across locales.
 * No modules exist yet (Phase 1 = skeleton only).
 */
const modules = defineCollection({
  loader: glob({ base: './src/content/modules', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    id: z.string(), // e.g. "2.1"
    section: z.string(), // slug from src/data/sections.json
    title: z.string(),
    description: z.string(),
    sourceLines: z.string().optional(), // e.g. "L456-L632"
    origin: z.enum(['book', 'new', 'mixed']),
    status: z.enum(['draft', 'reviewed', 'approved']),
    translation: z
      .object({ from: z.string(), reviewedBy: z.string().optional(), date: z.string().optional() })
      .optional(),
    figures: z.array(z.string()).default([]), // owner-approved figure ids only
    outdated: z
      .array(z.object({ claim: z.string(), correction: z.string(), source: z.string().url(), checked: z.string() }))
      .default([]),
  }),
});

export const collections = { modules };
