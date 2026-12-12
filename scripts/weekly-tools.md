# 落云笔记的 GitHub 工具周报

每周五北京时间 10:00 计划运行，GitHub 排队可能稍有延迟。工作流合入 main 后生效。每期独立使用 `weekly-tools/YYYY-MM-DD` 分支，生成 `src/content/posts/github-weekly-YYYY-MM-DD.md`。文章使用日期网址，手写文章继续从 005 等数字编号顺延。

## 第一次使用

1. 在 [Actions 权限设置](https://github.com/JLZXM/luoyun/settings/actions) 允许 Actions 创建 PR。仓库的默认令牌权限可保持只读。只有 main 上的定时或手动任务需要写权限，PR 检查仅使用只读权限。
2. 要让 Gemini 筛选并撰写中文简介，在 [Actions Secrets](https://github.com/JLZXM/luoyun/settings/secrets/actions) 新建 `GEMINI_API_KEY`。可用同页 Variables 的 `GEMINI_MODEL` 指定模型，默认 `gemini-3.6-flash`。只向模型提交公开仓库名和简介。请按自己的 API 配额和计费设置使用。
3. 合入功能后，可在 [GitHub 工具周报](https://github.com/JLZXM/luoyun/actions/workflows/weekly-tools.yml) 选择 main 并点 Run workflow。手动运行也会按北京时间当天日期提真实 PR。只想预览时可用下方本地命令。

## 每周审稿

- 数据来自 [GitHubTrendingRSS](https://github.com/mshibanami/GitHubTrendingRSS) 的综合、Rust、Go、Python、TypeScript 周榜。入选代表近期热门，仓库可能早已发布。脚本按排名交替取样，排除近 28 天已合入周报中的仓库。
- 选出 6 至 9 个工具。Gemini 未配置、调用失败或返回内容未通过校验时，改用关键词筛选和项目原文，PR 正文会标明模式。此时请补充中文介绍，检查分类。榜单超过 7 天会被跳过，合格工具不足 6 个或构建失败时不提 PR。
- 在 PR 的 Files changed 核对链接、功能、许可证和推荐理由。可以把文中的 TODO 注释替换成实测体验。删改条目后同步更新摘要和总数。
- 文章已设为 `draft: false`，以便合并后沿用 Deploy 发布到 Pages。审稿期间留在 PR 即可。仓库公开，PR 中的内容也会公开。
- 同日重跑会跳过已有稿件及任何状态的同日 PR，保留手工改动。如果推送分支成功而创建 PR 失败，可在 GitHub 从已有分支向 main 补建 PR。

## 本地验证

要验证 GitHub 上的真实密钥，在 Actions 手动运行时选择已包含预览功能的非 main 分支。工作流会调用 Gemini，成功后可从运行页面下载保留两天的 `weekly-preview`。预览不会修改已有稿件或创建 PR。缺密钥、请求超时或内容校验失败时，预览任务直接报错。选择 main 仍会执行正式提稿流程。

使用 Python 3.10 以上版本，无需安装 Python 依赖。预览目录放在博客外，避免误发布。

```bash
python3 -B -m unittest discover -s scripts -p 'test_weekly.py'
python3 scripts/generate_weekly.py --output-dir "$(mktemp -d)"
```

PR 检查在临时工作目录中生成一篇测试稿，检查 Astro 构建、RSS 和 README。测试稿不会提交。
