import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkBreaks from 'remark-breaks';

// 部署到 GitHub Pages 时由 Actions 注入；本地开发用默认值
// - 仓库名为 <用户名>.github.io：BASE_PATH 为空
// - 其他仓库名（如 blog）：BASE_PATH=/blog
const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  markdown: {
    // 和周刊一样：单个换行即换行，方便写「标题 / 链接 / 点评」三行格式
    remarkPlugins: [remarkBreaks],
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
