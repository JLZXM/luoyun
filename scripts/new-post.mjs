// 用法：npm run new -- "文章标题" [life|tech|ai|tools]
import fs from 'node:fs';
import path from 'node:path';

const dir = 'src/content/posts';
const [title, category = 'life'] = process.argv.slice(2);
if (!title) {
  console.error('用法：npm run new -- "文章标题" [life|tech|ai|tools]');
  process.exit(1);
}
if (!['life', 'tech', 'ai', 'tools'].includes(category)) {
  console.error(`未知栏目 ${category}，可选：life tech ai tools`);
  process.exit(1);
}

const nums = fs.readdirSync(dir).map((f) => Number.parseInt(f, 10)).filter(Number.isFinite);
const next = String((nums.length ? Math.max(...nums) : 0) + 1).padStart(3, '0');
const date = new Date().toLocaleDateString('sv-SE'); // YYYY-MM-DD
const safe = title.replace(/[\\/:*?"<>|\s]+/g, '-');
const file = path.join(dir, `${next}-${safe}.md`);

fs.writeFileSync(
  file,
  `---
title: ${title}
date: ${date}
category: ${category}
tags: []
description:
draft: true
---

`,
);
console.log(`已创建 ${file}（draft: true，写完后改为 false 再发布）`);
