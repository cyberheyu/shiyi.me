export function initArticleToc() {
  const links = Array.from(
    document.querySelectorAll<HTMLAnchorElement>(
      '[data-article-toc] a[data-toc-target]',
    ),
  )
  if (links.length === 0) return

  const update = () => {
    const threshold = window.innerHeight * 0.32
    let active = links[0]
    const atPageEnd =
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 4

    if (atPageEnd) {
      active = links[links.length - 1]
    } else {
      for (const link of links) {
        const target = document.getElementById(link.dataset.tocTarget ?? '')
        if (!target) continue
        if (target.getBoundingClientRect().top <= threshold) active = link
        else break
      }
    }

    for (const link of links) {
      if (link === active) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    }
  }

  let scheduled = false
  const scheduleUpdate = () => {
    if (scheduled) return
    scheduled = true
    requestAnimationFrame(() => {
      scheduled = false
      update()
    })
  }

  update()
  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate)
}
