/*
 * 文章预览模板：复用网站的真实 tokens / base / article 样式。
 * 这些样式由 scripts/build-preview-css.mjs 合并为 /admin/preview.css。
 */
;(() => {
  const CMS = window.CMS
  if (!CMS || !window.html) return

  const html = window.html
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ]

  const formatDate = (value) => {
    if (!value) return ''

    const text = String(value)
    const plainDate = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text)
    if (plainDate)
      return `${months[Number(plainDate[2]) - 1]} ${plainDate[3]} ${plainDate[1]}`

    const date = value instanceof Date ? value : new Date(value)
    if (Number.isNaN(date.getTime())) return text.slice(0, 10)
    return `${months[date.getMonth()]} ${String(date.getDate()).padStart(2, '0')} ${date.getFullYear()}`
  }

  const MarkdownBody = ({ body }) => {
    const { useEffect, useRef } = CMS.React
    const containerRef = useRef(null)

    useEffect(() => {
      const target = containerRef.current
      if (!target) return

      target.replaceChildren()
      let destroy

      if (typeof CMS.renderRichText === 'function') {
        destroy = CMS.renderRichText(target, body || '')
      } else if (window.marked && window.DOMPurify) {
        target.innerHTML = window.DOMPurify.sanitize(
          window.marked.parse(body || '', { breaks: true, gfm: true }),
        )
      }

      return () => {
        if (typeof destroy === 'function') destroy()
      }
    }, [body])

    return html`<div class="article-body" data-key-path="body" ref=${containerRef}></div>`
  }

  const ArticlePreview = ({ entry, getAsset }) => {
    const data = entry.get('data')
    const fieldValue = (key) => data?.get(key) ?? ''
    const title = fieldValue('title') || '未命名文章'
    const abstract = fieldValue('abstract')
    const author = fieldValue('author')
    const body = fieldValue('body')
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
          <${MarkdownBody} body=${body} />
        </article>
      </div>
    `
  }

  CMS.registerPreviewStyle('/admin/preview.css', { collection: 'blog' })
  CMS.registerPreviewTemplate('blog', ArticlePreview)
})()
