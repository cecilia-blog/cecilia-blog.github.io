# Cecilia Blog

个人学习博客 + Algorithm 可视化专栏。基于 [Astro](https://astro.build)，部署在 GitHub Pages。

## 本地开发

```bash
npm install
npm run dev      # http://localhost:4321/cecilia-blog/
npm run build    # 输出到 dist/
```

## 写一篇新文章

```bash
npm run new -- post "文章标题"
npm run new -- algo "Two Sum" --number 1 --difficulty Easy
```

新文件默认 `draft: true`：本地 `npm run dev` 能看到，线上不会发布。写完改成 `false` 再推送。

| 类型 | 位置 | 网址 |
|---|---|---|
| 博客 | `src/content/posts/*.md` | `/posts/<文件名>/` |
| 算法专栏 | `src/content/algorithm/*.md` | `/algorithm/<文件名>/` |
| 交互课程 | `public/labs/<题目>/index.html` | `/labs/<题目>/` |

算法文章的 frontmatter 里写 `lab: labs/<题目>/`，页面上就会出现 “Start learning” 入口。
Markdown 支持 `.mdx`，需要时可以直接在文章里嵌入组件。

## 部署

推送到 GitHub 的 `main` 分支后，`.github/workflows/deploy.yml` 会自动构建并发布。

首次需要在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。

网址由 `astro.config.mjs` 里的 `site` 和 `base` 决定：

- 项目站 `https://mitmydreams.github.io/cecilia-blog/`：`base: '/cecilia-blog'`，仓库名 `cecilia-blog`
- 个人主站 `https://mitmydreams.github.io/`：`base: '/'`，仓库名 `MITmydreams.github.io`
