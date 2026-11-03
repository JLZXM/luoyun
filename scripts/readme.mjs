// 根据文章生成 README 里的目录，和周刊仓库一样在 GitHub 首页就能浏览全部文章
import fs from 'node:fs';

const dir = 'src/content/posts';
const names = { life: '生活', tech: '技术', ai: 'AI', tools: '工具' };
const siteUrl = (process.env.SITE_URL || '').replace(/\/$/, '') + (process.env.BASE_PATH || '').replace(/\/$/, '');

const posts = fs
  .readdirSync(dir)
  .filter((f) => /^\d+.*\.md$/.test(f))
  .map((f) => {
    const fm = fs.readFileSync(`${dir}/${f}`, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
    const get = (k) => fm.match(new RegExp(`^${k}:\\s*(.*)$`, 'm'))?.[1]?.trim() ?? '';
    return { num: Number.parseInt(f, 10), file: f, title: get('title'), category: get('category'), draft: get('draft') === 'true' };
  })
  .filter((p) => !p.draft)
  .sort((a, b) => b.num - a.num);

const list = posts
  .map((p) => {
    const link = siteUrl ? `${siteUrl}/posts/${p.num}/` : `src/content/posts/${encodeURIComponent(p.file)}`;
    return `* [${String(p.num).padStart(3, '0')} · ${p.title}](${link}) \`${names[p.category] ?? p.category}\``;
  })
  .join('\n');

const readme = fs.readFileSync('README.md', 'utf8');
const out = readme.replace(/<!-- POSTS:START -->[\s\S]*<!-- POSTS:END -->/, `<!-- POSTS:START -->\n${list}\n<!-- POSTS:END -->`);
fs.writeFileSync('README.md', out);
console.log(`README 已更新，共 ${posts.length} 篇`);
