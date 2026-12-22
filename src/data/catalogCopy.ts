import { FALLBACK_CATALOG } from "./hubSnapshot";

// Keep the short copy on the website. Downloads and code previews use the source files.
const summaries: Record<string, string> = {
  "bots/chief-assistant.json": "拆分任务，整理待办，记录工作偏好。新增定时任务需要你批准。",
  "bots/committer-guard.json": "检查合并条件，准备发版。对远端仓库的任何更改都需要你批准。",
  "bots/feishu-concierge.json": "接收飞书私聊，转交消息，设置外出通知。不支持群聊。",
  "bots/oncall-sentinel.json": "检查构建、测试和日志，只在发现异常时告警。",
  "bots/plane-pm.json": "跟踪工作项，整理周报。新建工作项时先给你看草稿，确认后再提交。",
  "bots/playtest-qa.json": "在浏览器中测试，发现问题就截图。付款、删除数据等操作需要事先批准。",
  "bots/pr-reviewer.json": "检查 PR 中的并发和安全问题。发表评论或关闭讨论前需要你批准。",
  "bots/swe-engineer.json": "在独立的 Git 工作树里改代码、跑测试。经你批准后推送代码、创建 PR。",

  "skills/assistant-getting-started.md": "第一次使用首席助理，可以从整理待办或起草周报开始。",
  "skills/branch-stop-loss.md": "主分支构建失败或合并出错时，列出回滚方案。回滚、清理分支前先请你确认。",
  "skills/codereview-onboarding.md": "连接 GitHub 或 Gitea，选一个 PR 做首次评审。发布意见前请你确认。",
  "skills/committer-onboarding.md": "选定仓库，约定合并条件、重点检查的文件和回滚方式。",
  "skills/controlled-merge-check.md": "核对 PR 的构建结果和评审意见。只有检查通过、具备合并权限且你已批准，才能合并。",
  "skills/export-bot-template.md": "导出岗位模板前，去掉密钥、内网地址和个人信息，生成分享预览。",
  "skills/feishu-onboarding.md": "扫码或手动连接飞书应用，用配对码绑定私聊，再发一条消息测试。",
  "skills/plane-onboarding.md": "连接 Plane，选定工作区，设置周报时间。确认预览后才能创建工作项。",
  "skills/playtest-onboarding.md": "选定测试网址和报告格式，开始第一次浏览器测试。需要登录时由你接管。",
  "skills/release-prep.md": "核对版本号和待发布的改动，起草发布说明。打标签或发布版本都需要批准。",
  "skills/repo-architecture-map.md": "从仓库目录和代码入口画出模块依赖图，说明各模块的用途。",
  "skills/repo-governance-audit.md": "只读检查分支保护、密钥泄露和依赖风险。提交修复 PR 前先请你确认。",
  "skills/swe-onboarding.md": "连接代码仓库和 Coder 工作区。只分析本地代码时，可以跳过这一步。",
  "skills/write-skill.md": "把验证过的步骤写成技能，经你批准后保存到云端技能库。",

  "mcp/coder.json": "连接 Coder 工作区，在独立的 Git 工作树里运行 VCoder Cloud 任务。",
  "mcp/confluence.json": "搜索知识库，查看页面和评论。新建或修改页面需要批准。",
  "mcp/feishu.json": "搜索飞书云文档和知识库，阅读评论。默认需经审批才能写入。",
  "mcp/gitea-mcp.json": "填入自己的 Gitea 地址，查看构建记录。改文件、建分支或更新 Issue 都需批准。",
  "mcp/gitea.json": "在自建或托管的 Gitea 上查看仓库和 PR，经批准后提交评审意见。",
  "mcp/github-mcp.json": "查看 GitHub Actions 运行记录。修改文件、创建分支或更新 Issue 都需批准。",
  "mcp/github.json": "查看仓库和 PR，经批准后提交评审意见。也支持用 GitHub 设备码登录。",
  "mcp/jira.json": "查看项目看板和迭代进度。创建或修改 Jira 工作项需要批准。",
  "mcp/plane.json": "查看项目、工作项、迭代和模块。默认需经审批才能修改。",
  "mcp/postman.json": "查看 API 集合、环境变量和接口规范。写入前需要批准。",
  "mcp/rancher.json": "查看和管理 Kubernetes 集群与工作负载。默认开启审批。",
};

const { bots, skills, mcp = [] } = FALLBACK_CATALOG;
const originals = new Map([...bots, ...skills, ...mcp].map(({ path, description }) => [path, description]));

// Show upstream descriptions for new or revised entries until the summaries are reviewed.
export function catalogCopy({ path, description }: { path: string; description: string }) {
  const summary = originals.get(path) === description ? summaries[path] : undefined;
  return { description, summary: summary ?? description };
}
