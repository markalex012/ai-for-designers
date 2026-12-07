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
    hero: z.string().optional(), // figure id shown at the top of the module
    order: z.number().optional(), // position inside the section (defaults to id order)
    figures: z.array(z.string()).default([]), // figure ids used in the module
    outdated: z
      .array(z.object({ claim: z.string(), correction: z.string(), source: z.string().url(), checked: z.string() }))
      .default([]),
  }),
});

/**
 * Section introductions (book part intros + section hero). One file per section per locale:
 *   src/content/intros/<locale>/<section>.mdx
 */
const intros = defineCollection({
  loader: glob({ base: './src/content/intros', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    section: z.string(),
    hero: z.string().optional(),
    sourceLines: z.string().optional(),
    origin: z.enum(['book', 'new', 'mixed']),
    status: z.enum(['draft', 'reviewed', 'approved']),
  }),
});

export const collections = { modules, intros };
