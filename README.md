# 拾遗

`shiyi.me` 的个人文章与影像站点。技术选型以**静态内容、原生 CSS、少量 TypeScript、Git 型内容管理**为核心：

- **站点**：Astro 7 静态输出，保留 Markdown 内容集合与 RSS。
- **样式**：原生 CSS 自定义属性 + Astro 组件作用域样式，不再使用 UnoCSS。
- **交互**：TypeScript 小脚本负责右侧目录、表格滚动容器和参考资料图标；没有全站前端框架或客户端路由。
- **写作**：本地 Markdown，或部署后通过 `/admin/` 使用 Sveltia CMS 在电脑/手机上直接提交到 GitHub。
- **质量**：Astro 类型检查、Biome、Playwright 桌面/手机端回归测试。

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

## 目录结构

```text
src/
├─ components/        页面级与文章级组件、内联 SVG 图标
├─ layouts/           BaseLayout（文档外壳）、ArticleLayout（文章外壳）
├─ lib/               日期等纯函数
├─ scripts/           目录高亮、文章表格与参考资料增强
├─ styles/            tokens / base / article 三层全局样式
├─ pages/             首页、文章、列表、相册、RSS
├─ data/blog/         Markdown 文章
├─ data/photos/       相册数据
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

字段规则由 `src/content.config.ts` 校验。草稿不会出现在博客列表与 RSS 中；生产构建也不会为草稿生成页面。开发模式下仍可通过 `/blog/<文件名>/` 预览草稿。

参考资料使用二级标题 `## 参考资料` 加列表，页面会自动补上站点图标并弱化作者/来源文字。

## 网页 / 手机写作：Sveltia CMS

站点部署后打开：

```text
https://shiyi.me/admin/
```

本地开发时也可以打开 `http://127.0.0.1:4321/admin/index.html`（静态托管部署后 `/admin/` 会由服务器自动映射到入口文件）。后台直接读写 GitHub 仓库 `cyberheyu/shiyi.me` 的 `main` 分支，不依赖单独的数据库。

### 第一次登录（最快方式）

1. 在 GitHub 的 **Settings → Developer settings → Fine-grained personal access tokens** 新建令牌。
2. 仅授权 `cyberheyu/shiyi.me` 这一个仓库，仓库权限只给 **Contents: Read and write**。
3. 建议设置较短有效期；不要使用拥有全部仓库写权限的经典令牌。
4. 打开 `/admin/`，选择 **Sign in with Token**，粘贴令牌。

令牌会保存在当前浏览器的本地存储里，所以只在可信设备上使用；不用时可在 GitHub 撤销令牌。该方式适合单人站长快速起步。需要更安全的多人登录或多设备长期使用时，再部署 [Sveltia CMS Authenticator](https://github.com/sveltia/sveltia-cms-auth)（Cloudflare Worker + GitHub App），并在 `public/admin/config.yml` 的 backend 中配置 `base_url`。

### 写作流程

- 在后台选择“文章”，新建内容；新文章默认是草稿。
- 可以上传封面图到 `public/uploads/`，也可以填写外部图片地址。
- 保存后 CMS 会提交到 GitHub；把“草稿”关掉后，文章会在下一次部署中进入列表与 RSS。
- 若网站托管平台已连接该 GitHub 仓库，推送 `main` 后会自动重新部署。CMS 不会直接修改线上文件。
- 若仓库保护规则要求所有改动走 Pull Request，请改用带 PR 工作流的认证方案，或先在 CMS 之外按仓库流程操作。

Sveltia 文档：[入门](https://sveltiacms.app/docs/start) · [GitHub 后端与认证](https://sveltiacms.app/docs/backends/github) · [Markdown 字段](https://sveltiacms.app/docs/fields/markdown)

## 部署

`pnpm build` 的 `dist/` 可直接部署到任意静态托管。`/admin/` 和上传的图片会被一并复制，不需要 Node 服务端。
