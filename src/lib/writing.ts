import type { CollectionEntry } from 'astro:content'

export type BlogEntry = CollectionEntry<'blog'>

/** 与落笔列表一致：成文日期越新越靠前。 */
export function sortByDateDesc(posts: BlogEntry[]): BlogEntry[] {
  return [...posts].sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  )
}

/** 粗略估算：按约 300 字／分钟计，向上取整且至少显示 1 分钟。 */
export function readingMinutes(body: string | undefined): number {
  const characters = (body ?? '').replace(/\s+/g, '').length
  return Math.max(1, Math.ceil(characters / 300))
}
