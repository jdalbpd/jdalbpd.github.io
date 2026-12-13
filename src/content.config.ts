import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Read-only: the case studies are written in the `cases-studies` repo (git submodule).
const caseStudies = defineCollection({
  loader: glob({
    // One Markdown file per project folder. The repo's root README is not matched.
    pattern: '*/*.md',
    base: './content/case-studies',
    // The folder name (e.g. "03-nexia") keeps the order the author numbered them in
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: z
    .object({
      title: z.string().optional(),
      subtitle: z.string().optional(),
      summary: z.string().optional(),
      role: z.string().optional(),
      type: z.string().optional(),
      tools: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      status: z.string().optional(),
      // Written as 2026, "2026-11" or null
      date: z.union([z.string(), z.number(), z.date()]).nullish(),
      impact_headline: z.string().optional(),
    })
    // A file with no title is not published yet; a titled one must be complete
    .refine((data) => !data.title || (data.subtitle && data.summary), {
      message: 'A case study with a title also needs "subtitle" and "summary".',
    }),
});

export const collections = { caseStudies };
