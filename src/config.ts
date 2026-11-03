// 站点信息：改成你自己的
export const SITE = {
  title: '落云笔记',
  author: 'Luoyun',
  description: '一个座舱软件工程师的不枯燥记录：生活、技术、AI 与好用的工具',
  github: 'https://github.com/JLZXM',
  repo: 'JLZXM/luoyun',
};

// 栏目：key 用于 URL 和 frontmatter 的 category 字段
export const CATEGORIES = {
  life: { name: '生活', desc: '日常、旅行、吃喝与随想' },
  tech: { name: '技术', desc: 'BSP、显示链路、性能分析等技术沉淀' },
  ai: { name: 'AI', desc: 'AI 工具使用、提示词与工作流' },
  tools: { name: '工具', desc: '好用的软件、硬件与效率技巧' },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;

// 评论：基于 GitHub Discussions 的 giscus，去 https://giscus.app 生成参数后填入；repoId 为空则不显示评论
export const GISCUS = {
  repo: SITE.repo,
  repoId: '',
  category: 'General',
  categoryId: '',
};
