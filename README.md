# Curu Labs 门户

[![Deploy GitHub Pages](https://github.com/curu-labs/curu-labs.github.io/actions/workflows/pages.yml/badge.svg)](https://github.com/curu-labs/curu-labs.github.io/actions/workflows/pages.yml)

[Curu Labs 门户](https://curu-labs.ai/) 展示实验室项目，并提供 [VBot Hub](https://github.com/curu-labs/vbot-hub) 的岗位、技能和 MCP 目录。门户是独立的静态站点，无需连接运行中的 `controld`。

## 页面功能

- 在工作台演示中批准或驳回一次推送请求，了解从工作树、审批到创建 PR 的流程。
- 查看 Curu 名称的由来、提花机影像和实验室的项目。鼠标悬停或键盘聚焦时可预览每个项目。
- 在浏览器中模拟命令审批。页面仅匹配当前各岗位的 `require_rules` 和工具白名单，不执行输入的命令。
- 浏览和下载岗位 JSON、技能 Markdown 与 MCP 清单。页面先显示内置快照，再从 `curu-labs/vbot-hub` 同步目录。项目列表按当前显示的目录统计数量。
- 选择本机源码或 Docker Compose，生成新工作目录的准备命令。命令只准备文件或编译控制面，不启动服务。配置登录和密钥后，按[控制面指南](https://github.com/curu-labs/vbot-controld#本地构建与启动)、[桌面端指南](https://github.com/curu-labs/vbot-app#本地开发与构建)或[单机部署指南](https://github.com/curu-labs/vbot-deploy#readme)继续。Kubernetes 用户可在 [Helm Chart 发布工作流](https://github.com/curu-labs/vbot-deploy/actions/workflows/chart-release.yml)查阅发布状态。

## 本地开发与构建

使用 Node.js 22 和 pnpm 10.22.0。

```bash
pnpm install --frozen-lockfile
pnpm dev        # 启动本地预览
pnpm typecheck  # TypeScript 严格类型检查
pnpm build      # 生成静态站点至 dist/
```

推送到 `main` 分支后，[GitHub Actions](.github/workflows/pages.yml) 自动构建并发布至 GitHub Pages。

## 许可

本站代码采用 [MIT 许可](LICENSE)。媒体文件及署名见 [public/media/credits.json](public/media/credits.json) 和页脚。各项目的使用条件见各自仓库，例见 [vbot-controld 的 PolyForm Noncommercial 1.0.0 许可](https://github.com/curu-labs/vbot-controld/blob/main/LICENSE)。
