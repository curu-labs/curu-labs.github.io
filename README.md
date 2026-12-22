# Curu Labs 门户

[![Deploy GitHub Pages](https://github.com/curu-labs/curu-labs.github.io/actions/workflows/pages.yml/badge.svg)](https://github.com/curu-labs/curu-labs.github.io/actions/workflows/pages.yml)

[Curu Labs 门户](https://curu-labs.ai/) 展示实验室项目，并提供 [VBot Hub](https://github.com/curu-labs/vbot-hub) 的岗位、技能和 MCP 目录。门户是独立的静态站点，无需连接运行中的 `controld`。

## 站点结构

- [首页](https://curu-labs.ai/)展示三个项目和工程手记。[关于我们](https://curu-labs.ai/about/)介绍实验室、织机插图和参与途径。
- [VBot](https://curu-labs.ai/vbot/) 和 [VCoder Cloud](https://curu-labs.ai/vcoder-cloud/) 各有独立的操作示例、运行条件和源码入口。
- [工作台演示](https://curu-labs.ai/demo/)允许访客批准或驳回一次模拟的 PR 创建请求。命令实验仅在浏览器内匹配岗位的 `require_rules` 和工具白名单，不执行命令。
- [资源库](https://curu-labs.ai/hub/)支持分类、搜索、键盘操作和下载。先展示 [vbot-hub 快照](https://github.com/curu-labs/vbot-hub/tree/3e01202355c866b0aef85d17c6965613e1866076)，再读取公开仓库的最新目录。连接凭据由用户在自己的工作台配置。
- [部署指南](https://curu-labs.ai/start/)提供本机或 Docker Compose 准备命令。命令只下载项目并编译或复制配置。启动服务前还需配置登录和密钥。Kubernetes 用户可在 [Helm Chart 发布工作流](https://github.com/curu-labs/vbot-deploy/actions/workflows/chart-release.yml)查阅发布状态。

## 首页视觉

首页用 [star.ts](src/star.ts) 计算四芒星的三维投影，再由 [wordField.ts](src/wordField.ts) 根据投影调整文字明暗。四芒星等比缩放，背景文字铺满屏幕。移动鼠标时，星形轻微转动，指针附近的文字变亮。启用“减少动态效果”后，图案保持静止。链接预览使用 [1200 × 630 静态图](public/media/curu-labs.png)。

## 更新内容

中文使用原有路径，英文版位于 `/en/`。页头可切换同一页面的语言，保留查询参数和片段。访客手动选择的语言会保存在当前浏览器中，供下次直接打开首页时使用。正文链接通过 `useLanguage()` 的 `href("/about/")` 等方法生成，媒体路径和外部地址保持不变。

在 [src/data/notes.ts](src/data/notes.ts) 中维护中英文工程手记，两种语言共用 `slug`、合入日期和源码链接。首页、独立文章和两份 RSS（`/feed.xml` 和 `/en/feed.xml`）从同一份内容生成。项目描述和代码链接在 [Projects.tsx](src/components/Projects.tsx)。

页面清单由 [App.tsx](src/App.tsx) 维护。构建时 [prerender.tsx](src/prerender.tsx) 输出静态 HTML、404 页、站点地图和 RSS。只有标记了 `interactive` 的页面会在浏览器加载 React。改动路径时请兼容已有链接，包括旧版首页的片段标识符。

## 本地开发与构建

使用 Node.js 22 和 pnpm 10.22.0。

```bash
pnpm install --frozen-lockfile
pnpm dev        # 启动本地预览
pnpm typecheck  # TypeScript 严格类型检查
pnpm build      # 生成静态站点至 dist/ 并检查站内链接
pnpm preview    # 预览实际构建结果
```

推送到 `main` 分支后，[GitHub Actions](.github/workflows/pages.yml) 自动构建并发布至 GitHub Pages。

## 许可

本站代码采用 [MIT 许可](LICENSE)。关于页的织机电脑为 Curu Labs 使用 AI 生成的概念插图。历史媒体文件及署名见 [public/media/credits.json](public/media/credits.json) 和[关于我们](https://curu-labs.ai/about/#credits)。各项目的使用条件见各自仓库，例见 [vbot-controld 的 PolyForm Noncommercial 1.0.0 许可](https://github.com/curu-labs/vbot-controld/blob/main/LICENSE)。
