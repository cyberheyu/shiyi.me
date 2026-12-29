import { expect, test } from '@playwright/test'

const specimen = '/writing/typography-test/'

const writingOrder = [
  'astro-refactor',
  'typography-test',
  '2026-2-1',
  'yi-guan-wu-si',
  'jiu-gui-huan-xiang',
  'jia-chen-jie-yu',
  'follow-ding',
  'type055',
  'chun-fen',
  'isandav',
  'jing-zhe',
  'yu-shui',
  'yuan-xiao-jie',
  'li-chun',
  'da-han',
  'grideaweb',
  'xiao-han',
  'he-tang',
  'huo-guo',
  'dong-zhi',
  'morocco',
]

test('首页展示品牌、三个栏目入口与最新内容', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('是宜')
  await expect(
    page.getByRole('heading', { level: 1, name: '是宜' }),
  ).toBeVisible()
  await expect(page.locator('.home-tagline')).toHaveText(
    '浮生若梦，宜写，宜拾，宜留。',
  )
  await expect(page.locator('.home-intro')).toContainText('把认真写下的')
  await expect(page.locator('.home-kicker')).toHaveCount(0)
  await expect(page.locator('footer')).toHaveCount(0)
  await expect(page.locator('img.home-seal')).toHaveAttribute(
    'src',
    '/home-stamp.svg',
  )
  await expect(page.locator('.home-hero-copy > h1')).toHaveCount(1)
  await expect(page.locator('.home-hero > img.home-seal')).toHaveCount(1)

  const portals = page.locator('.home-portal')
  await expect(portals).toHaveCount(3)
  await expect(portals.locator('h2')).toHaveText(['落笔', '拾遗', '定格'])
  await expect(portals.locator('.home-portal-desc')).toHaveText([
    '把日子与念头，认真写下来。',
    '读到、想到、舍不得丢掉的。',
    '摄影以寄情。',
  ])
  expect(
    await portals.evaluateAll((links) =>
      links.map((link) => link.getAttribute('href')),
    ),
  ).toEqual(['/writing/', '/notes/', '/photos/'])
  await expect(portals.nth(0)).toContainText('21 篇文章')
  await expect(portals.nth(0)).toContainText('给拾遗换一副骨架')
  await expect(portals.nth(1)).toContainText('13 则短笺')
  await expect(portals.nth(1)).toContainText('尽我所能，也敬我不能。')
  await expect(portals.nth(2)).toContainText('2 张照片')
  await expect(portals.nth(2)).toContainText('心中的白月光')

  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    '浮生若梦，宜写，宜拾，宜留。',
  )
})

test('首页与各栏目内容以页面中轴居中', async ({ page }) => {
  const checkAxis = async (route: string, selectors: string[]) => {
    await page.goto(route, { waitUntil: 'domcontentloaded' })
    const boxes = await page.evaluate((list) => {
      return list.map((selector) => {
        const element = document.querySelector(selector)
        if (!element) throw new Error(`缺少对齐元素：${selector}`)
        const rect = element.getBoundingClientRect()
        return {
          selector,
          offset: Math.abs(rect.left + rect.right - innerWidth),
        }
      })
    }, selectors)
    for (const box of boxes) {
      expect(box.offset, box.selector).toBeLessThanOrEqual(2)
    }
  }

  await checkAxis('/', ['.home', '.home-hero', '.home-portals'])
  await expect(page.locator('.home-hero-copy')).toHaveCSS('text-align', 'left')
  await expect(page.locator('.home-hero')).toHaveCSS(
    'justify-content',
    'space-between',
  )
  await checkAxis('/writing/', ['.archive-column', '.page-intro', '.post-list'])
  await checkAxis('/notes/', ['.archive-column', '.page-intro', '.shiyi-list'])
  await checkAxis('/photos/', ['.page-intro', '.gallery'])
  await checkAxis('/writing/astro-refactor/', ['.article', '.article-return'])
})

test('落笔列表以年份水印分组并显示日期与阅读时长', async ({ page }) => {
  await page.goto('/writing/')
  await expect(page).toHaveTitle('落笔 · 是宜')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('落笔')
  await expect(page.locator('.page-intro p')).toHaveText(
    '把日子与念头，认真写下来。',
  )
  await expect(page.locator('.year-group')).toHaveCount(7)
  await expect(page.locator('.year-group h2')).toHaveText([
    '2026 年',
    '2025 年',
    '2024 年',
    '2023 年',
    '2022 年',
    '2021 年',
    '2018 年',
  ])
  await expect(page.locator('.year-group__watermark')).toHaveText([
    '2026',
    '2025',
    '2024',
    '2023',
    '2022',
    '2021',
    '2018',
  ])
  await expect(page.locator('.year-count')).toHaveCount(0)
  await expect(page.locator('.year-heading')).toHaveCount(0)
  await expect(page.locator('.year-group__watermark').first()).toHaveCSS(
    'opacity',
    '0.1',
  )
  await expect(page.locator('.year-group__watermark').first()).toHaveCSS(
    'color',
    'rgba(0, 0, 0, 0)',
  )
  await expect(page.locator('.year-group__watermark').first()).toHaveCSS(
    'font-weight',
    '700',
  )
  await expect(page.locator('.post-item')).toHaveCount(21)
  await expect(page.locator('.post-item__title')).toHaveCount(21)
  await expect(page.locator('.rare-earth-badge, .article-series')).toHaveCount(
    0,
  )
  await expect(page.locator('.post-item__title').first()).toContainText(
    '给拾遗换一副骨架',
  )
  await expect(page.locator('.post-item__title').first()).toHaveCSS(
    'font-size',
    '18px',
  )
  await expect(page.locator('.post-item__title').first()).toHaveCSS(
    'font-weight',
    '400',
  )
  await expect(page.locator('.post-item').first()).toHaveAttribute(
    'href',
    '/writing/astro-refactor',
  )
  await expect(page.locator('.post-item__meta').first()).toHaveText(
    /12\.26\s*·\s*约 \d+ 分钟/,
  )
  for (const text of await page.locator('.post-item__meta').allTextContents()) {
    expect(text).toMatch(/^\d{2}\.\d{2}\s*·\s*约 \d+ 分钟$/)
  }
})

test('年份水印保持在版心内并与首条文章轻微重叠', async ({ page }) => {
  await page.goto('/writing/')

  const measure = () =>
    page.evaluate(() => {
      const find = (selector: string) => {
        const element = document.querySelector<HTMLElement>(selector)
        if (!element) throw new Error(`缺少列表元素：${selector}`)
        return element
      }
      const column = find('.archive-column')
      const watermark = find('.year-group__watermark')
      const columnRect = column.getBoundingClientRect()
      const watermarkRect = watermark.getBoundingClientRect()
      const titleRect = find('.post-item__title').getBoundingClientRect()
      return {
        columnLeft: columnRect.left,
        columnRight: columnRect.right,
        watermarkLeft: watermarkRect.left,
        watermarkRight: watermarkRect.right,
        watermarkTop: watermarkRect.top,
        watermarkBottom: watermarkRect.bottom,
        titleTop: titleRect.top,
      }
    })

  for (const width of [null, 320]) {
    if (width) await page.setViewportSize({ width, height: 700 })
    const layout = await measure()
    expect(layout.watermarkLeft).toBeGreaterThanOrEqual(layout.columnLeft - 0.5)
    expect(layout.watermarkRight).toBeLessThanOrEqual(layout.columnRight + 0.5)
    expect(layout.titleTop).toBeLessThan(layout.watermarkBottom - 8)
    expect(layout.titleTop).toBeGreaterThan(layout.watermarkTop)
  }
})

test('非文章页沿用文章的字体角色', async ({ page }) => {
  await page.goto('/writing/')
  const pageIntro = await page.evaluate(() => {
    const read = (selector: string) => {
      const node = document.querySelector(selector)
      if (!node) throw new Error(`Missing ${selector}`)
      const style = getComputedStyle(node)
      return {
        fontFamily: style.fontFamily,
        fontSize: style.fontSize,
        fontWeight: style.fontWeight,
        lineHeight: style.lineHeight,
        color: style.color,
        letterSpacing: style.letterSpacing,
      }
    }
    return {
      title: read('.page-intro h1'),
      lead: read('.page-intro p'),
      item: read('.post-item__title'),
      date: read('.post-list time'),
      bodyLineHeight: getComputedStyle(document.body).lineHeight,
    }
  })
  await expect(page.locator('.post-item__title').first()).toHaveCSS(
    'font-weight',
    '400',
  )
  await page.locator('.post-item__title').first().hover()
  await expect(page.locator('.post-item__title').first()).toHaveCSS(
    'color',
    'rgb(75, 95, 114)',
  )
  await expect(page.locator('.post-item__title').first()).toHaveCSS(
    'text-decoration-line',
    'underline',
  )

  await page.goto(specimen)
  const articleType = await page.evaluate(() => {
    const read = (selector: string) => {
      const node = document.querySelector(selector)
      if (!node) throw new Error(`Missing ${selector}`)
      const style = getComputedStyle(node)
      return {
        fontFamily: style.fontFamily,
        fontSize: style.fontSize,
        fontWeight: style.fontWeight,
        lineHeight: style.lineHeight,
        color: style.color,
        letterSpacing: style.letterSpacing,
      }
    }
    return {
      title: read('.article-title'),
      lead: read('.article-abstract'),
      body: read('.article-body p'),
      meta: read('.article-meta'),
    }
  })

  expect(pageIntro.title).toEqual(articleType.title)
  expect(pageIntro.lead).toEqual(articleType.lead)
  expect(pageIntro.item.fontFamily).toBe(articleType.body.fontFamily)
  expect(pageIntro.date.fontSize).toBe(articleType.meta.fontSize)
  expect(pageIntro.date.lineHeight).toBe(articleType.meta.lineHeight)
  expect(pageIntro.bodyLineHeight).toBe('28px')

  await page.goto('/photos/')
  await expect(page.locator('.photo-card').first()).toHaveCSS(
    'background-color',
    'rgba(0, 0, 0, 0)',
  )
  await expect(page.locator('.photo-meta').first()).toHaveCSS(
    'font-size',
    '14px',
  )
  await expect(page.locator('.photo-name').first()).toHaveCSS(
    'font-weight',
    '400',
  )
})

test('定格以宽幅编辑网格呈现风景与竖幅照片', async ({ page }, testInfo) => {
  await page.goto('/photos/')
  await expect(page).toHaveTitle('定格 · 是宜')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('定格')
  await expect(page.locator('.page-intro p')).toHaveText('摄影以寄情。')
  await expect(page.locator('.photo-card')).toHaveCount(2)
  await expect(page.locator('.photo-card--wide')).toHaveCount(1)
  await expect(page.locator('.photo-card--tall')).toHaveCount(1)
  await expect(page.locator('.photo-meta time')).toHaveText([
    '2022.01.01',
    '2024.11.08',
  ])

  const firstImage = page.locator('.photo-card--wide img')
  const secondImage = page.locator('.photo-card--tall img')
  await expect(firstImage).toHaveAttribute('width', '6092')
  await expect(firstImage).toHaveAttribute('height', '3904')
  await expect(firstImage).toHaveAttribute('loading', 'eager')
  await expect(secondImage).toHaveAttribute('width', '1279')
  await expect(secondImage).toHaveAttribute('height', '1706')
  await expect(secondImage).toHaveAttribute('loading', 'lazy')
  await expect(page.locator('.photo-image').first()).toHaveCSS(
    'border-radius',
    '12px',
  )

  const layout = await page.evaluate(() => {
    const gallery = document.querySelector('.gallery')?.getBoundingClientRect()
    const cards = [...document.querySelectorAll('.photo-card')].map((card) => {
      const rect = card.getBoundingClientRect()
      const image = card.querySelector('img')?.getBoundingClientRect()
      if (!image) throw new Error('定格卡片缺少图片')
      return {
        left: rect.left,
        right: rect.right,
        top: rect.top,
        bottom: rect.bottom,
        width: rect.width,
        imageTop: image.top,
        imageLeft: image.left,
        imageRight: image.right,
        imageHeight: image.height,
      }
    })
    return { gallery, cards }
  })

  if (!layout.gallery || layout.cards.length !== 2) {
    throw new Error('定格缺少画廊或照片')
  }

  if (testInfo.project.name === 'desktop') {
    expect(Math.round(layout.gallery.width)).toBe(976)
    expect(layout.cards[0].width).toBeGreaterThan(layout.cards[1].width)
    expect(layout.cards[0].imageRight).toBeLessThan(layout.cards[1].imageLeft)
    expect(
      Math.abs(layout.cards[0].imageTop - layout.cards[1].imageTop),
    ).toBeLessThan(1)
    expect(
      Math.abs(layout.cards[0].imageHeight - layout.cards[1].imageHeight),
    ).toBeLessThan(3)
  } else {
    expect(Math.round(layout.cards[0].width)).toBe(345)
    expect(Math.round(layout.cards[1].width)).toBe(345)
    expect(layout.cards[1].top).toBeGreaterThan(layout.cards[0].bottom)
  }
})

test('可见日期统一使用点分格式并保留标准 datetime', async ({ page }) => {
  const dottedDate = /^\d{4}\.\d{2}\.\d{2}$/
  const compactDate = /^\d{2}\.\d{2}$/

  await page.goto('/writing/')
  await expect(page.locator('.post-list time').first()).toHaveText('12.26')
  await expect(page.locator('.post-list time').first()).toHaveAttribute(
    'datetime',
    /^2026-12-26T/,
  )
  for (const text of await page.locator('.post-list time').allTextContents()) {
    expect(text).toMatch(compactDate)
  }

  await page.goto('/writing/astro-refactor/', { waitUntil: 'domcontentloaded' })
  const articleTime = page.locator('.article-meta time')
  await expect(articleTime).toHaveText('2026.12.26')
  await expect(articleTime).toHaveAttribute('datetime', /^2026-12-26T/)

  await page.goto('/notes/')
  await expect(page.locator('.shiyi-meta time').first()).toHaveText(
    '2026.12.28',
  )
  for (const text of await page.locator('.shiyi-meta time').allTextContents()) {
    expect(text).toMatch(dottedDate)
  }

  await page.goto('/photos/')
  await expect(page.locator('.photo-meta time').first()).toHaveText(
    '2022.01.01',
  )
})

test('每篇文章的上一篇与下一篇跟随落笔列表顺序', async ({ page }) => {
  test.setTimeout(90_000)
  await page.goto('/writing/')
  const rows = await page.locator('.post-item').evaluateAll((items) =>
    items.map((item) => ({
      title: item.querySelector('.post-item__title')?.textContent?.trim() ?? '',
      href: item.getAttribute('href') ?? '',
    })),
  )
  expect(rows.map((row) => row.href)).toEqual(
    writingOrder.map((slug) => `/writing/${slug}`),
  )

  for (const [index, row] of rows.entries()) {
    const newer = rows[index - 1]
    const older = rows[index + 1]

    await page.goto(row.href, { waitUntil: 'domcontentloaded' })
    await expect(page.locator('h1')).toHaveText(row.title)
    await expect(
      page.locator('.article > .article-body + .article-pager'),
    ).toHaveCount(1)
    await expect(page.locator('.article-pager')).toHaveAttribute(
      'aria-label',
      '文章导航',
    )
    await expect(page.locator('.article-pager__link')).toHaveCount(
      Number(Boolean(newer)) + Number(Boolean(older)),
    )

    if (newer) {
      const previous = page.locator('.article-pager__link--previous')
      await expect(previous).toHaveAttribute('href', newer.href)
      await expect(previous).toHaveAttribute('rel', 'prev')
      await expect(previous.locator('.article-pager__label')).toHaveText(
        '上一篇',
      )
      await expect(previous.locator('.article-pager__title')).toHaveText(
        newer.title,
      )
    } else {
      await expect(page.locator('.article-pager__link--previous')).toHaveCount(
        0,
      )
    }

    if (older) {
      const next = page.locator('.article-pager__link--next')
      await expect(next).toHaveAttribute('href', older.href)
      await expect(next).toHaveAttribute('rel', 'next')
      await expect(next.locator('.article-pager__label')).toHaveText('下一篇')
      await expect(next.locator('.article-pager__title')).toHaveText(
        older.title,
      )
    } else {
      await expect(page.locator('.article-pager__link--next')).toHaveCount(0)
    }
  }
})

test('文章导航在正文之后，并在版心左右两端对齐', async ({ page }) => {
  await page.goto('/writing/typography-test/')
  const layout = await page.evaluate(() => {
    const rect = (selector: string) => {
      const element = document.querySelector<HTMLElement>(selector)
      if (!element) throw new Error(`缺少文章导航元素：${selector}`)
      const bounds = element.getBoundingClientRect()
      return {
        left: bounds.left,
        right: bounds.right,
        top: bounds.top,
        bottom: bounds.bottom,
      }
    }
    return {
      article: rect('.article'),
      body: rect('.article-body'),
      pager: rect('.article-pager'),
      previous: rect('.article-pager__link--previous'),
      next: rect('.article-pager__link--next'),
      returnLink: rect('.article-return'),
    }
  })

  expect(layout.pager.top).toBeGreaterThanOrEqual(layout.body.bottom)
  expect(layout.returnLink.top).toBeGreaterThanOrEqual(layout.pager.bottom)
  expect(Math.abs(layout.previous.left - layout.article.left)).toBeLessThan(0.5)
  expect(Math.abs(layout.next.right - layout.article.right)).toBeLessThan(0.5)
  expect(layout.previous.right).toBeLessThan(layout.next.left)
  expect(Math.abs(layout.previous.top - layout.next.top)).toBeLessThan(0.5)
})

test('上一篇与下一篇链接打开相邻文章', async ({ page }) => {
  await page.goto('/writing/')
  const titles = await page.locator('.post-item__title').allTextContents()

  await page.goto('/writing/typography-test/')
  const previous = page.locator('.article-pager__link--previous')
  const next = page.locator('.article-pager__link--next')
  await expect(previous.locator('.article-pager__title')).toHaveText(titles[0])
  await expect(next.locator('.article-pager__title')).toHaveText(titles[2])

  await previous.click()
  await expect(page).toHaveURL(/\/writing\/astro-refactor\/?$/)
  await expect(page.locator('h1')).toHaveText(titles[0])

  await page.goto('/writing/typography-test/')
  await page.locator('.article-pager__link--next').click()
  await expect(page).toHaveURL(/\/writing\/2026-2-1\/?$/)
  await expect(page.locator('h1')).toHaveText(titles[2])
})

test('拾遗栏目展示短记、摘录与外部链接', async ({ page }) => {
  await page.goto('/notes/')
  await expect(page).toHaveTitle('拾遗 · 是宜')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('拾遗')
  await expect(page.locator('.page-intro p')).toHaveText(
    '读到、想到、舍不得丢掉的。',
  )
  await expect(page.locator('.shiyi-entry')).toHaveCount(13)
  await expect(page.locator('.shiyi-entry--note')).toHaveCount(6)
  await expect(page.locator('.shiyi-entry--excerpt')).toHaveCount(4)
  await expect(page.locator('.shiyi-entry--link')).toHaveCount(3)

  const first = page.locator('.shiyi-entry').first()
  await expect(first).toHaveAttribute('class', /shiyi-entry--note/)
  await expect(first.locator('.shiyi-kind')).toHaveText('短记')
  await expect(first).toContainText('尽我所能，也敬我不能。')

  await expect(page.locator('.shiyi-entry--excerpt .shiyi-source')).toHaveCount(
    4,
  )
  const externalLink = page.locator('.shiyi-entry--link').first().locator('a')
  await expect(externalLink).toHaveAttribute(
    'href',
    'https://docs.astro.build/',
  )
  await expect(externalLink).toHaveAttribute('target', '_blank')
  await expect(externalLink).toHaveAttribute('rel', /noopener/)

  await page.goto('/')
  await expect(page.locator('.site-brand')).toHaveAttribute(
    'aria-label',
    '是宜首页',
  )
  await expect(page.locator('.site-nav-link[href="/notes"]')).toContainText(
    '拾遗',
  )
})

test('旧的 blog 与 shiyi 地址已移除', async ({ request }) => {
  for (const path of [
    '/blog/',
    '/blog/typography-test/',
    '/shiyi/',
    '/shiyi',
    '/_redirects',
  ]) {
    expect((await request.get(path)).status(), path).toBe(404)
  }
})

test('404 页面保持一致风格并提供返回入口', async ({ page }) => {
  const response = await page.goto('/this-page-does-not-exist/', {
    waitUntil: 'domcontentloaded',
  })
  expect(response?.status()).toBe(404)
  await expect(page).toHaveTitle('页面未找到 · 是宜')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('此页已散佚')
  await expect(page.locator('.not-found-kicker')).toHaveText('页面未找到')
  await expect(page.locator('.not-found-number')).toHaveText('404')
  await expect(page.locator('.not-found-number')).toHaveAttribute(
    'aria-hidden',
    'true',
  )
  expect(
    await page
      .locator('.not-found-nav a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href'))),
  ).toEqual(['/', '/writing/', '/notes/', '/photos/'])
  await expect(page.locator('footer')).toHaveCount(0)
  await expect(page.locator('body')).not.toHaveCSS('overflow-x', 'scroll')
})

test('RSS 使用是宜品牌和新文章地址，且不混入拾遗', async ({ request }) => {
  const response = await request.get('/rss.xml')
  expect(response.ok()).toBe(true)
  const rss = await response.text()
  expect(rss).toContain('<title>是宜</title>')
  expect(rss).toContain(
    '<description>浮生若梦，宜写，宜拾，宜留。</description>',
  )
  expect(rss).toContain('<link>https://shiyi.me/writing/astro-refactor/</link>')
  expect(rss).not.toContain('<link>https://shiyi.me/blog/')
  expect(rss).not.toContain('人生如逆旅')
})

test('文章语义、目录与增强模块', async ({ page }, testInfo) => {
  await page.goto(specimen)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    '排版与格式测试：常用内容格式一次看全',
  )
  await expect(page.locator('.article-body h2')).toHaveCount(10)
  await expect(page.locator('.article-body h6')).toHaveCount(1)
  await expect(page.locator('.article-toc-link')).toHaveCount(10)
  await expect(page.locator('.article-table-scroll')).toHaveCount(2)
  await expect(page.locator('.article-reference-item')).toHaveCount(4)
  await expect(
    page.locator('[data-article-feedback], .article-feedback'),
  ).toHaveCount(0)
  await expect(page.locator('figure img')).toHaveCount(1)

  if (testInfo.project.name === 'desktop') {
    await expect(page.locator('.article-toc')).toHaveCSS('display', 'block')
    await page.locator('#参考资料').scrollIntoViewIfNeeded()
    await expect(
      page.locator('.article-toc-link[aria-label="参考资料"]'),
    ).toHaveAttribute('aria-current', 'location')
  } else {
    await expect(page.locator('.article-toc')).toHaveCSS('display', 'none')
  }
})

test('排版版心与非文字块宽度', async ({ page }, testInfo) => {
  await page.goto(specimen)
  const article = await page.locator('article.article').boundingBox()
  const cover = await page.locator('.article-cover').boundingBox()
  const paragraph = await page.locator('.article-body p').first().boundingBox()
  const code = await page.locator('.article-body pre').first().boundingBox()
  const figure = await page.locator('.article-body figure').boundingBox()
  const table = await page
    .locator('.article-table-scroll')
    .first()
    .boundingBox()

  if (!article || !cover || !paragraph || !code || !figure || !table) {
    throw new Error('缺少需要检查的排版元素')
  }

  const expected = testInfo.project.name === 'desktop' ? 640 : 345
  const media = testInfo.project.name === 'desktop' ? 720 : 345
  expect(Math.round(article.width)).toBe(expected)
  expect(Math.round(paragraph.width)).toBe(expected)
  expect(Math.round(cover.width)).toBe(media)
  expect(Math.round(code.width)).toBe(media)
  expect(Math.round(figure.width)).toBe(media)
  expect(Math.round(table.width)).toBe(media)

  if (testInfo.project.name === 'desktop') {
    expect(Math.round(article.x + article.width / 2)).toBe(720)
    expect(Math.round(cover.x)).toBe(360)
  }
})

test('图片居中、段落与代码块样式', async ({ page }) => {
  await page.goto(specimen)
  const geometry = await page.evaluate(() => {
    const image = document.querySelector<HTMLImageElement>(
      '.article-body p > img',
    )
    const parent = image?.parentElement
    const paragraph = document.querySelector<HTMLElement>('.article-body p')
    const code = document.querySelector<HTMLElement>(
      '.article-body :not(pre) > code',
    )
    if (!image || !parent || !paragraph || !code) {
      throw new Error('缺少图片或行内样式测试元素')
    }
    const imageRect = image.getBoundingClientRect()
    const parentRect = parent.getBoundingClientRect()
    const paragraphRect = paragraph.getBoundingClientRect()
    const paragraphRange = document.createRange()
    paragraphRange.selectNodeContents(paragraph)
    const lineWidths = [...paragraphRange.getClientRects()].map(
      (rect) => rect.width,
    )
    const wrappingElements = document.querySelectorAll(
      '.article-abstract, .article-body p, .article-body figcaption',
    )
    return {
      imageOffset:
        imageRect.left +
        imageRect.width / 2 -
        (parentRect.left + parentRect.width / 2),
      imageDisplay: getComputedStyle(image).display,
      paragraphFontSize: getComputedStyle(paragraph).fontSize,
      paragraphLineHeight: getComputedStyle(paragraph).lineHeight,
      codeFontSize: getComputedStyle(code).fontSize,
      codeRadius: getComputedStyle(code).borderRadius,
      paragraphWidth: paragraphRect.width,
      longestLineWidth: Math.max(...lineWidths),
      textWraps: [...wrappingElements].map(
        (el) => getComputedStyle(el).textWrap,
      ),
    }
  })

  expect(Math.abs(geometry.imageOffset)).toBeLessThanOrEqual(1)
  expect(geometry.imageDisplay).toBe('block')
  expect(geometry.paragraphFontSize).toBe('16px')
  expect(geometry.paragraphLineHeight).toBe('28px')
  expect(Math.round(Number.parseFloat(geometry.codeFontSize))).toBe(14)
  expect(geometry.codeRadius).not.toBe('0px')
  expect(geometry.textWraps).not.toContain('pretty')
  expect(geometry.longestLineWidth).toBeGreaterThanOrEqual(
    geometry.paragraphWidth - 32,
  )
})

test('深色模式与安静链接', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto(specimen)
  await expect(page.locator('body')).toHaveCSS(
    'background-color',
    'rgb(29, 30, 32)',
  )
  await expect(page.locator('.article-back-link')).toHaveCSS(
    'color',
    'rgb(184, 199, 217)',
  )
  await expect(page.locator('.article-back-link')).toHaveCSS(
    'text-decoration-line',
    'none',
  )
  await expect(page.locator('.article-back-link')).toHaveCSS(
    'align-items',
    'center',
  )
  await expect(page.locator('footer')).toHaveCount(0)
})

test('所有文章在 320px 下没有页面级横向溢出', async ({ page }) => {
  test.skip(
    test.info().project.name === 'mobile',
    '由桌面与 WebKit 项目覆盖 320px 视口',
  )
  await page.setViewportSize({ width: 320, height: 900 })
  await page.goto('/writing/')
  const routes = await page
    .locator('.post-item')
    .evaluateAll((links) =>
      links.map((link) => new URL((link as HTMLAnchorElement).href).pathname),
    )
  expect(routes).toHaveLength(21)

  for (const route of routes) {
    await page.goto(route, { waitUntil: 'domcontentloaded' })
    const widths = await page.evaluate(() => ({
      client: document.documentElement.clientWidth,
      scroll: document.documentElement.scrollWidth,
    }))
    expect(widths.scroll, route).toBe(widths.client)
  }
})

test('写作后台作为静态入口可用', async ({ request }) => {
  const admin = await request.get('/admin/index.html')
  expect(admin.ok()).toBe(true)
  const html = await admin.text()
  expect(html).toContain('@sveltia/cms@5.23.0/dist/sveltia-cms.js')
  expect(html).toContain('kubai-icons@0.36.0/dist/cdn/element.js')
  expect(html).toContain('noindex')
  expect(html).toContain('/admin/admin.css')
  expect(html).toContain('/admin/preview.js')
  expect(html).toContain('/admin/admin-icons.js')

  const config = await request.get('/admin/config.yml')
  expect(config.ok()).toBe(true)
  const yaml = await config.text()
  expect(yaml).toContain('repo: cyberheyu/shiyi.me')
  expect(yaml).toContain('folder: src/data/blog')
  expect(yaml).toContain('format: yaml-frontmatter')
  expect(yaml).toContain('media_folder: public/uploads')
  expect(yaml).toContain('widget: markdown')
  expect(yaml).toContain('auth_methods: [token]')
  expect(yaml).toContain('app_title: 是宜 · 写作后台')
  expect(yaml).toContain('folder: src/data/shiyi')
  expect(yaml).toContain('label: 拾遗')
  expect(yaml).toContain('file: src/data/photos/photos.json')
  expect(yaml).toContain('name: shape')
  expect(yaml).toContain('value: square')
  expect(yaml).not.toContain('name: series')
  expect(yaml).toContain('border_radius: 12')
  expect(yaml).toContain('Noto Sans SC')
  expect(yaml).toContain('icon: article')
  expect(yaml).toContain('icon: edit_note')
  expect(yaml).toContain('icon: photo_library')
  expect(yaml).toContain('field_groups:')
  expect(yaml).toContain("preview_path: '/writing/{{slug}}'")
  expect(yaml).toContain('default_sort: desc')
  expect(yaml).toContain('show_preview_links: false')
  expect(yaml).toContain('condition: { field: kind, eq: link }')
  expect(yaml).toContain('condition: { field: kind, eq: excerpt }')
  expect(yaml).toContain('singletons:')
  expect(yaml).toContain('file: src/data/photos/photos.json')
  expect(yaml).not.toContain('label: 照片与图注')

  const adminCss = await request.get('/admin/admin.css')
  expect(adminCss.ok()).toBe(true)
  const adminCssText = await adminCss.text()
  expect(adminCssText).toContain('[data-key-path="title"] input')
  expect(adminCssText).toContain('[data-field-type="markdown"]')
  expect(adminCssText).toContain('--admin-article-heading')
  expect(adminCssText).toContain('--admin-shadow-sm')
  expect(adminCssText).toContain('.container.app-frame')
  expect(adminCssText).toContain('.field-groups')
  expect(adminCssText).toContain('.table-view')
  expect(adminCssText).toContain('.kubai-host')

  const previewJs = await request.get('/admin/preview.js')
  expect(previewJs.ok()).toBe(true)
  const previewJsText = await previewJs.text()
  expect(previewJsText).toContain("registerPreviewTemplate('blog'")
  expect(previewJsText).toContain("registerPreviewStyle('/admin/preview.css'")
  expect(previewJsText).toContain("widgetFor('body')")
  expect(previewJsText).not.toContain('CMS.renderRichText')

  const adminIcons = await request.get('/admin/admin-icons.js')
  expect(adminIcons.ok()).toBe(true)
  const adminIconsText = await adminIcons.text()
  expect(adminIconsText).toContain("customElements.whenDefined('kubai-icon')")
  expect(adminIconsText).toContain("article: 'notebook-pen'")
  expect(adminIconsText).toContain("edit_note: 'sticky-note'")
  expect(adminIconsText).toContain("photo_library: 'images'")
  expect(adminIconsText).toContain('data-kubai-icon')

  const previewCss = await request.get('/admin/preview.css')
  expect(previewCss.ok()).toBe(true)
  const previewCssText = await previewCss.text()
  expect(previewCssText).toContain('Generated file. Do not edit directly.')
  expect(previewCssText).toContain('.article-body')
  expect(previewCssText).toContain('.preview-page')
})
