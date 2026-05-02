# Ming 的个人博客模板

一个基于 [Astro](https://astro.build/) 构建的高性能个人博客与作品集模板。项目面向长期维护的个人站点：支持中英双语、深色模式、内容集合、静态搜索、RSS、Sitemap、OG 图片、文章系列、归档页、联系表单、访问统计配置和部署安全头。

> 这个仓库适合作为个人博客、作品集、学习笔记、技术写作主页或简历入口的基础模板。

## 效果预览

<div align="center">
  <img src="./src/assets/index-preview-light.jpg" alt="首页浅色模式预览" width="49%">
  <img src="./src/assets/index-preview.jpg" alt="首页深色模式预览" width="49%">
</div>

## 功能特性

- **双语站点**：中文与英文路由，首页、作品集、博客、关于、简历、联系、订阅、法律页面均有双语结构。
- **高性能静态输出**：Astro 静态构建，默认输出到 `dist/`。
- **深色 / 浅色模式**：支持用户切换，并根据系统偏好初始化。
- **首页动态背景**：首页背景会随深色 / 浅色主题切换，并遵守 `prefers-reduced-motion`。
- **动态精选内容**：首页顶部精选区会自动从博客和项目中按日期取最新三条。
- **内容集合**：博客、项目、法律页面都通过 Astro Content Collections 管理，并有 schema 校验。
- **文章体验增强**：目录、标题锚点、代码块增强、表格横向滚动、脚注、标签、上一篇 / 下一篇、文章系列与版权声明。
- **正文内容保护**：博客正文启用前端级禁止选择、复制、剪切、粘贴、右键和拖拽。
- **搜索**：集成 Pagefind，构建后生成静态全文搜索索引，并按语言过滤。
- **SEO / Social**：canonical、hreflang、Open Graph、Twitter Card、RSS、Sitemap、robots、自动 SVG OG 图片。
- **真实图片资产**：文章和项目支持远程图片，并生成响应式 `srcset` 与 `sizes`。
- **表单与统计**：联系表单、订阅表单、Plausible、Umami、自定义统计 endpoint 均可通过环境变量配置。
- **部署安全头**：`public/_headers` 提供 Cloudflare Pages 可识别的安全头、缓存策略和基础 CSP。
- **Git Hooks**：可选安装 pre-commit 构建检查与 Conventional Commits 提交信息校验。

## 技术栈

- Astro 6
- TypeScript
- Astro Content Collections
- astro-pagefind / Pagefind
- 原生 CSS
- 静态部署优先，可部署到 Cloudflare Pages、Vercel、Netlify、GitHub Pages 等平台

## 快速开始

环境要求：

- Node.js `>= 22.12.0`
- npm

安装依赖：

```sh
npm install
```

本地开发：

```sh
npm run dev
```

生产构建：

```sh
npm run build
```

本地预览构建结果：

```sh
npm run preview
```

## 常用命令

```sh
npm run dev          # 启动本地开发服务器
npm run build        # 构建静态站点并生成 Pagefind 索引
npm run preview      # 预览 dist 产物
npm run validate     # 当前等同于 npm run build
npm run hooks:install
npm run commit:check
```

## 项目结构

```text
blog-astro/
  public/
    _headers                 # Cloudflare Pages 安全头与缓存策略
  scripts/
    check-commit-message.mjs
    install-git-hooks.mjs
  src/
    assets/                  # 图标与静态资源
    components/
      analytics/             # 访问统计组件
      content/               # 文章、项目、标签、目录、系列、版权等组件
      layout/                # 站点页头与页脚
      search/                # Pagefind 搜索组件
      ui/                    # 通用 UI、图片、动效、首页背景等组件
    content/
      blog/                  # 博客 Markdown
      projects/              # 项目 Markdown
      legal/                 # 隐私政策与使用条款
    layouts/
      Layout.astro           # 全站基础布局与 SEO 元数据
      ArticleLayout.astro    # 文章 / 项目详情布局
      ErrorLayout.astro
      ListLayout.astro
      PostLayout.astro
    pages/
      blog/
      en/
      legal/
      og/                    # 动态 SVG OG 图片路由
      projects/
      rss.xml.ts
      robots.txt.ts
      sitemap.xml.ts
    styles/
      global.css
      search.css
    utils/
    content.config.ts        # Content Collections schema
    site.config.ts           # 站点信息、导航、多语言文案、表单和统计配置
  astro.config.mjs
  package.json
```

## 上传 GitHub 前需要修改

请优先检查这些占位内容：

- `src/site.config.ts`
  - `site.name`
  - `site.url`
  - `site.email`
  - `site.github`
  - `site.defaultOgImage`
- `.env.example`
  - 把 `PUBLIC_SITE_URL` 改成你的线上域名示例。
- `src/content/blog/`
  - 替换示例文章为你的真实文章。
- `src/content/projects/`
  - 替换示例项目为你的真实项目。
- `src/content/legal/`
  - 根据你的站点实际情况调整隐私政策和使用条款。
- `README.md`
  - 部署完成后可以补充线上预览地址。

## 环境变量

新建 `.env` 后按需配置：

```sh
PUBLIC_SITE_URL=https://example.com

# Optional static form endpoints.
PUBLIC_CONTACT_FORM_ENDPOINT=
PUBLIC_NEWSLETTER_FORM_ENDPOINT=

# Optional analytics.
PUBLIC_ANALYTICS_PROVIDER=
PUBLIC_ANALYTICS_SCRIPT_SRC=
PUBLIC_ANALYTICS_DOMAIN=
PUBLIC_ANALYTICS_WEBSITE_ID=
PUBLIC_ANALYTICS_ENDPOINT=

# Reserved for future image or anti-spam workflows.
PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name_here
PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAA...
```

统计配置示例：

```sh
# Plausible
PUBLIC_ANALYTICS_PROVIDER=plausible
PUBLIC_ANALYTICS_DOMAIN=your-domain.com

# Umami
PUBLIC_ANALYTICS_PROVIDER=umami
PUBLIC_ANALYTICS_WEBSITE_ID=your-website-id

# Custom endpoint
PUBLIC_ANALYTICS_PROVIDER=custom
PUBLIC_ANALYTICS_ENDPOINT=https://your-api.example.com/analytics
```

表单 endpoint 可以使用 Formspree、Formspark、Basin、Netlify Function、Cloudflare Worker 或自建 API。未配置时，联系表单会回退到 `mailto:`，订阅表单会保持占位状态。

## 内容写作

新增中文博客文章：

```text
src/content/blog/my-post.md
```

新增英文博客文章：

```text
src/content/blog/my-post-en.md
```

博客 frontmatter 示例：

```yaml
---
title: "文章标题"
path: "my-post"
lang: "zh"
translationKey: "my-post"
description: "文章摘要。"
pubDate: 2026-05-02
updatedDate: 2026-05-02
category: "学习笔记"
readingTime: "6 min"
tags: ["Astro", "博客"]
series:
  key: "blog-template"
  title: "个人博客模板打磨"
  order: 1
image:
  src: "https://images.unsplash.com/..."
  alt: "图片描述"
draft: false
---
```

新增项目：

```text
src/content/projects/my-project.md
```

项目 frontmatter 示例：

```yaml
---
title: "项目名称"
path: "my-project"
lang: "zh"
translationKey: "my-project"
description: "项目简介。"
pubDate: 2026-05-02
updatedDate: 2026-05-02
category: "ai"
type: "LLM / RAG"
status: "in-progress"
statusLabel: "正在构建"
highlights: ["RAG", "检索评估", "引用追踪"]
accent: "indigo"
image:
  src: "https://images.unsplash.com/..."
  alt: "图片描述"
featured: 1
repoUrl: "https://github.com/yourname/my-project"
demoUrl: "https://example.com"
---
```

项目分类支持：

```text
ai
backend
open-source
course
other
```

## 路由说明

主要中文页面：

```text
/
/projects
/projects/[slug]
/blog
/blog/[slug]
/blog/archive
/blog/series
/blog/series/[series]
/about
/resume
/contact
/newsletter
/search
/legal/privacy-policy
/legal/terms-of-service
```

英文页面使用 `/en` 前缀：

```text
/en
/en/projects
/en/blog
/en/about
/en/resume
```

OG 图片路由：

```text
/og/blog/zh/[slug].svg
/og/blog/en/[slug].svg
/og/projects/zh/[slug].svg
/og/projects/en/[slug].svg
```

## 部署

构建命令：

```sh
npm run build
```

输出目录：

```text
dist
```

Cloudflare Pages 推荐配置：

```text
Framework preset: Astro
Build command: npm run build
Build output directory: dist
Node.js version: 22.12.0 或更高
```

如果使用自定义域名，请同时设置：

```sh
PUBLIC_SITE_URL=https://your-domain.com
```

`public/_headers` 已包含基础安全头与缓存策略。部署到 Cloudflare Pages 时会自动复制到 `dist/_headers` 并生效。

## Git Hooks

安装 hooks：

```sh
npm run hooks:install
```

包含：

- `pre-commit`：提交前运行 `npm run build`
- `commit-msg`：检查 Conventional Commits 格式

提交信息示例：

```text
feat(blog): add archive page
fix(layout): correct mobile navigation
docs: update deployment guide
```

## 关于内容保护

博客正文当前启用了前端级内容保护，可阻止普通复制、剪切、粘贴、右键和拖拽操作。它适合降低随手复制的概率，但不能阻止开发者工具、源码、网络请求、缓存、截图 OCR 或静态 HTML 抓取。

如果有真正敏感或付费内容，不应静态生成到页面中；应使用服务端鉴权、Cloudflare Access、SSR 或 API 权限控制。

## License

本项目使用 **MIT License with Commons Clause**，详见 [LICENSE](./LICENSE)。

参考：[Commons Clause](https://commonsclause.com/) 与 [Open Source Definition](https://opensource.org/osd)。
