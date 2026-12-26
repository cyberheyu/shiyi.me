import { expect, test } from '@playwright/test'

const specimen = '/writing/typography-test/'

test('首页展示品牌、三个栏目入口与最新内容', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('是宜')
  await expect(
    page.getByRole('heading', { level: 1, name: '是宜' }),
  ).toBeVisible()
  await expect(page.locator('.home-tagline')).toHaveText('浮生若梦，拾遗几何。')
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
  await expect(portals.locator('h2')).toHaveText(['浮生六记', '拾遗', '相册'])
  expect(
    await portals.evaluateAll((links) =>
      links.map((link) => link.getAttribute('href')),
    ),
  ).toEqual(['/writing/', '/notes/', '/photos/'])
  await expect(portals.nth(0)).toContainText('21 篇文章')
  await expect(portals.nth(0)).toContainText('给拾遗换一副骨架')
  await expect(portals.nth(1)).toContainText('12 则短笺')
  await expect(portals.nth(1)).toContainText('把网站从“展示的地方”改成')
  await expect(portals.nth(2)).toContainText('2 张照片')
  await expect(portals.nth(2)).toContainText('心中的白月光')

  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    '浮生若梦，拾遗几何。',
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

test('博客列表与测试文章可见', async ({ page }) => {
  await page.goto('/writing/')
  await expect(page).toHaveTitle('浮生六记 · 是宜')
  await expect(page.locator('.post-list-link')).toHaveCount(21)
  await expect(page.locator('.post-list-link').first()).toContainText(
    '给拾遗换一副骨架',
  )
  await expect(page.locator('.post-list-link').first()).toHaveCSS(
    'text-decoration-line',
    'none',
  )
  await expect(page.locator('.post-list-link').first()).toHaveAttribute(
    'href',
    '/writing/astro-refactor',
  )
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
      item: read('.post-list-link'),
      date: read('.post-list time'),
      bodyLineHeight: getComputedStyle(document.body).lineHeight,
    }
  })
  await expect(page.locator('.post-list-link').first()).toHaveCSS(
    'font-weight',
    '400',
  )
  await page.locator('.post-list-link').first().hover()
  await expect(page.locator('.post-list-link').first()).toHaveCSS(
    'color',
    'rgb(75, 95, 114)',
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
  expect(pageIntro.item.fontSize).toBe(articleType.body.fontSize)
  expect(pageIntro.item.lineHeight).toBe(articleType.body.lineHeight)
  expect(pageIntro.date.fontSize).toBe(articleType.meta.fontSize)
  expect(pageIntro.date.lineHeight).toBe(articleType.meta.lineHeight)
  expect(pageIntro.bodyLineHeight).toBe('28px')

  await page.goto('/photos/')
  await expect(page.locator('.photo-card').first()).toHaveCSS(
    'background-color',
    'rgb(252, 252, 252)',
  )
  await expect(page.locator('.photo-where').first()).toHaveCSS(
    'font-size',
    '14px',
  )
  await expect(page.locator('.photo-name').first()).toHaveCSS(
    'font-weight',
    '400',
  )
})

test('拾遗栏目展示短记、摘录与外部链接', async ({ page }) => {
  await page.goto('/notes/')
  await expect(page).toHaveTitle('拾遗 · 是宜')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('拾遗')
  await expect(page.locator('.page-intro p')).toHaveText(
    '读到、想到、舍不得丢掉的东西。',
  )
  await expect(page.locator('.shiyi-entry')).toHaveCount(12)
  await expect(page.locator('.shiyi-entry--note')).toHaveCount(5)
  await expect(page.locator('.shiyi-entry--excerpt')).toHaveCount(4)
  await expect(page.locator('.shiyi-entry--link')).toHaveCount(3)

  const first = page.locator('.shiyi-entry').first()
  await expect(first).toHaveAttribute('class', /shiyi-entry--note/)
  await expect(first.locator('.shiyi-kind')).toHaveText('短记')
  await expect(first).toContainText('把网站从“展示的地方”改成')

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

test('旧栏目与旧文章地址跳转到新地址', async ({ page }) => {
  for (const [from, to] of [
    ['/blog/', '/writing/'],
    ['/shiyi/', '/notes/'],
    ['/blog/typography-test/', '/writing/typography-test/'],
  ]) {
    await page.goto(from, { waitUntil: 'domcontentloaded' })
    await page.waitForURL((url) => url.pathname === to)
    expect(new URL(page.url()).pathname).toBe(to)
  }
})

test('RSS 使用是宜品牌和新文章地址，且不混入拾遗', async ({ request }) => {
  const response = await request.get('/rss.xml')
  expect(response.ok()).toBe(true)
  const rss = await response.text()
  expect(rss).toContain('<title>是宜</title>')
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
    .locator('.post-list-link')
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
  expect(html).toContain('noindex')
  expect(html).toContain('/admin/admin.css')
  expect(html).toContain('/admin/preview.js')

  const config = await request.get('/admin/config.yml')
  expect(config.ok()).toBe(true)
  const yaml = await config.text()
  expect(yaml).toContain('repo: cyberheyu/shiyi.me')
  expect(yaml).toContain('folder: src/data/blog')
  expect(yaml).toContain('format: yaml-frontmatter')
  expect(yaml).toContain('media_folder: public/uploads')
  expect(yaml).toContain('widget: markdown')
  expect(yaml).toContain('app_title: 是宜 · 写作后台')
  expect(yaml).toContain('folder: src/data/shiyi')
  expect(yaml).toContain('label: 拾遗')
  expect(yaml).toContain('border_radius: 8')
  expect(yaml).toContain('Noto Sans SC')

  const adminCss = await request.get('/admin/admin.css')
  expect(adminCss.ok()).toBe(true)
  const adminCssText = await adminCss.text()
  expect(adminCssText).toContain("[data-key-path='title'] input")
  expect(adminCssText).toContain("[data-field-type='markdown']")

  const previewJs = await request.get('/admin/preview.js')
  expect(previewJs.ok()).toBe(true)
  const previewJsText = await previewJs.text()
  expect(previewJsText).toContain("registerPreviewTemplate('blog'")
  expect(previewJsText).toContain("registerPreviewStyle('/admin/preview.css'")

  const previewCss = await request.get('/admin/preview.css')
  expect(previewCss.ok()).toBe(true)
  const previewCssText = await previewCss.text()
  expect(previewCssText).toContain('Generated file. Do not edit directly.')
  expect(previewCssText).toContain('.article-body')
  expect(previewCssText).toContain('.preview-page')

  const hostingRedirects = await request.get('/_redirects')
  expect(hostingRedirects.ok()).toBe(true)
  const redirectRules = await hostingRedirects.text()
  expect(redirectRules).toContain('/blog/* /writing/:splat 301')
  expect(redirectRules).toContain('/shiyi/ /notes/ 301')
})
