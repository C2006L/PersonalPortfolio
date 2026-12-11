# 写一篇 Notes

1. 在 `content/notes/` 新建 UTF-8 Markdown 文件，例如 `my-new-note.md`。使用小写英文字母、数字和单连字符命名。文件名去掉 `.md` 就是网址中的 slug。
2. 在文件开头填写以下 YAML 字段，正文写在第二条分隔线之后。详情页会从 `title` 生成文章主标题，正文小节可以从 `##` 开始。

```markdown
---
title: "文章标题"
date: "2026-12-11"
description: "一两句话概括文章内容。"
tags:
  - TECH
  - AI
draft: true
---

在这里写正文。

## 第一个小节

正文支持列表、引用、表格和 Markdown 链接。给围栏代码块标注语言，例如 `java` 或 `python`，即可使用语法高亮。
```

3. 图片可以存到 `public/images/notes/`，正文用 `![图片说明](/images/notes/example.webp)` 引用。
4. 写完把 `draft` 改成 `false`，用 `npm run dev` 查看 `/notes/my-new-note`。列表按发布日期倒序并按年分组，同日文章按 slug 排列。草稿在开发服务器和正式产物中都返回 404。
5. 把 Markdown 和图片一起提交到 Git，再运行原有构建流程。字段缺失、类型错误和不存在的日期会在构建时显示对应的文件名。

## 页面没有显示新文章

Nuxt 在启动开发服务或构建时读取 `content/notes/*.md`，校验 Frontmatter，并用文件名作为 slug。`/api/notes` 提供公开文章列表，`/api/notes/<slug>` 提供详情。两者都只读取 `draft: false` 的文章。

- 开发模式保存 Markdown 后，等终端里的 Nuxt 重载结束，再刷新 `/notes`。如果 `/api/notes` 仍没有新文章，确认浏览器端口与终端输出一致，并在当前仓库目录重新运行 `npm run dev`。
- `npm run preview` 或线上站点读取已生成的产物。确认 Markdown 与图片都进入用于发布的同一版本，然后重新构建并部署。仅刷新浏览器不会更新旧产物。

## 部署

- Node 部署运行 `npm run build`，用 `.output/server/index.mjs` 启动。页面元数据和 `/sitemap.xml` 默认使用请求来源，也可通过 `NUXT_PUBLIC_NOTES_SITE_URL` 指定正式站点的 origin。
- 静态托管运行 `npx nuxt generate`，部署 `.output/public`。生成前把 `NUXT_PUBLIC_NOTES_SITE_URL` 设为正式站点的 origin，例如 `https://example.com`，这样生成的 canonical、Open Graph URL 和 `sitemap.xml` 可以使用完整网址。托管平台应支持目录首页，并为不存在的路径返回 `404.html` 和 HTTP 404 状态。
