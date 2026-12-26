---
isDraft: false
isFeatured: false
title: '排版与格式测试：常用内容格式一次看全'
abstract: '这是一篇用于检查文章样式的综合样张：从最基础的中文段落，到标题层级、强调、嵌套列表、旁注、表格、代码块、图片图注、多语言、数字单位与参考资料，尽量把常见的内容格式放进同一个页面，方便在桌面、手机、浅色与深色模式下逐项验收。'
date: '2026-12-25'
author: '和豫'
tags:
  - 排版
  - 测试
  - 格式样张
coverImage: '/typography-test-cover.svg'
---

这是一篇专门用于检查文章样式的**格式样张**。它不讨论某个单一主题，而是把常见的内容格式放进同一个页面：既用来检查行宽、行高、层级和间距，也用来观察小屏换行、表格滚动、代码长行和深色模式。以后每次调整排版，都可以回到这一页做一次快速回归。

这一页会同时测试中文、English、123、标点、“弯引号”、Em dash—以及 Emoji 🙂 的混排。正文默认左对齐，不两端对齐；段落之间用留白区分，而不是用分隔线填满页面。

## 标题与段落

### 三级标题的层级

这是一个普通的中文段落，用来观察 `16px / 28px` 的正文节奏。一个足够长的段落会在版心里自然折成多行，读者可以检查每行大约 36–42 个汉字的密度，以及行尾是否出现突兀的空洞。段落内包含 **加粗强调**、*English emphasis*、~~已经废弃的表述~~，以及行内代码 `font-size: 1rem`，看看它们是否仍然保持同一行高。

#### 四级标题的补充

四级标题比正文略大，但更接近正文，因此主要靠较粗的字重和段前留白与上一段分开。这里放一段短说明：标题贴住它后面的内容，和上一节保持更大的距离。

##### 五级标题的边界

五级标题在正文中不常用，这一行用于确认它不会突然变成普通段落的样子。

###### 六级标题的脚注

六级标题更接近辅助标签，测试它是否仍然保留了清晰的颜色和字重。

标题层级测试结束。下面回到正常段落，确认连续标题之后的正文间距不会突然变小。

## 强调与行内格式

同一段里可以组合多种行内格式：**重要结论**、*真正的强调*、***加粗并倾斜***、~~删除的内容~~、<mark>被标记的文字</mark>、<kbd>Ctrl</kbd> + <kbd>K</kbd>、H<sub>2</sub>O 与 E = mc<sup>2</sup>。这些样式不应互相打架，也不应把相邻两行的行距撑乱。

行内链接应当始终有下划线：[W3C 中文排版需求](https://www.w3.org/TR/clreq/)；也可以使用引用式链接：[MDN 的 CSS 文档][mdn]；还可以跳转到站内的[博客目录](/writing)、[文章锚点](#代码块)，或者发邮件到 [hi@shiyi.me](mailto:hi@shiyi.me)。自动链接写作 <https://docs.astro.build/>。

[mdn]: https://developer.mozilla.org/en-US/docs/Web/CSS

超长的可见链接也不能撑破窄屏：[https://example.com/notes/typography/long-path-without-any-spaces/that-must-wrap-gracefully-on-small-screens](https://example.com/notes/typography/long-path-without-any-spaces/that-must-wrap-gracefully-on-small-screens)。

这一个行内代码是一个没有空格的超长路径：`/assets/typography/specimens/very-long-unbroken-inline-code-token-for-responsive-layout-testing.css`。它应当换行，而不是把页面撑宽。

## 列表与嵌套

无序列表适合并列事项，允许在条目里继续使用行内格式：

- 第一项：检查正文行高与段落距离。
- 第二项：检查**加粗**、`inline code` 与[链接](https://developer.mozilla.org/)。
- 第三项：较长的条目会在列表缩进之后继续换行，第二行应与文字而不是项目符号对齐，用来观察多行列表的悬挂缩进是否自然。

有序列表适合步骤或顺序信息：

1. 先确定内容角色：标题、正文、注释还是代码。
2. 再选择字号、行高和行宽，而不是反过来只盯住一个像素值。
3. 最后在宽屏与窄屏上分别检查换行、留白和滚动。

嵌套列表同时覆盖无序与有序：

1. 第一层是有序条目。
   - 第二层可以切换为无序列表。
     1. 第三层继续嵌套有序列表。
     2. 再增加一个条目，检查缩进是否逐层递进。
   - 回到第二层的另一项。
2. 回到第一层的第二项，确认外层编号保持连续。

任务清单使用 GFM 的复选框语法：

- [x] 已完成：检查标题与正文。
- [x] 已完成：检查链接与行内代码。
- [ ] 待确认：在真实手机上复查表格与长代码行。

## 旁注与引用

> **旁注也可以有标题**
>
> 这是一段补充说明。圆角浅灰底应当把旁注和正文区分开，但不需要倾斜字体，也不需要降低文字对比度。旁注里的**加粗**、`行内代码`与[链接](https://www.w3.org/TR/clreq/)仍应正常显示。

> 这是另一个引用块，用来检查多段内容。
>
> 第二段与第一段之间保留段距；最后一段的底部留白则应收干净。这里故意写得稍长一些，使引用在窄屏上也会自然折成多行，检查左侧虚线与文字之间的距离。

## 表格

基础表格用来检查表头、隔行底色、边框和内边距：

| 格式 | 用途 | 验收重点 |
|---|---|---|
| 标题 | 建立章节层级 | 顺序正确、间距上大下小 |
| 正文 | 承载长阅读 | 字号、行高、行长和对比度 |
| 旁注 | 补充说明或引用 | 不靠斜体和透明度区分 |

数值表格用于检查对齐、等宽数字与横向滚动：

| 角色 | 字号 | 行高 | 每行参考 | 说明 |
|---|---:|---:|---:|---|
| 正文 | 16px | 28px | 36–42 字 | 长文阅读的核心角色 |
| 导语 | 18px | 29.7px | 视摘要长度而定 | 只用于文章开头的提要 |
| H3 小节 | 20px | 29px | 约 2em 上距 | 与正文靠字重和间距区分 |
| 行内代码 | 14px | 继承正文 | 长 token 可换行 | 等宽字体通常比正文更宽 |

窄屏下，宽表格应当只在自己的容器内出现横向滚动条，页面本身仍然保持 320px 视口的一维滚动。

## 代码块

行内代码在上一节已经出现；这里测试真正的代码块、保留缩进、语法高亮与独立横向滚动。

```css
.article-body {
  max-inline-size: min(100%, 40ic);
  line-height: 1.75;
  overflow-wrap: break-word;
  text-wrap: pretty;
}

@media (prefers-color-scheme: dark) {
  .article-body {
    color: var(--article-text);
  }
}
```

```ts
type ReadingRole = 'body' | 'lead' | 'caption'

function lineHeightFor(role: ReadingRole, fontSize: number): number {
  const ratio = role === 'body' ? 1.75 : role === 'lead' ? 1.65 : 1.5
  return Math.round(fontSize * ratio * 100) / 100
}

const veryLongVariableNameForCheckingHorizontalScrollInsideCodeBlocks = 'typography-test-0123456789-abcdefghijklmnopqrstuvwxyz-0123456789-abcdefghijklmnopqrstuvwxyz'

console.log(lineHeightFor('body', 16), veryLongVariableNameForCheckingHorizontalScrollInsideCodeBlocks)
```

```bash
# 启动、检查、构建
npm run dev
npm run build
```

代码块中的长行不应迫使整篇文章横向滚动；如果内容超出，只能在代码块内部滚动。

## 图片与图注

下面是一张普通的 Markdown 图片，使用站点已有的标识：

![拾遗的阴阳标识](/yin-yang.png)

带图注的插图使用语义化的 `figure` 与 `figcaption`：

<figure>
  <img src="/typography-test-diagram.svg" alt="排版示意图：展示行宽 40ic、基线、行高 1.75 以及正文 16px / 28px 之间的关系。" width="1200" height="560" loading="lazy" />
  <figcaption>图 1　行宽、基线、行高与字号是一组联动的排版参数，不能只看其中一个数值。</figcaption>
</figure>

图片应当随版心缩小，保持比例，不撑破窄屏；图注则使用更小的辅助文字，但仍然保持可读对比度。

## 中英混排与国际化

<span lang="en">The quick brown fox jumps over the lazy dog. Good typography is often invisible until it fails; then every reader notices. A comfortable line should invite the eye back to the start of the next line without effort.</span>

中文里常见专有名词，例如 CSS 的 `text-wrap: pretty`、OpenType、Variable Font、Unicode，以及版本号 v2.4.0。数字与单位尽量保持在同一行：128&nbsp;GB、3 × 4、±0.5em、≤ 40ic、1920 × 1080、16:9。日期与范围写作 2026-12-25 与 2023–2026。

带重音的拉丁字母也不能缺字：Àéîõü、Çñ、Łódź、naïve、façade、crème brûlée。其他文字系统各放一句作为回退字体检查：日本語の組版テストです。한국어 조판 테스트입니다.

<p lang="ar" dir="rtl">هذا نص تجريبي لاختبار اتجاه النص من اليمين إلى اليسار.</p>

符号与 Emoji：← → ↑ ↓ × ÷ ± ≤ ≥ ≠ ≈ ∞ № ℃ ℉，以及 👩‍💻 🧭 📚 ✨ 🚀。一个超长英文单词用于检查窄屏兜底：Pneumonoultramicroscopicsilicovolcanoconiosis。

## 分隔与折叠

显式分隔线只用于确有需要的内容分区；文章默认靠留白分组即可。

---

<details>
  <summary>展开查看这份样张的验收清单</summary>
  <p>标题层级连续；正文行宽与行高舒适；列表缩进正确；旁注、表格、代码块、图片、图注、多语言与参考资料都能在浅色、深色和窄屏下正常显示。</p>
</details>

折叠内容展开后，文字仍然使用正文的字体、颜色和行高。

## 参考资料

- [Requirements for Chinese Text Layout（中文排版需求）](https://www.w3.org/TR/clreq/) — W3C
- [Understanding Text Spacing（WCAG 2.2）](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html) — W3C WAI
- [MDN Web Docs：CSS text-wrap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap) — MDN contributors
- [Astro Docs：Markdown & MDX](https://docs.astro.build/en/guides/markdown-content/) — Astro
