const wrapTables = (body: HTMLElement) => {
  for (const table of Array.from(body.querySelectorAll('table'))) {
    if (table.parentElement?.classList.contains('article-table-scroll'))
      continue

    const wrapper = document.createElement('div')
    wrapper.className = 'article-table-scroll'
    wrapper.tabIndex = 0
    wrapper.setAttribute('role', 'region')
    wrapper.setAttribute('aria-label', '表格，可横向滚动查看')

    table.parentElement?.insertBefore(wrapper, table)
    wrapper.append(table)
  }
}

const enhanceList = (list: Element) => {
  list.classList.add('article-reference-list')

  for (const item of Array.from(list.children)) {
    if (item.tagName !== 'LI') continue
    item.classList.add('article-reference-item')
    if (item.querySelector(':scope > .article-reference-icon')) continue

    const link = item.querySelector<HTMLAnchorElement>('a[href]')
    if (!link) continue

    let url: URL
    try {
      url = new URL(link.href)
    } catch {
      continue
    }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') continue

    const host = url.hostname.replace(/^www\./, '')
    const icon = document.createElement('span')
    icon.className = 'article-reference-icon article-reference-icon--fallback'
    icon.setAttribute('aria-hidden', 'true')

    const initial = document.createElement('span')
    initial.className = 'article-reference-fallback'
    initial.textContent = host.charAt(0).toUpperCase() || '↗'

    const image = document.createElement('img')
    image.className = 'article-reference-icon-image'
    image.src = `https://${url.hostname}/favicon.ico`
    image.alt = ''
    image.width = 18
    image.height = 18
    image.loading = 'lazy'
    image.decoding = 'async'
    image.referrerPolicy = 'no-referrer'

    image.addEventListener('load', () => icon.classList.add('has-image'), {
      once: true,
    })
    image.addEventListener('error', () => image.remove(), { once: true })

    icon.append(initial, image)
    item.prepend(icon)
  }
}

const enhanceReferences = (body: HTMLElement) => {
  const heading = Array.from(body.querySelectorAll('h2')).find(
    (node) => node.textContent?.trim() === '参考资料',
  )
  if (!heading) return

  let sibling = heading.nextElementSibling
  while (sibling && !/^H[1-6]$/.test(sibling.tagName)) {
    const list = sibling.matches('ul, ol')
      ? sibling
      : sibling.querySelector('ul, ol')
    if (list) {
      enhanceList(list)
      break
    }
    sibling = sibling.nextElementSibling
  }
}

export function initArticleEnhancements() {
  for (const body of Array.from(
    document.querySelectorAll<HTMLElement>('.article-body'),
  )) {
    wrapTables(body)
    enhanceReferences(body)
  }
}
