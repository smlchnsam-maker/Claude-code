---
name: content-pipeline
description: 自媒体内容生产全流程编排（选题→反馈→创作→视觉→多模态→发布复盘）。当用户要做小红书/公众号/短视频等自媒体内容，且需要贯穿"找选题、听用户反馈、写第一版、做可发布素材、做多媒体延展、发布收反馈"整条链路时使用。串联 agent-reach、media-crawler、auto-redbook-skills、nuwa-skill、huashu-design、guizang-social-card-skill、generative-media-skills、social-auto-upload 八个技能/工具。Use when the user wants an end-to-end content production workflow (topic discovery, audience listening, drafting, visual assets, multimedia expansion, publish + feedback loop) for Xiaohongshu/WeChat/short-video content.
---

# Content Pipeline (内容生产线)

10 个 skill 串成一条内容生产线，对应下面 6 个阶段。工具负责把重复环节跑顺；选题判断和账号视角，仍由用户自己做主 — 这条流程只负责执行，不替用户做判断。

## 六阶段流程

| # | 阶段 | 用到的 skill / 工具 | 目录 | 说明 |
|---|------|---------------------|------|------|
| 01 | 找选题 | **agent-reach** | `.claude/skills/agent-reach` | 用 Agent-Reach 的 CLI 扫全网（X/Reddit/YouTube/GitHub/B站/小红书等 13+ 平台），产出候选选题列表。"Horizon" 未能找到对应的真实公开仓库/工具，本次编排未接入，如需要请提供具体来源。 |
| 02 | 听用户怎么说 | **media-crawler** | `.claude/skills/media-crawler` | 用 MediaCrawler 抓取目标平台（小红书/抖音/B站/微博等）上相关笔记的评论，提炼用户真实反馈。注意：这是一个爬虫工具而非 Skill 包，需要遵守目标平台服务条款，按其 README 配置后再运行。 |
| 03 | 写出第一版 | **auto-redbook-skills** + **nuwa-skill** | `.claude/skills/auto-redbook-skills`, `.claude/skills/nuwa-skill` | 先用 nuwa-skill 蒸馏/调用目标人物或账号视角的表达 DNA（可选），再用 Auto-Redbook-Skills 撰写标题+正文初稿。 |
| 04 | 做成可发布素材 | **huashu-design** + **guizang-social-card-skill** | `.claude/skills/huashu-design`, `.claude/skills/guizang-social-card-skill` | huashu-design 出高保真原型/长图/动画；guizang-social-card-skill 出小红书图文卡片、公众号封面对。二选一或组合使用，按最终交付形态决定。 |
| 05 | 做多媒体延展 | **generative-media-skills** | `.claude/skills/generative-media-skills` | 需要图片/视频/音频延展素材时调用，依赖 muapi.ai 的付费 API Key（用户需自行配置）。 |
| 06 | 发出去再收反馈 | **social-auto-upload** + **media-crawler** | `.claude/skills/social-auto-upload`, `.claude/skills/media-crawler` | social-auto-upload 一键发布到抖音/小红书/视频号/B站/YouTube 等平台（需要用户自己登录对应账号，本技能不代管凭证）；发布后用 media-crawler 回抓评论，回到第 02 步形成闭环。 |

```
01 找选题 → 02 听反馈 → 03 写第一版 → 04 可发布素材 → 05 多媒体延展 → 06 发布收反馈
   ↑______________________________________________________________________|
                              (回到下一轮选题)
```

## 使用方式

1. 明确本轮目标：账号定位、平台、内容形态（图文/视频）。
2. 按顺序调用上表对应阶段的 skill；每个 skill 的具体用法见各自目录下的 `SKILL.md`。
3. 不必每次跑完全部 6 步——用户可以只借用其中某几步（例如只要 04+06：做素材+发布）。
4. 涉及登录凭证、API Key、爬虫目标站点的合规性，均需用户自行确认与配置，本编排 skill 不代为处理。

## 已知缺口

- 图片中的 **"Horizon"**（选题阶段的第二个工具）没有找到对应的真实可安装仓库，未纳入本次安装。如果用户能提供具体来源，可以补装。
