# curu-labs.github.io

[![Deploy GitHub Pages](https://github.com/curu-labs/curu-labs.github.io/actions/workflows/pages.yml/badge.svg)](https://github.com/curu-labs/curu-labs.github.io/actions/workflows/pages.yml)

**Curu Labs 官方门户与 [VBot Hub](https://github.com/curu-labs/vbot-hub) 在线岗位/技能集市（`https://curu-labs.github.io`）。**

## 功能模块

- **真实协作链路演示**：切换体验「代码开发 Worktree 隔离」、「PR 行级评审」与「定时巡检无事静默」三大工作流及 Pending 审批卡片。
- **架构与安全边界导览**：交互式拆解桌面端、无状态 Go 控制面、端云同构 Rust Runner 与安全护栏。
- **在线岗位与技能集市**：内置快照首屏秒开，同时在浏览器端自动拉取 `curu-labs/vbot-hub` 最新 `catalog.json`；支持关键词检索、按角色分类过滤、审阅系统指令与审批正则，并一键下载 `.json` / `.md` 导入 VBot 工作台。
- **深色 / 浅色双主题切换**。

## 本地开发与构建

```bash
pnpm install
pnpm dev        # 启动本地预览
pnpm typecheck  # TypeScript 严格类型检查
pnpm build      # 生成静态站点至 dist/
```

推送到 `main` 分支后由 GitHub Actions 自动构建并发布至 GitHub Pages。
