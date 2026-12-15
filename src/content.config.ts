// Content types. Each folder in src/content/ is one type; each file is one item.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const sector = z.enum(['banking-payments', 'manufacturing', 'retail', 'public-programmes', 'other']);

export const collections = {
  'case-studies': defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
    schema: z.object({
      title: z.string(), sector, industry: z.string(), function: z.string().optional(),
      service: z.string().optional(), metric: z.string().default(''), metricLabel: z.string().default(''),
      summary: z.string(), featured: z.boolean().default(false), date: z.coerce.date(), draft: z.boolean().default(false),
    }),
  }),
  solutions: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/solutions' }),
    schema: z.object({
      title: z.string(), sector, order: z.number(), whoDecides: z.string(), whatWeConnect: z.string(),
      proof: z.string(), problem: z.string(),
      phases: z.array(z.object({ name: z.string(), text: z.string() })),
      deliverables: z.array(z.string()), outcomes: z.array(z.string()),
    }),
  }),
  insights: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
    schema: z.object({
      title: z.string(), category: z.enum(['AI', 'Public programmes', 'Corporate and people']),
      author: z.string(), date: z.coerce.date(), summary: z.string(), readMinutes: z.number().default(5), draft: z.boolean().default(false),
    }),
  }),
  corner: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/corner' }),
    schema: z.object({
      title: z.string(), kind: z.string(), author: z.string(), team: z.string().default(''),
      date: z.coerce.date(), image: z.string().default(''), sample: z.boolean().default(false), draft: z.boolean().default(false),
    }),
  }),
  testimonials: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/testimonials' }),
    schema: z.object({
      name: z.string(), role: z.string(), organisation: z.string(), video: z.string().default(''),
      quote: z.string(), date: z.coerce.date(), draft: z.boolean().default(true),
    }),
  }),
};
