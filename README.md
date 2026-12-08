# curu-labs.github.io

[![Deploy GitHub Pages](https://github.com/curu-labs/curu-labs.github.io/actions/workflows/pages.yml/badge.svg)](https://github.com/curu-labs/curu-labs.github.io/actions/workflows/pages.yml)

**Curu Labs 官方门户与 [VBot Hub](https://github.com/curu-labs/vbot-hub) 在线岗位 / 技能 / MCP 集市（`https://curu-labs.github.io`）。**

## 页面结构

- **首屏**：一个能点的 VBot 工作台片段，SWE 工程师的 `git push` 停在审批卡上，可批准或驳回。
- **名字的由来**：Curu 意为「技艺」，以雅卡尔提花机与打孔卡为线索，配一段提花机运转的静音循环影像。
- **实验室的项目**：已开源与正在迁入的全部仓库，悬停或聚焦某一行时右侧显示该项目的界面片段。
- **看谁会停下**：访客输入任意命令，按 vbot-hub 各岗位 BotSpec 里的 `require_rules` 与工具白名单原文实时判定。
- **岗位、技能与 MCP 集市**：内置快照首屏即出，随后在浏览器端拉取 `curu-labs/vbot-hub` 最新 `catalog.json`、各岗位 BotSpec 与声明式 MCP 目录；点开任意一行可阅读系统指令、审批规则、技能与连接端点，并下载 `.json` / `.md` 供工作台或控制面复用。
- **一个改动怎么上线**：随滚动切换的三步演示：工作树、等待审批、推送开 PR。
- **新建工作台**：填名称、选运行方式（本机源码或 Docker Compose），生成并复制部署命令。

页面为纯 CSS（`src/index.css`），无 UI 框架。图片与影像存放在 `public/media/`，来源与许可见 `public/media/credits.json` 及页脚署名。

## 本地开发与构建

```bash
pnpm install
pnpm dev        # 启动本地预览
pnpm typecheck  # TypeScript 严格类型检查
pnpm build      # 生成静态站点至 dist/
```

推送到 `main` 分支后由 GitHub Actions 自动构建并发布至 GitHub Pages。
