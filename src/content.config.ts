import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per language: src/content/cases/<lang>/<slug>.md
// The Markdown body holds the free-form write-up; the frontmatter holds the structured parts.
const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      title: z.string(),
      summary: z.string(),
      hook: z.string().optional(), // short teaser line shown above the summary on the detail page
      kind: z.string(), // e.g. "Mission pro · Alf" / "Projet perso"
      category: z.array(z.enum(['pro', 'perso'])).min(1), // can hold both; drives the Pro / Perso filter on the home list
      period: z.string(),
      role: z.string(),
      team: z.string(),
      duration: z.string(),
      stack: z.array(z.string()),
      problem: z.string(),
      decision: z.string(),
      problemLabel: z.enum(['problem', 'need']).optional(), // heading of the first section: "Problème" (default) or "Besoin"
      link: z.object({ url: z.url(), label: z.string() }).optional(), // project page / store / repo, shown in the left column
      constraintsLabel: z.string().optional(), // overrides the "Contraintes" heading when the list is something else (e.g. "Ce que j'évite absolument")
      constraints: z.array(z.string()).optional(),
      decisions: z.array(z.object({ choice: z.string(), detail: z.string(), rejected: z.string().optional() })),
      result: z.string().optional(), // text outcome (may be a lesson, a stop decision…)
      results: z.array(z.object({ value: z.string(), label: z.string() })).optional(), // figures; at least one of result / results is required
      retro: z.string().optional(),
      related: z.array(z.object({ slug: z.string(), note: z.string() })).optional(), // other case studies to read next: slug (same in both languages) + one sentence on the link
      shot: z.string(),
      diagram: z.enum(['pipeline', 'graphql-architecture', 'monorepo-layers', 'roles-model', 'billing-backoffice', 'printing-flow', 'git-workflow', 'web-standards', 'zwift-bridge', 'ia-workflow', 'site-architecture']).optional(), // inline SVG shown instead of the placeholder frame
      images: z.array(z.object({ src: image(), alt: z.string() })).max(5).optional(), // real screenshots, shown instead of the diagram/placeholder
      imagesLayout: z.enum(['phone', 'desktop']).optional(), // frame style for `images`: phone (default) or browser window
    }).refine((d) => d.result || d.results?.length, { message: 'A case needs a result: `result` (text) and/or `results` (figures)' }),
});

export const collections = { cases };
