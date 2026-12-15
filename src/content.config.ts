import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
    image: z.url(),
    imageAlt: z.string(),
    store: z.enum(['itch', 'steam', 'other']).default('itch'),
    storeUrl: z.url().optional(),
    itchUrl: z.url().optional(),
    widgetUrl: z.url().optional(),
    widgetWidth: z.number().int().positive().optional(),
    widgetHeight: z.number().int().positive().optional(),
    playableUrl: z.url().optional(),
    credits: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, blog };