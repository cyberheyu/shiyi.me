import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'
import { glob } from 'astro/loaders'

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/data/blog' }),
  schema: z.object({
    isDraft: z.boolean().default(false),
    isFeatured: z.boolean().default(false),
    title: z.string().min(1),
    abstract: z.string().default(''),
    date: z.coerce.date(),
    author: z.string().default('Anonymous'),
    tags: z.array(z.string()).default([]),
    coverImage: z.string().default(''),
  }),
})

export const collections = { blog }
