/*
 * 文章预览模板：复用网站的真实 tokens / base / article 样式。
 * 这些样式由 scripts/build-preview-css.mjs 合并为 /admin/preview.css。
 */
;(() => {
  const CMS = window.CMS
  if (!CMS || !window.html) return

  const html = window.html
  const pad = (value) => String(value).padStart(2, '0')

  const formatDate = (value) => {
    if (!value) return ''

    const text = String(value)
    const plainDate = /^(\d{4})-(\d{2})-(\d{2})(?:$|T)/.exec(text)
    if (plainDate) return `${plainDate[1]}.${plainDate[2]}.${plainDate[3]}`

    const date = value instanceof Date ? value : new Date(value)
    if (Number.isNaN(date.getTime()))
      return text.slice(0, 10).replaceAll('-', '.')
    return `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())}`
  }

  const ArticlePreview = ({ entry, getAsset, widgetFor }) => {
    const data = entry.get('data')
    const fieldValue = (key) => data?.get(key) ?? ''
    const title = fieldValue('title') || '未命名文章'
    const abstract = fieldValue('abstract')
    const author = fieldValue('author')
    const dateText = formatDate(fieldValue('date'))
    const originalCover = fieldValue('coverImage')
    let coverUrl = originalCover

    if (originalCover && getAsset) {
      try {
        const asset = getAsset(originalCover)
        if (asset?.url) coverUrl = asset.url
      } catch {
        coverUrl = originalCover
      }
    }

    return html`
      <div class="preview-page">
        <article class="article">
          ${
            coverUrl
              ? html`<div class="article-cover">
                <img class="article-cover-image" src=${coverUrl} alt=${title} />
              </div>`
              : null
          }
          <header class="article-header">
            <h1 class="article-title" data-key-path="title">${title}</h1>
            ${
              abstract
                ? html`<p class="article-abstract" data-key-path="abstract">${abstract}</p>`
                : null
            }
            <div class="article-meta">
              ${dateText ? html`<span>${dateText}</span>` : null}
              ${dateText && author ? html`<span class="article-meta-gap" aria-hidden="true"></span>` : null}
              ${author ? html`<span>${author}</span>` : null}
            </div>
          </header>
          <div class="article-body" data-key-path="body">${widgetFor('body')}</div>
        </article>
      </div>
    `
  }

  CMS.registerPreviewStyle('/admin/preview.css', { collection: 'blog' })
  CMS.registerPreviewTemplate('blog', ArticlePreview)
})()
