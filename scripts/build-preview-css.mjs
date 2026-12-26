import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const styleFiles = [
  'tokens.css',
  'base.css',
  'article.css',
  'admin-preview.css',
]
const sections = styleFiles.map((name) => {
  const css = readFileSync(join(root, 'src', 'styles', name), 'utf8').trim()
  return `/* ${name} */\n${css}`
})
const target = join(root, 'public', 'admin', 'preview.css')
const banner = [
  '/*',
  ' * Generated file. Do not edit directly.',
  ' * Run `pnpm build:preview-css` to regenerate from src/styles.',
  ' */',
  '',
].join('\n')

mkdirSync(dirname(target), { recursive: true })
writeFileSync(target, `${banner}${sections.join('\n\n')}\n`, 'utf8')
console.log(`Preview CSS generated: ${target}`)
