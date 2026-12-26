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

const shiyi = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/data/shiyi' }),
  schema: z
    .object({
      isDraft: z.boolean().default(true),
      kind: z.enum(['note', 'excerpt', 'link']).default('note'),
      date: z.coerce.date(),
      title: z.string().default(''),
      url: z.union([z.literal(''), z.url()]).default(''),
      source: z.string().default(''),
    })
    .superRefine((data, ctx) => {
      if (data.kind === 'link' && !data.url) {
        ctx.addIssue({
          code: 'custom',
          path: ['url'],
          message: '链接类拾遗需要填写 url。',
        })
      }
      if (data.kind === 'link' && !data.title) {
        ctx.addIssue({
          code: 'custom',
          path: ['title'],
          message: '链接类拾遗需要填写标题。',
        })
      }
      if (data.kind === 'excerpt' && !data.source) {
        ctx.addIssue({
          code: 'custom',
          path: ['source'],
          message: '摘录类拾遗需要填写来源。',
        })
      }
    }),
})

export const collections = { blog, shiyi }
