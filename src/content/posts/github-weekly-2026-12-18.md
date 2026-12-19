---
title: GitHub 工具周报 · 2026-12-18
date: 2026-12-18
category: tools
tags: [GitHub, 开源工具, 周报]
description: 这期选了 3 个工具。用 Argus 回看卡顿现场，用 Magnitude 在本地跑模型，用 Orca 分开处理并行的代码改动。
draft: false
---

电脑突然卡了半分钟。等你打开任务管理器，CPU 占用已经回到了个位数。这个时候，最想点的可能是一个“倒退 30 秒”的按钮。

这期先看能帮你回看现场的 **Argus**，再聊两个做 AI 开发时容易碰到的问题。显存装不下模型怎么办？两个助手同时改一个仓库，怎么分开看它们的改动？

3 个项目都出现在 12 月 19 日复核的 [GitHub Trending 周榜](https://github.com/trending?since=weekly) 上。周榜滚动更新，下面按使用场景排列。功能依据项目文档和发布记录整理，未做本机性能实测。

## 🛠️ 桌面与性能排查

### [Ray-lea/Argus](https://github.com/Ray-lea/Argus)

Argus 是一款 Windows 任务管理器。它的历史页可以直接点选曲线上的某个时刻，查看当时最忙的进程。项目文档写的是默认保留 30 天的记录。

**怎么用这条线索？** 假设下午 3 点编译时卡了一次，先点峰值，再点两分钟前编译还算流畅的位置。如果两个时刻排在第一位的都是编译器，倒值得看看第二、第三名多了谁。

前提是当时已经在采集。忙碌的进程只能给出排查方向，要确认界面线程究竟在等什么，还要看更细的跟踪记录。

[版本记录 v0.9.1](https://github.com/Ray-lea/Argus/releases/tag/v0.9.1) · [AGPL-3.0-or-later](https://github.com/Ray-lea/Argus/blob/main/LICENSE)

## 🤖 本地模型与 AI 开发

### [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude)

想在自己的电脑上跑一个大模型，先看它的结构。混合专家模型（MoE）每生成一个词元，通常只会用到一部分专家。Magnitude 利用这个特点，把常用部分放在显存里，其余部分分放到内存和 SSD，提前把预计要用的专家读进来。

**值得测的是等待时间。** 拿同一段代码连续问两个问题，分别记下第一次等多久才开始出字、追问时输出是否流畅。数据来不及从 SSD 读进来，生成就可能停顿。换成每一步都要用到大部分权重的稠密模型，也别照搬这套预期。

[CLI 0.3.40 发布记录](https://github.com/magnitudedev/magnitude/releases/tag/%40magnitudedev%2Fcli%400.3.40) · [Apache-2.0](https://github.com/magnitudedev/magnitude/blob/main/LICENSE)

### [stablyai/orca](https://github.com/stablyai/orca)

一个助手在修解析器，另一个在补回归测试。如果共用一个目录，测试突然通过了，很难说清它跑的是哪一版代码。

Orca 可以用 Git worktree 给两个任务各开一个工作目录，还能在差异视图里选中具体的代码行，把意见发回给对应的助手。

**把两份改动合起来之前，先留一次失败记录。** 让写测试的助手在旧代码上复现问题，再把同一份测试放到修复分支跑一遍。两个目录仍可能共用同一个数据库或服务端口，涉及这些资源时记得单独配置。

[版本记录 v1.4.314](https://github.com/stablyai/orca/releases/tag/v1.4.314) · [MIT](https://github.com/stablyai/orca/blob/main/LICENSE)
