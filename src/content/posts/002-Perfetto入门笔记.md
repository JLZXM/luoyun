---
title: Perfetto 入门：抓一份能看懂的 trace
date: 2026-11-03
category: tech
tags: [Android, 性能, Perfetto]
description: 示例文章：用 Perfetto 抓取 Android 系统 trace 的最小流程。
draft: false
---

> 这是一篇示例技术文章，用来展示代码块、表格等排版效果，可以直接删掉换成你自己的内容。

## 抓取

```bash
adb shell perfetto -o /data/misc/perfetto-traces/trace.pftrace -t 10s \
  sched freq idle am wm gfx view binder_driver hal dalvik
adb pull /data/misc/perfetto-traces/trace.pftrace .
```

然后把文件拖进 <https://ui.perfetto.dev> 即可查看。

## 常用视角

| 想看什么 | 关注的轨道 |
| --- | --- |
| 掉帧 | `RenderThread`、`SurfaceFlinger`、`Expected/Actual Timeline` |
| 启动慢 | `bindApplication`、`activityStart` |
| CPU 抢占 | CPU 调度轨道 + 线程状态 |

## 小结

先抓到数据，再谈分析。
