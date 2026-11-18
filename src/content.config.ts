import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per language: src/content/cases/<lang>/<slug>.md
// The Markdown body holds the free-form write-up; the frontmatter holds the structured parts.
const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    summary: z.string(),
    kind: z.string(), // e.g. "Mission pro · Alf" / "Projet perso"
    period: z.string(),
    role: z.string(),
    team: z.string(),
    duration: z.string(),
    stack: z.array(z.string()),
    problem: z.string(),
    decision: z.string(),
    result: z.string(),
    constraints: z.array(z.string()),
    decisions: z.array(z.object({ choice: z.string(), detail: z.string(), rejected: z.string() })),
    results: z.array(z.object({ value: z.string(), label: z.string() })),
    retro: z.string(),
    shot: z.string(),
  }),
});

export const collections = { cases };
