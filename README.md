# 落云笔记

> 一个座舱软件工程师的不枯燥记录：生活、技术、AI 与好用的工具。框架参考 [tw93/weekly](https://github.com/tw93/weekly) 的风格，用 Astro 搭建，推送即自动发布到 GitHub Pages。

## 文章目录

<!-- POSTS:START -->
* [GitHub 工具周报 · 2026-12-18](https://jlzxm.github.io/luoyun/posts/github-weekly-2026-12-18/) `工具`
* [GitHub 工具周报 · 2026-12-12](https://jlzxm.github.io/luoyun/posts/github-weekly-2026-12-12/) `工具`
* [004 · 好用的工具清单（持续更新）](https://jlzxm.github.io/luoyun/posts/4/) `工具`
* [003 · 我的 AI 工作流 v1](https://jlzxm.github.io/luoyun/posts/3/) `AI`
* [002 · Perfetto 入门：抓一份能看懂的 trace](https://jlzxm.github.io/luoyun/posts/2/) `技术`
* [001 · 博客开张](https://jlzxm.github.io/luoyun/posts/1/) `生活`
<!-- POSTS:END -->

## 写作

```bash
npm install                          # 首次安装依赖
npm run new -- "文章标题" tech       # 新建文章，栏目：life / tech / ai / tools
npm run dev                          # 本地预览 http://localhost:4321
npm run new -- "文章标题" life
写完后把文件里的 draft: true 改成 false，然后提交并推送：
git add -A && git commit -m "post: 文章标题" && git push
```

文章在 `src/content/posts/`，文件名 `序号-标题.md`，序号即网址 `/posts/序号/`。frontmatter：

```yaml
title: 标题
date: 2026-11-03
category: tech          # life / tech / ai / tools
tags: [Android, 性能]
description: 一句话摘要（列表页显示）
cover: /images/xxx.jpg  # 可选封面，图片放 public/images/
draft: true             # 草稿不会发布
```

## 部署

1. GitHub 新建仓库（名为 `<用户名>.github.io` 则网址是根域名，否则是 `/<仓库名>/`）
2. 仓库 Settings → Pages → Source 选 **GitHub Actions**
3. 推送 `main` 分支，Actions 自动构建发布，并刷新本 README 的目录

可选：去 [giscus.app](https://giscus.app) 开通评论，把参数填进 `src/config.ts` 的 `GISCUS`。
