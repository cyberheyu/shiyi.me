import { expect, test } from '@playwright/test'

const specimen = '/blog/typography-test/'

test('首页只保留标题与副标题', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('拾遗')
  await expect(
    page.getByRole('heading', { level: 1, name: '拾遗' }),
  ).toBeVisible()
  await expect(page.locator('main p')).toHaveText(['浮生若梦，拾遗几何。'])
  await expect(page.locator('main h2, main ul, main a')).toHaveCount(0)
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    '浮生若梦，拾遗几何。',
  )
})

test('博客列表与测试文章可见', async ({ page }) => {
  await page.goto('/blog/')
  await expect(page).toHaveTitle('浮生六记 · 拾遗')
  await expect(page.locator('.post-list-link')).toHaveCount(21)
  await expect(page.locator('.post-list-link').first()).toContainText(
    '给拾遗换一副骨架',
  )
  await expect(page.locator('.post-list-link').first()).toHaveCSS(
    'text-decoration-line',
    'none',
  )
})

test('非文章页沿用文章的字体角色', async ({ page }) => {
  await page.goto('/blog/')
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

  const expected = testInfo.project.name === 'desktop' ? 640 : 327
  const media = testInfo.project.name === 'desktop' ? 720 : 327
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
    }
  })

  expect(Math.abs(geometry.imageOffset)).toBeLessThanOrEqual(1)
  expect(geometry.imageDisplay).toBe('block')
  expect(geometry.paragraphFontSize).toBe('16px')
  expect(geometry.paragraphLineHeight).toBe('28px')
  expect(Math.round(Number.parseFloat(geometry.codeFontSize))).toBe(14)
  expect(geometry.codeRadius).not.toBe('0px')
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
  await expect(page.locator('footer .quiet-link')).toHaveCSS(
    'text-decoration-line',
    'none',
  )
})

test('所有文章在 320px 下没有页面级横向溢出', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', '桌面项目覆盖 320px 视口')
  await page.setViewportSize({ width: 320, height: 900 })
  await page.goto('/blog/')
  const routes = await page
    .locator('.post-list-link')
    .evaluateAll((links) =>
      links.map((link) => new URL((link as HTMLAnchorElement).href).pathname),
    )
  expect(routes).toHaveLength(21)

  for (const route of routes) {
    await page.goto(route)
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
  expect(html).toContain('@sveltia/cms/dist/sveltia-cms.js')
  expect(html).toContain('noindex')

  const config = await request.get('/admin/config.yml')
  expect(config.ok()).toBe(true)
  const yaml = await config.text()
  expect(yaml).toContain('repo: cyberheyu/shiyi.me')
  expect(yaml).toContain('folder: src/data/blog')
  expect(yaml).toContain('format: yaml-frontmatter')
  expect(yaml).toContain('media_folder: public/uploads')
  expect(yaml).toContain('widget: markdown')
})
