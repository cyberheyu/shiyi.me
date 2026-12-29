# 是宜

`shiyi.me` 的个人文章、拾遗短笺与影像站点。技术选型以**静态内容、原生 CSS、少量 TypeScript、Git 型内容管理**为核心：

- **站点**：Astro 7 静态输出，保留 Markdown 内容集合与 RSS。
- **样式**：原生 CSS 自定义属性 + Astro 组件作用域样式，不再使用 UnoCSS。
- **交互**：TypeScript 小脚本负责右侧目录、表格滚动容器和参考资料图标；没有全站前端框架或客户端路由。
- **写作**：本地 Markdown，或部署后通过 `/admin/` 使用 Sveltia CMS 在电脑/手机上直接提交到 GitHub。
- **质量**：Astro 类型检查、Biome、Playwright 桌面/手机端回归测试。

## 栏目与地址

| 栏目 | 地址 | 内容 |
|---|---|---|
| 首页 | `/` | 品牌、栏目导览与各栏最新一则 |
| 落笔 | `/writing/` | 长文章；详情为 `/writing/<文件名>/` |
| 拾遗 | `/notes/` | 短记、摘录与链接，无详情页 |
| 定格 | `/photos/` | 摄影 |

旧的 `/blog/`、`/blog/<文件名>/` 与 `/shiyi/` 不再保留跳转入口或托管重定向规则。公开栏目只使用 `/writing/`、`/notes/` 和 `/photos/`。

## 本地开发

环境版本由 `.node-version` 和 `packageManager` 固定：Node.js 24 LTS、pnpm 10.34.10。

```bash
corepack enable
pnpm install
pnpm dev
```

打开 `http://127.0.0.1:4321/`。

| 命令 | 用途 |
|---|---|
| `pnpm dev` | 启动开发服务器 |
| `pnpm build` | 生成静态站点到 `dist/` |
| `pnpm preview` | 预览构建结果 |
| `pnpm check` | Astro/TypeScript 检查 |
| `pnpm lint` | Biome 检查脚本、测试与配置 |
| `pnpm format` | Biome 格式化 |
| `pnpm test` | Playwright 端到端回归测试 |

首次运行浏览器测试前安装 WebKit；桌面与 Android 视口沿用系统 Edge：

```bash
pnpm exec playwright install webkit
```

手机回归视口为 iPhone 15 Pro 的 `393 × 852`，并包含独立的 `mobile-safari` WebKit 项目，用来发现 Chromium 与 iPhone Safari 之间的排版差异。

## 目录结构

```text
src/
├─ components/        页面级与文章级组件、内联 SVG 图标
├─ layouts/           BaseLayout（文档外壳）、ArticleLayout（文章外壳）
├─ lib/               日期、文章排序与阅读时长等纯函数
├─ scripts/           目录高亮、文章表格与参考资料增强
├─ styles/            tokens / base / article 三层全局样式
├─ pages/             首页、文章、列表、拾遗、定格、RSS
├─ data/blog/         Markdown 文章
├─ data/shiyi/        拾遗：短记、摘录与链接
├─ data/photos/       定格照片数据
└─ content.config.ts  Astro 内容集合 Zod schema

public/
├─ admin/             Sveltia CMS 静态入口与配置
├─ uploads/           CMS 上传的图片（提交进仓库）
└─ ...                站点图标与测试样张配图

tests/                Playwright 回归测试
```

### 样式约定

- `src/styles/tokens.css`：颜色、字体等设计变量、浅深色主题。
- `src/styles/base.css`：轻量重置、全站基础排版与共用链接。
- `src/styles/article.css`：文章版心、正文排版、代码块、表格、参考资料等。
- 组件自己的布局放到 `.astro` 文件的 `<style>` 中，由 Astro 自动限定作用域。

文章正文约 `40ic`，封面、独立图片、图注图、代码块与表格在宽屏下扩展到外层容器宽度。

## 写文章

在 `src/data/blog/` 新建 `.md` 文件。Frontmatter 示例：

```yaml
---
isDraft: false
isFeatured: false
title: 文章标题
abstract: 列表与文章头使用的摘要，可留空
date: '2026-12-26'
author: 和豫
tags:
  - 随笔
coverImage: ''
---

正文使用 Markdown。
```

字段规则由 `src/content.config.ts` 校验。草稿不会出现在文章列表与 RSS 中；生产构建也不会为草稿生成页面。开发模式下仍可通过 `/writing/<文件名>/` 预览草稿。

文章列表按年份分组，年份用大号浅描边数字标记；每条在标题旁显示月日（如 `12.26`）与预计阅读时长（按约 300 字／分钟估算），窄屏时日期和时长移到标题下方。完整日期仍保留在 `<time datetime>` 和文章页中。

每篇文章末尾附有上一篇/下一篇，顺序与落笔列表一致：上一篇是列表更靠上的新文章，下一篇是更靠下的旧文章；首尾两篇只显示实际存在的一侧。

参考资料使用二级标题 `## 参考资料` 加列表，页面会自动补上站点图标并弱化作者/来源文字。

## 写拾遗

“拾遗”是“是宜”网站里的独立短笺栏目，内容放在 `src/data/shiyi/`。它支持三种类型：

- `note` 短记：一段随手记下的想法，不必有标题。
- `excerpt` 摘录：引用原文，并填写 `source` 来源。
- `link` 链接：填写 `title` 与完整的 `url`，正文写推荐理由。

```yaml
---
isDraft: false
kind: excerpt
date: '2026-12-26'
source: 苏轼《临江仙·送钱穆父》
---

人生如逆旅，我亦是行人。
```

链接类型还需要 `title` 和 `url`。字段规则由 `src/content.config.ts` 校验。拾遗没有详情页，草稿不会出现在 `/notes/`；文章 RSS 仍只包含长文章。

## 定格

照片数据在 `src/data/photos/photos.json` 的 `photos` 列表中，每条包含 `name`、`where`、`when`、`url`、`shape`，以及可选的原图 `width`、`height`。`shape` 决定宽幅排版：横图 `wide` 占 8 列、竖图 `tall` 占 4 列、方图 `square` 占 6 列；768px 以下改为单列。填写宽高可在图片加载前预留比例、减少版面跳动；留空仍会按原图比例显示。定格页使用 `64rem` 的宽版心，图注显示作品名、地点与日期。

## 网页 / 手机写作：Sveltia CMS

站点部署后打开：

```text
https://shiyi.me/admin/
```

本地开发时也可以打开 `http://127.0.0.1:4321/admin/index.html`（静态托管部署后 `/admin/` 会由服务器自动映射到入口文件）。后台直接读写 GitHub 仓库 `cyberheyu/shiyi.me` 的 `main` 分支，不依赖单独的数据库。

### 第一次登录

1. 在 GitHub 的 **Settings → Developer settings → Fine-grained personal access tokens** 新建令牌。
2. 仅授权 `cyberheyu/shiyi.me` 这一个仓库，仓库权限只给 **Contents: Read and write**。
3. 建议设置较短有效期；不要使用拥有全部仓库写权限的经典令牌。
4. 打开 `/admin/`，选择 **使用访问令牌登录**，粘贴令牌。

站点部署在 Cloudflare Workers，没有配置 GitHub OAuth 中转，因此后台设置了 `auth_methods: [token]`，只保留访问令牌登录；直接点击 GitHub 登录会走 Netlify OAuth 并返回 Not found。
令牌会保存在当前浏览器的本地存储里，所以只在可信设备上使用；不用时可在 GitHub 撤销令牌。该方式适合单人站长快速起步。需要更安全的多人登录或多设备长期使用时，再部署 [Sveltia CMS Authenticator](https://github.com/sveltia/sveltia-cms-auth)（Cloudflare Worker + GitHub App），在 `public/admin/config.yml` 的 backend 中配置 `base_url`，并将 `auth_methods` 改为 `[oauth, token]` 或 `[oauth]`。

### 写作流程

- 在后台选择“文章”，新建内容；新文章默认是草稿。
- 选择“拾遗”，可以发布短记、摘录或外部链接；同样默认保存为草稿。
- 选择“定格”会直接进入照片与图注表单，可以添加、删除、排序照片，设置名称、构图、地点、日期与图片；保存后写入照片数据文件。
- 可以上传封面图到 `public/uploads/`，也可以填写外部图片地址。
- 保存后 CMS 会提交到 GitHub；把“草稿”关掉后，文章会在下一次部署中进入列表与 RSS。
- 若网站托管平台已连接该 GitHub 仓库，推送 `main` 后会自动重新部署。CMS 不会直接修改线上文件。
- 若仓库保护规则要求所有改动走 Pull Request，请改用带 PR 工作流的认证方案，或先在 CMS 之外按仓库流程操作。

### 后台外观、结构与文章预览

- `public/admin/config.yml`：设置后台标题、站点 Logo、暖纸底色与深紫强调色、字体和圆角；三个栏目使用独立图标，文章默认按日期倒序，并配置线上预览地址。文章的“内容 / 发布”字段分组、拾遗的“短记 / 摘录 / 链接”条件字段也在这里定义，只影响后台显示，不改变内容文件结构。“定格”使用 Sveltia 的单例模式，点击侧栏后直接打开唯一表单，不再经过“照片与图注”文件列表。
- `public/admin/admin.css`：重做登录卡片、顶部工具栏、集合侧栏、列表/表格卡片、编辑器标签页和字段卡片；短字段（日期、作者、草稿、精选）在宽屏两列排列，手机端恢复单列。浅色与深色模式共用一套设计变量。编辑器里的标题、摘要、正文、标题层级、引用和代码排版同步自站点的 `tokens.css` 与 `article.css`。
- `public/admin/admin-icons.js`：通过 Kubai Icons 官方 Web Component 将后台图标替换为 Kubai 的线性图标，保留原图标节点作为无障碍与加载失败时的回退；图标库 CDN 不可用时自动继续显示 Material Symbols。
- `public/admin/preview.js`：注册文章预览模板，复用文章页的标题、摘要、封面和正文结构；正文通过 Sveltia 内置字段渲染，避免跨 iframe 调用造成的空白预览。
- `src/styles/admin-preview.css`：只作用于预览 iframe 的外层留白。
- `public/admin/preview.css`：由 `pnpm build:preview-css` 自动生成，不应直接编辑；它会合并站点真实的 `tokens.css`、`base.css`、`article.css` 和预览专用样式。`pnpm dev` 与 `pnpm build` 前会自动重新生成。

Sveltia CMS 固定在 `5.23.0`，Kubai Icons 固定在 `0.36.0`，避免后台 UI 随上游更新发生意外变化。预览与文章页共用真实设计变量；它不是线上页面的实时嵌入。后台外观使用了该版本的结构类名与官方字段钩子，升级 CMS 版本后需要重新检查登录页、集合列表和编辑器表单。后台脚本来自 CDN，离线时无法进入后台。

Sveltia 文档：[入门](https://sveltiacms.app/docs/start) · [GitHub 后端与认证](https://sveltiacms.app/docs/backends/github) · [Markdown 字段](https://sveltiacms.app/docs/fields/markdown)

Kubai Icons：[官网](https://icons.kubai.design/) · [GitHub](https://github.com/kubai087/kubai-icons)（MIT）

## 部署

站点是纯静态 Astro 输出，使用 Cloudflare Workers Static Assets 托管，不需要 Astro Cloudflare 适配器或 Worker 服务端代码。`pnpm build` 的 `dist/` 可直接部署到任意静态托管，`/admin/` 和上传的图片会被一并复制，不需要 Node 服务端。

- `wrangler.jsonc`：Workers 项目名为 `shiyi-me`，静态资源目录为 `./dist`。
- `assets.html_handling: auto-trailing-slash`：保留 Astro 的目录式路由，例如 `/writing/slug/`。
- `assets.not_found_handling: 404-page`：未知路径返回 `dist/404.html`，同时保留 404 状态码。
- Cloudflare Workers Builds：连接 `cyberheyu/shiyi.me` 的 `main` 分支，构建命令 `pnpm run build`，部署命令 `npx wrangler deploy`，根目录 `/`。推送到 `main` 后会自动构建并部署。
- 本地预览 Worker：`pnpm run build` 后运行 `pnpm exec wrangler dev`。
- 手动部署：先运行 `pnpm exec wrangler login`，再运行 `pnpm run deploy`。
