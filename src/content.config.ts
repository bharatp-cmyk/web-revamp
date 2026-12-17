// Content types. Each folder in src/content/ is one type; each file is one item.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const sector = z.enum(['banking-payments', 'manufacturing', 'retail', 'public-programmes', 'healthcare', 'other']);

export const collections = {
  'case-studies': defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
    schema: z.object({
      title: z.string(), tag: z.string(), summary: z.string(), sector, industry: z.string(), function: z.string().default(''),
      service: z.string().default(''), featured: z.boolean().default(false), date: z.coerce.date(), draft: z.boolean().default(false),
      metric: z.string().default(''), metricLabel: z.string().default(''), cover: z.string().default(''),
      visual: z.enum(['gauge', 'timeline', 'pipeline', 'graph', 'map', 'chat', 'scan', 'grid', 'rank']).default('pipeline'),
      who: z.object({ title: z.string(), subtitle: z.string(), shape: z.enum(['cycle', 'ladder', 'hub']), nodes: z.array(z.string()),
        cards: z.array(z.object({ label: z.string(), text: z.string(), icon: z.string().optional() })) }).optional(),
      challenge: z.object({ title: z.string(), subtitle: z.string(), story: z.array(z.string()),
        problems: z.array(z.object({ title: z.string(), text: z.string(), icon: z.string().optional() })), objectives: z.array(z.string()) }).optional(),
      built: z.object({ title: z.string(), subtitle: z.string(), verb: z.enum(['Built', 'Recommended']), visual: z.string(),
        features: z.array(z.object({ title: z.string(), text: z.string(), icon: z.string().optional() })),
        screen: z.object({ title: z.string(), rows: z.array(z.object({ label: z.string(), value: z.string(), pct: z.number() })) }) }).optional(),
      how: z.object({ title: z.string(), subtitle: z.string(), steps: z.array(z.object({ title: z.string(), text: z.string() })),
        panel: z.object({ kind: z.enum(['architecture', 'technology', 'timeline']), title: z.string(), items: z.array(z.string()) }) }).optional(),
      outcomes: z.object({ title: z.string(), subtitle: z.string(), stats: z.array(z.object({ value: z.string(), label: z.string() })),
        cards: z.array(z.object({ title: z.string(), text: z.string(), icon: z.string().optional() })) }).optional(),
      closing: z.object({ question: z.string(), offer: z.string() }).optional(),
    }),
  }),
  solutions: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/solutions' }),
    schema: z.object({
      title: z.string(), sector, order: z.number(), whoDecides: z.string(), whatWeConnect: z.string(),
      proof: z.string(), problem: z.string(), role: z.string(), summary: z.string(),
    }),
  }),
  insights: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
    schema: z.object({
      title: z.string(), category: z.enum(['AI', 'Data', 'Payments', 'Public programmes', 'Corporate and people']),
      author: z.string(), date: z.coerce.date(), summary: z.string(), readMinutes: z.number().default(5), draft: z.boolean().default(false),
      image: z.string().default(''), takeaways: z.array(z.string()).default([]),
    }),
  }),
  corner: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/corner' }),
    schema: z.object({
      title: z.string(), kind: z.string(), author: z.string(), team: z.string().default(''),
      date: z.coerce.date(), image: z.string().default(''), sample: z.boolean().default(false), draft: z.boolean().default(false),
      images: z.array(z.string()).default([]), to: z.string().default(''), figure: z.string().default(''), tags: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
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
