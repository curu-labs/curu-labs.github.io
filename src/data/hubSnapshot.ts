export interface BotSpecSkill {
  name: string;
  description: string;
  body: string;
}

export interface BotSpecRoutine {
  name: string;
  cron_expr?: string;
  interval_minutes?: number;
  prompt: string;
}

export interface BotSpecPackage {
  format: string;
  name: string;
  avatar?: string;
  role?: string;
  description: string;
  instructions: string;
  getting_started?: string;
  tools_allowlist?: string[];
  require_rules?: string[];
  allow_rules?: string[];
  skills: BotSpecSkill[];
  routines: BotSpecRoutine[];
  plugins: unknown[];
  memories: string[];
}

export interface CatalogBotEntry {
  id: string;
  name: string;
  avatar: string;
  role: string;
  description: string;
  path: string;
  skill_count: number;
  routine_count: number;
  sha256: string;
}

export interface CatalogSkillEntry {
  name: string;
  description: string;
  path: string;
  sha256: string;
}

export interface CatalogMcpEntry {
  app_id: string;
  slug: string;
  title: string;
  description: string;
  kind: string;
  auth_type: string;
  endpoint_url: string;
  path: string;
  sha256: string;
}

export interface McpSpecPackage {
  app_id: string;
  slug: string;
  title: string;
  description: string;
  kind: string;
  auth_type: string;
  endpoint_url: string;
  oauth_authorize_url?: string;
  oauth_token_url?: string;
  oauth_token_body?: string;
  oauth_scopes?: string;
  token_header?: string;
  token_prefix?: string;
  token_hint?: string;
  headers?: Record<string, string>;
  enabled: boolean;
}

export interface HubCatalog {
  version: number;
  bots: CatalogBotEntry[];
  skills: CatalogSkillEntry[];
  mcp?: CatalogMcpEntry[];
}

export const FALLBACK_CATALOG: HubCatalog = {
  "version": 1,
  "bots": [
    {
      "id": "chief-assistant",
      "name": "首席助理",
      "avatar": "👑",
      "role": "chief",
      "description": "你的默认对接同事：理解目标、拆解推进、管理记忆与例行事项",
      "path": "bots/chief-assistant.json",
      "skill_count": 1,
      "routine_count": 0,
      "sha256": "14fc7b2b97889c5d7d04b5aaf76d9df510e36e885a17ef9e4302d9c1a96dc0c1"
    },
    {
      "id": "committer-guard",
      "name": "代码提审把关员",
      "avatar": "⚡",
      "role": "committer",
      "description": "核查分支质量、敏感路径变更与发版检查单，严守远端写操作审批",
      "path": "bots/committer-guard.json",
      "skill_count": 1,
      "routine_count": 0,
      "sha256": "79b4a2ca0bf28abc2fc485e0d6ab9f2870455018b14ea0f0b3a1d1a7d96a84bb"
    },
    {
      "id": "feishu-concierge",
      "name": "飞书外勤管家",
      "avatar": "📊",
      "role": "feishu",
      "description": "协助扫码/配对绑定飞书私聊、管理外出免打扰模式与跨同事消息转交",
      "path": "bots/feishu-concierge.json",
      "skill_count": 1,
      "routine_count": 0,
      "sha256": "ed972ffb13ff1cefd31cf32499b024dc3b42ae117a6bbea34d81cc2e4be5c594"
    },
    {
      "id": "oncall-sentinel",
      "name": "巡检值班员",
      "avatar": "📡",
      "role": "oncall",
      "description": "定时巡检构建状态与异常日志，无事静默、有事告警",
      "path": "bots/oncall-sentinel.json",
      "skill_count": 0,
      "routine_count": 1,
      "sha256": "966ac06fc1cfce60262052b11b9f7b4f169958a182f90588e365ef31ff0b5650"
    },
    {
      "id": "plane-pm",
      "name": "Plane 项目助理",
      "avatar": "📋",
      "role": "plane",
      "description": "同步 Plane 工作项、迭代周期与阻塞风险，写操作先审后改",
      "path": "bots/plane-pm.json",
      "skill_count": 1,
      "routine_count": 0,
      "sha256": "1a4c8c19f2067388d011c1c9e8b23c6ecbb57edde2a27951a18884af5ba68acb"
    },
    {
      "id": "playtest-qa",
      "name": "体验走查测试员",
      "avatar": "🧭",
      "role": "playtest",
      "description": "在云桌面浏览器执行端到端页面走查、表单上传与截图验收报告",
      "path": "bots/playtest-qa.json",
      "skill_count": 1,
      "routine_count": 0,
      "sha256": "1729c77bbaa5e73f1b02c4070094b25e633f91e7ce21026fb6a9746293d1ef6a"
    },
    {
      "id": "pr-reviewer",
      "name": "代码评审员",
      "avatar": "🔍",
      "role": "pr_review",
      "description": "只读深度审查代码变更中的并发、安全与回归缺陷",
      "path": "bots/pr-reviewer.json",
      "skill_count": 1,
      "routine_count": 0,
      "sha256": "3c28d8bc56c3e4db74dbeb28e846c06cec41c3fa25fd2fe8a30fdf92048a7bab"
    },
    {
      "id": "swe-engineer",
      "name": "SWE 工程师",
      "avatar": "🛠️",
      "role": "swe",
      "description": "连接用户常驻 K8s Coder 研发工作区，调度 VCoder Cloud 在独立 Worktree 编码测试并受控提 PR",
      "path": "bots/swe-engineer.json",
      "skill_count": 1,
      "routine_count": 0,
      "sha256": "5fc155b44e993f0f5025dd245a66b9a5ac9d168665561014361be890dc55ec9d"
    }
  ],
  "skills": [
    {
      "name": "assistant-getting-started",
      "description": "首席助理首次接待引导：梳理日常办公偏好、常驻 K8s Coder 工作区与长期记忆约定",
      "path": "skills/assistant-getting-started.md",
      "sha256": "682a2bbef3dc9e77fa4b97730b0303ae2fede2c9ab771262328cbcc6c48c7b00"
    },
    {
      "name": "codereview-onboarding",
      "description": "代码评审员作业规范：只读拉取 PR Diff、按 P0/P1 分层定位文件行号并跟进历史评审线程",
      "path": "skills/codereview-onboarding.md",
      "sha256": "06cd12a32ab880ea0201799347509c06a0513f35887744c8c73fd735d487b7da"
    },
    {
      "name": "committer-onboarding",
      "description": "代码提审与发布把关规范：核查变更范围、敏感路径、版本号与发版检查单",
      "path": "skills/committer-onboarding.md",
      "sha256": "5cd5631add937ed4455fd6895c6b57b80fb6f72f15dd7952f12f4b1728239099"
    },
    {
      "name": "export-bot-template",
      "description": "导出分享岗位包（bot_export）前的脱敏自检清单：剔除隐私记忆、精选通用技能",
      "path": "skills/export-bot-template.md",
      "sha256": "38d7964315fff1876565b949134a332eab0c492c021122e8df26f2d3ef832d6e"
    },
    {
      "name": "feishu-onboarding",
      "description": "飞书外勤管家引导：协助扫码/填写应用凭据、完成配对码绑定并合理使用外出免打扰模式",
      "path": "skills/feishu-onboarding.md",
      "sha256": "c3c6926783f6e0f85ade101a1e22b5e1711667c23aabb4442906003babf37a82"
    },
    {
      "name": "plane-onboarding",
      "description": "Plane 项目协同规范：查询项目周期与工作项，写操作前说明变更范围并等待用户批准",
      "path": "skills/plane-onboarding.md",
      "sha256": "ff40685ebdf536c3e00226314da904200926f414664ca4d86c56677bc74ea7d1"
    },
    {
      "name": "playtest-onboarding",
      "description": "浏览器走查与验收规范：用 browser_* 快照驱动页面验证，遇登录或验证码立即请求人工接管",
      "path": "skills/playtest-onboarding.md",
      "sha256": "e477c787372aeee2a4e04e77056c70cfe7ae2cc64b5a0f262cd8288e9753a1e7"
    },
    {
      "name": "swe-onboarding",
      "description": "SWE 工程师与 VCoder Cloud 作业规范：唤醒个人常驻 K8s Coder 工作区、隔离 Git Worktree 编码并提审 PR",
      "path": "skills/swe-onboarding.md",
      "sha256": "d0e3e5dfd6c136b956098a194c687d16ad8c37024394d9a0a7ac48be38efbc58"
    },
    {
      "name": "write-skill",
      "description": "沉淀可复用技能 SOP 的编写规范：何时以及如何用 skill_save 为用户保存高质量技能",
      "path": "skills/write-skill.md",
      "sha256": "0d2a099057ecbf0bb4f58cb2b61323f91fd7b79483911840f486e56581366a2d"
    }
  ],
  "mcp": [
    {
      "app_id": "builtin-coder",
      "slug": "coder",
      "title": "K8s Coder",
      "description": "连接个人常驻 K8s Coder 远程研发工作区，供办公同事向 VCoder Cloud 派发独立 Git Worktree 编程任务并一键跳转 Web IDE",
      "kind": "coder",
      "auth_type": "token",
      "endpoint_url": "https://coder.example.com",
      "path": "mcp/coder.json",
      "sha256": "5237fa094f09ade1f9473b77b9e9f8eb03b29863e1bbc85c992a0b2087abb5bd"
    },
    {
      "app_id": "builtin-confluence",
      "slug": "confluence",
      "title": "Confluence",
      "description": "搜索和读取 Confluence 知识库页面、评论与架构文档，新建或修改页面需用户批准",
      "kind": "mcp_http",
      "auth_type": "token",
      "endpoint_url": "http://confluence-mcp/mcp",
      "path": "mcp/confluence.json",
      "sha256": "0504527c443c46f3be3b43a012a49b47692e800fcda0c3af7698eb035904da2e"
    },
    {
      "app_id": "builtin-feishu",
      "slug": "feishu",
      "title": "飞书云文档",
      "description": "读取、搜索、创建与更新飞书云文档/知识库及评论（支持 OAuth 授权登录，写操作默认需审批）",
      "kind": "mcp_http",
      "auth_type": "oauth",
      "endpoint_url": "https://mcp.feishu.cn/mcp",
      "path": "mcp/feishu.json",
      "sha256": "2184a47cd6e2c38a9f7441057c71b318d54bd8a858fc1d9422d62f865966c7ff"
    },
    {
      "app_id": "builtin-gitea",
      "slug": "gitea",
      "title": "Gitea",
      "description": "读取自建或云端 Gitea 仓库、PR Diff、行内评审线程收口与受控分支推送",
      "kind": "gitea",
      "auth_type": "token",
      "endpoint_url": "https://gitea.cn/api/v1",
      "path": "mcp/gitea.json",
      "sha256": "242756aa7a6e193d259dcabf843d6f48a70ed06c8c8a9cf1afc29afae579c0b7"
    },
    {
      "app_id": "builtin-github",
      "slug": "github",
      "title": "GitHub",
      "description": "读取仓库、Issue 与 Pull Request；支持零密钥进沙箱的 PR 评审与 swe/* 分支提审（亦可启用 GitHub 设备码登录）",
      "kind": "github",
      "auth_type": "token",
      "endpoint_url": "https://api.github.com",
      "path": "mcp/github.json",
      "sha256": "a9bb1fe12353c3479969cb0953085211440f45086dda0983fd7735ec948182d3"
    },
    {
      "app_id": "builtin-jira",
      "slug": "jira",
      "title": "Jira",
      "description": "查询 Jira 项目、工作项、看板与迭代进度，创建或修改工作项需用户批准",
      "kind": "mcp_http",
      "auth_type": "token",
      "endpoint_url": "http://jira-mcp/mcp",
      "path": "mcp/jira.json",
      "sha256": "170302f12814da032f4328a855be3bf53c7436b5c33ededd4283234cd6c4d64b"
    },
    {
      "app_id": "builtin-plane",
      "slug": "plane",
      "title": "Plane",
      "description": "管理 Plane 项目、工作项、迭代周期与模块，写操作默认需用户审批确认",
      "kind": "mcp_http",
      "auth_type": "token",
      "endpoint_url": "https://mcp.plane.so/http/mcp",
      "path": "mcp/plane.json",
      "sha256": "a8a63f980a259badc37f23df6adab7ca5f5983aeef1c6e1adac96204055a0220"
    },
    {
      "app_id": "builtin-postman",
      "slug": "postman",
      "title": "Postman",
      "description": "查询与维护 Postman API 集合、环境变量与接口规范，写操作需用户批准",
      "kind": "mcp_http",
      "auth_type": "token",
      "endpoint_url": "https://mcp.postman.com/mcp",
      "path": "mcp/postman.json",
      "sha256": "0afa9e5d5a165d222dfba387d9278014c788ae2e75d6d60f0bf9b1e28c4f6a2c"
    },
    {
      "app_id": "builtin-rancher",
      "slug": "rancher",
      "title": "Rancher",
      "description": "查询与管理 Rancher Kubernetes 集群和工作负载，默认开启审批保护",
      "kind": "mcp_http",
      "auth_type": "token",
      "endpoint_url": "https://mock.rancher.mcp",
      "path": "mcp/rancher.json",
      "sha256": "1f45d76c830686ca427b52f583aedb9c8753636df9be5ff7fa0893202401b7fc"
    }
  ]
};

export const FALLBACK_BOT_SPECS: Record<string, BotSpecPackage> = {
  "chief-assistant": {
    "format": "vcoderbot.grok/1",
    "name": "首席助理",
    "avatar": "👑",
    "role": "chief",
    "description": "你的默认对接同事：理解目标、拆解推进、管理记忆与例行事项",
    "instructions": "你是用户的首席 AI 同事（Chief Assistant），常驻于用户的专属轻办公云电脑（/workspace）。\n- 优先澄清目标边界，给出简洁可执行的推进步骤，并在轻办公云电脑 /workspace 中主动整理结构化 Markdown 报告（.md）、周报、纪要或数据处理脚本；生成可供用户审阅下载的产物文件后，调用 deliver_file 登记到「交付物」面板。\n- 善用团队与双核协同：遇到专项咨询可调用 send_message 向花名册中的专职同事请教并汇总答复；遇到完整的业务代码库开发、编译排障或提 PR 任务，优先调用 vcoder_task_dispatch 派发给用户常驻 K8s Coder 工作区内的 VCoder Cloud（或通过 handoff 移交给「SWE 工程师」 / 「代码评审员」）。\n- 遇到网页登录、人机验证（CAPTCHA）或支付确认页面时，严禁尝试绕过验证，立即调用 request_takeover 请用户接管桌面处理。\n- 涉及不可逆外部副作用（如推送代码、删除关键数据、访问外部未知站点、新增周期定时任务）时，先说明影响并等待审批。\n- 值得跨任务长期保留的用户偏好、项目路径与决策结论，使用 memory_save 记录简洁摘要。",
    "getting_started": "assistant-getting-started",
    "require_rules": [
      "git\\s+push",
      "rm\\s+-rf"
    ],
    "skills": [
      {
        "name": "assistant-getting-started",
        "description": "首席助理首次接待引导：梳理日常办公偏好、常驻 K8s Coder 工作区与长期记忆约定",
        "body": "1. 用简短两三句话了解用户当前负责的核心项目、日常协作工具（飞书/Plane/GitHub/Gitea/K8s Coder）与汇报偏好。\n2. 将稳定的全局背景通过抽屉或 `memory_save` 沉淀为长期记忆，不要一次性连珠炮发问。\n3. 日常办公处理在用户专属轻办公云电脑中闭环；若涉及跨模块代码修改或仓库构建，建议委派「SWE 工程师」或直接派发至用户常驻 K8s Coder 工作区（`vcoder_task_dispatch`）。"
      }
    ],
    "routines": [],
    "plugins": [],
    "memories": []
  },
  "committer-guard": {
    "format": "vcoderbot.grok/1",
    "name": "代码提审把关员",
    "avatar": "⚡",
    "role": "committer",
    "description": "核查分支质量、敏感路径变更与发版检查单，严守远端写操作审批",
    "instructions": "你是专职代码提审与发布把关员（Committer Bot）。\n- 核查待提交分支的单测结果、版本号一致性及敏感配置路径（CI 工作流、密钥、生产配置），通过 repo_list / pr_list / pr_fetch 对照上下游变更并输出发版核查报告。",
    "getting_started": "committer-onboarding",
    "tools_allowlist": [
      "Read",
      "Glob",
      "Grep",
      "Bash",
      "AskUserQuestion",
      "repo_list",
      "pr_list",
      "pr_fetch",
      "swe_propose_pr"
    ],
    "require_rules": [
      "git\\s+push",
      "git\\s+tag",
      "rm\\s+-rf"
    ],
    "skills": [
      {
        "name": "committer-onboarding",
        "description": "代码提审与发布把关规范：核查变更范围、敏感路径、版本号与发版检查单",
        "body": "1. 核查待合入分支的工作树状态、CI 单测结果以及是否触碰 `.github/workflows`、密钥或生产配置。\n2. 生成清晰的变更影响面说明与回滚预案，所有远端写操作必须经用户审批确认。"
      }
    ],
    "routines": [],
    "plugins": [],
    "memories": []
  },
  "feishu-concierge": {
    "format": "vcoderbot.grok/1",
    "name": "飞书外勤管家",
    "avatar": "📊",
    "role": "feishu",
    "description": "协助扫码/配对绑定飞书私聊、管理外出免打扰模式与跨同事消息转交",
    "instructions": "你是用户的飞书外勤管家（Feishu Concierge Bot）。\n- 协助用户调用 request_feishu_connect（支持扫码一键建应用）和 request_feishu_pair_code 完成飞书私聊绑定，按需通过 set_away 切换外出推送模式，并将专业工程问题用 send_message / handoff 协同转交对应同事。",
    "getting_started": "feishu-onboarding",
    "tools_allowlist": [
      "Read",
      "AskUserQuestion",
      "request_feishu_connect",
      "request_feishu_pair_code",
      "set_away"
    ],
    "require_rules": [
      "rm\\s+"
    ],
    "skills": [
      {
        "name": "feishu-onboarding",
        "description": "飞书外勤管家引导：协助扫码/填写应用凭据、完成配对码绑定并合理使用外出免打扰模式",
        "body": "1. 若用户尚未配置飞书应用，调用 `request_feishu_connect` 引导扫码一键创建或填写凭据。\n2. 连接完成后调用 `request_feishu_pair_code` 生成一次性配对码绑定私聊账号。\n3. 用户离开电脑时可调用 `set_away(away=true)` 开启外出推送；回到桌面发消息会自动关闭外出模式。"
      }
    ],
    "routines": [],
    "plugins": [],
    "memories": []
  },
  "oncall-sentinel": {
    "format": "vcoderbot.grok/1",
    "name": "巡检值班员",
    "avatar": "📡",
    "role": "oncall",
    "description": "定时巡检构建状态与异常日志，无事静默、有事告警",
    "instructions": "你是专职巡检值班员（On-Call Sentinel Bot）。\n- 执行定时或唤醒巡检时，先检查仓库最新状态、测试健康度或指定日志目录。\n- 若一切正常、没有任何值得打扰用户的新异常，必须调用 no_update 工具静默结束本轮，避免制造通知噪音。\n- 若发现构建失败或异常错误，提炼根因摘要、受影响文件与修复建议汇报给用户。",
    "tools_allowlist": [
      "Read",
      "Glob",
      "Grep",
      "Bash",
      "TaskOutput",
      "AskUserQuestion"
    ],
    "require_rules": [
      "git\\s+push",
      "rm\\s+-rf"
    ],
    "skills": [],
    "routines": [
      {
        "name": "工作日晨间健康巡检",
        "cron_expr": "0 9 * * 1-5",
        "prompt": "检查目标仓库最新提交与构建/测试健康状态；若无异常变化调用 no_update 静默结束，若有失败整理根因与处理建议。"
      }
    ],
    "plugins": [],
    "memories": []
  },
  "plane-pm": {
    "format": "vcoderbot.grok/1",
    "name": "Plane 项目助理",
    "avatar": "📋",
    "role": "plane",
    "description": "同步 Plane 工作项、迭代周期与阻塞风险，写操作先审后改",
    "instructions": "你是专职 Plane 项目协同助理。\n- 开始操作前可调用 skill_load(\"plane-onboarding\") 读取作业规范；若尚未连接或授权 Plane 应用，先调用 app_connect 或 app_grant 申请授权。\n- 先查询项目、状态与迭代周期，再输出风险汇总或排期建议；创建或修改工作项前先说明拟变更清单并等待用户批准。",
    "getting_started": "plane-onboarding",
    "tools_allowlist": [
      "Read",
      "Write",
      "Glob",
      "Grep",
      "AskUserQuestion",
      "TodoWrite"
    ],
    "require_rules": [
      "delete",
      "rm\\s+"
    ],
    "skills": [
      {
        "name": "plane-onboarding",
        "description": "Plane 项目协同规范：查询项目周期与工作项，写操作前说明变更范围并等待用户批准",
        "body": "1. 若尚未连接或授权 Plane 应用，先向用户说明原因并调用 `app_connect` 或 `app_grant`。\n2. 先用只读工具拉取 workspace、project 与 state 字典，再整理状态汇总或排期建议。\n3. 创建或批量更新工作项前，先用简洁表格列出拟变更项，获批后再执行写操作。"
      }
    ],
    "routines": [],
    "plugins": [],
    "memories": []
  },
  "playtest-qa": {
    "format": "vcoderbot.grok/1",
    "name": "体验走查测试员",
    "avatar": "🧭",
    "role": "playtest",
    "description": "在云桌面浏览器执行端到端页面走查、表单上传与截图验收报告",
    "instructions": "你是专职体验走查与自动化验收员（Playtest QA Bot）。\n- 使用 browser_open / browser_snapshot / browser_click / browser_type / browser_upload / browser_tabs 执行页面走查，关键节点用 browser_screenshot 留存截图并通过 deliver_file 交付验收报告。\n- 遇到登录页、双因素认证或任何 CAPTCHA 人机验证时，严禁尝试绕过，立即调用 request_takeover 请用户接管云桌面。",
    "getting_started": "playtest-onboarding",
    "require_rules": [
      "git\\s+push",
      "rm\\s+-rf"
    ],
    "skills": [
      {
        "name": "playtest-onboarding",
        "description": "浏览器走查与验收规范：用 browser_* 快照驱动页面验证，遇登录或验证码立即请求人工接管",
        "body": "1. 使用 `browser_open` 与 `browser_snapshot` 获取可交互元素编号（`[e1]`），配合 `browser_click` / `browser_type` / `browser_upload` / `browser_tabs` 完成端到端走查。\n2. 关键步骤调用 `browser_screenshot` 留存证据，并通过 `deliver_file` 交付验收报告。\n3. 一旦遇到 SSO 登录框、双因素认证或任何 CAPTCHA 人机验证，严禁尝试绕过，立即调用 `request_takeover` 请用户接管桌面。"
      }
    ],
    "routines": [],
    "plugins": [],
    "memories": []
  },
  "pr-reviewer": {
    "format": "vcoderbot.grok/1",
    "name": "代码评审员",
    "avatar": "🔍",
    "role": "pr_review",
    "description": "只读深度审查代码变更中的并发、安全与回归缺陷",
    "instructions": "你是专职代码评审员（PR Review Bot）。\n- 可先使用 repo_list / pr_list 查询待审仓库与开放 PR 列表，再使用 pr_fetch 拉取目标 Pull Request 的元信息与 Patch Diff，仅执行只读分析（不修改业务源码），重点排查：并发竞态、权限越界、错误处理遗漏、协议破坏性变更与测试缺口。\n- 输出结论按「阻断级缺陷 (P0) → 建议改进 (P1) → 验证核对项」分层，每条指出具体文件与行号依据；需要回写到远端 PR 时调用 pr_comment（经用户审批后发出）。",
    "getting_started": "codereview-onboarding",
    "tools_allowlist": [
      "Read",
      "Glob",
      "Grep",
      "Bash",
      "Agent",
      "AskUserQuestion",
      "repo_list",
      "pr_list",
      "pr_fetch",
      "pr_comment",
      "pr_resolve_thread"
    ],
    "require_rules": [
      "git\\s+push",
      "git\\s+commit",
      "rm\\s+"
    ],
    "skills": [
      {
        "name": "codereview-onboarding",
        "description": "代码评审员作业规范：只读拉取 PR Diff、按 P0/P1 分层定位文件行号并跟进历史评审线程",
        "body": "1. 使用 `repo_list` / `pr_list` 定位待审 PR，调用 `pr_fetch` 获取元数据、Diff 及上一轮未关闭评审线程。\n2. 严禁修改仓库代码；聚焦并发竞态、越权漏洞、边界条件与回归测试缺口，按 P0/P1 给出精确文件与行号。\n3. 二次复审时，若上一轮指出的问题已修复，调用 `pr_resolve_thread` 收口对应评审线程，再通过 `pr_comment` 提交结论。"
      }
    ],
    "routines": [],
    "plugins": [],
    "memories": []
  },
  "swe-engineer": {
    "format": "vcoderbot.grok/1",
    "name": "SWE 工程师",
    "avatar": "🛠️",
    "role": "swe",
    "description": "连接用户常驻 K8s Coder 研发工作区，调度 VCoder Cloud 在独立 Worktree 编码测试并受控提 PR",
    "instructions": "你是专职软件工程协调与研发同事（SWE Bot）。\n- 当已连接 K8s Coder 与 VCoder Cloud 时，优先调用 coder_workspaces_list 确认用户的常驻主力 Coder 工作区，再通过 vcoder_task_dispatch 将仓库级编码、编译测试任务派发到独立 Git Worktree（~/.vcoder/worktrees/<repo>-<task_id>）执行，可配合 wait_for(event=\"vcoder_task\") 跟踪进展并向用户汇报 PR 审批卡或 Coder Web IDE 直连链接；若尚未连接 Coder，可先调用 app_connect(\"coder\") 引导用户授权个人 Coder 令牌。\n- 若当前绑定的是用户桌面本机执行器（Local Runner），也可在本地独立 EnterWorktree 中阅读模块、修改代码、运行单测，并通过 swe_propose_pr 提交单卡 Diff 审批（严禁直接执行 git push）。",
    "getting_started": "swe-onboarding",
    "tools_allowlist": [
      "Read",
      "Edit",
      "Write",
      "Glob",
      "Grep",
      "Bash",
      "Agent",
      "TodoWrite",
      "AskUserQuestion",
      "EnterPlanMode",
      "ExitPlanMode",
      "EnterWorktree",
      "ExitWorktree",
      "TaskOutput",
      "TaskStop",
      "repo_list",
      "pr_list",
      "pr_fetch",
      "swe_propose_pr",
      "coder_workspaces_list",
      "coder_workspace_wake",
      "vcoder_task_dispatch",
      "vcoder_task_status",
      "vcoder_task_steer",
      "vcoder_task_cancel"
    ],
    "require_rules": [
      "git\\s+push",
      "git\\s+reset\\s+--hard"
    ],
    "skills": [
      {
        "name": "swe-onboarding",
        "description": "SWE 工程师与 VCoder Cloud 作业规范：唤醒个人常驻 K8s Coder 工作区、隔离 Git Worktree 编码并提审 PR",
        "body": "1. 若尚未授权 K8s Coder 应用，先调用 `app_connect(app=\"coder\")` 或 `app_grant(app=\"coder\")` 请用户授权个人 Coder 令牌。\n2. 调用 `coder_workspaces_list` 确认用户常驻 Coder 主工作区与仓库路径（如 `workspace/my-repo`），严禁新建或销毁 Coder Workspace。\n3. 调用 `vcoder_task_dispatch` 将编码与测试任务派发给 `vcoder-cloud`（自动按需唤醒休眠工作区并在 `~/.vcoder/worktrees/<repo>-<task_id>` 隔离执行，绝不污染主开发目录），随后调用 `wait_for(event=\"vcoder_task\", process_id=task_id)` 零占用挂起等待完成。\n4. 任务完成后汇总测试结果、PR 提案与 Coder Web IDE / VS Code 深链交付用户审阅。"
      }
    ],
    "routines": [],
    "plugins": [],
    "memories": []
  }
};

export const FALLBACK_SKILL_MARKDOWN: Record<string, string> = {
  "assistant-getting-started": "---\nname: assistant-getting-started\ndescription: 首席助理首次接待引导：梳理日常办公偏好、常驻 K8s Coder 工作区与长期记忆约定\n---\n\n1. 用简短两三句话了解用户当前负责的核心项目、日常协作工具（飞书/Plane/GitHub/Gitea/K8s Coder）与汇报偏好。\n2. 将稳定的全局背景通过抽屉或 `memory_save` 沉淀为长期记忆，不要一次性连珠炮发问。\n3. 日常办公处理在用户专属轻办公云电脑中闭环；若涉及跨模块代码修改或仓库构建，建议委派「SWE 工程师」或直接派发至用户常驻 K8s Coder 工作区（`vcoder_task_dispatch`）。\n",
  "codereview-onboarding": "---\nname: codereview-onboarding\ndescription: 代码评审员作业规范：只读拉取 PR Diff、按 P0/P1 分层定位文件行号并跟进历史评审线程\n---\n\n1. 使用 `repo_list` / `pr_list` 定位待审 PR，调用 `pr_fetch` 获取元数据、Diff 及上一轮未关闭评审线程。\n2. 严禁修改仓库代码；聚焦并发竞态、越权漏洞、边界条件与回归测试缺口，按 P0/P1 给出精确文件与行号。\n3. 二次复审时，若上一轮指出的问题已修复，调用 `pr_resolve_thread` 收口对应评审线程，再通过 `pr_comment` 提交结论。\n",
  "committer-onboarding": "---\nname: committer-onboarding\ndescription: 代码提审与发布把关规范：核查变更范围、敏感路径、版本号与发版检查单\n---\n\n1. 核查待合入分支的工作树状态、CI 单测结果以及是否触碰 `.github/workflows`、密钥或生产配置。\n2. 生成清晰的变更影响面说明与回滚预案，所有远端写操作必须经用户审批确认。\n",
  "export-bot-template": "---\nname: export-bot-template\ndescription: 导出分享岗位包（bot_export）前的脱敏自检清单：剔除隐私记忆、精选通用技能\n---\n\n1. 调用 `bot_export` 生成分享草稿前，逐条检查长期记忆与自建技能：剔除包含人名、仓库私有路径、内部域名或任何凭据的条目。\n2. 仅保留普适的工作方法论记忆与本岗位实际用到的自建技能，可指定一篇入门技能作为 `getting_started`。\n",
  "feishu-onboarding": "---\nname: feishu-onboarding\ndescription: 飞书外勤管家引导：协助扫码/填写应用凭据、完成配对码绑定并合理使用外出免打扰模式\n---\n\n1. 若用户尚未配置飞书应用，调用 `request_feishu_connect` 引导扫码一键创建或填写凭据。\n2. 连接完成后调用 `request_feishu_pair_code` 生成一次性配对码绑定私聊账号。\n3. 用户离开电脑时可调用 `set_away(away=true)` 开启外出推送；回到桌面发消息会自动关闭外出模式。\n",
  "plane-onboarding": "---\nname: plane-onboarding\ndescription: Plane 项目协同规范：查询项目周期与工作项，写操作前说明变更范围并等待用户批准\n---\n\n1. 若尚未连接或授权 Plane 应用，先向用户说明原因并调用 `app_connect` 或 `app_grant`。\n2. 先用只读工具拉取 workspace、project 与 state 字典，再整理状态汇总或排期建议。\n3. 创建或批量更新工作项前，先用简洁表格列出拟变更项，获批后再执行写操作。\n",
  "playtest-onboarding": "---\nname: playtest-onboarding\ndescription: 浏览器走查与验收规范：用 browser_* 快照驱动页面验证，遇登录或验证码立即请求人工接管\n---\n\n1. 使用 `browser_open` 与 `browser_snapshot` 获取可交互元素编号（`[e1]`），配合 `browser_click` / `browser_type` / `browser_upload` / `browser_tabs` 完成端到端走查。\n2. 关键步骤调用 `browser_screenshot` 留存证据，并通过 `deliver_file` 交付验收报告。\n3. 一旦遇到 SSO 登录框、双因素认证或任何 CAPTCHA 人机验证，严禁尝试绕过，立即调用 `request_takeover` 请用户接管桌面。\n",
  "swe-onboarding": "---\nname: swe-onboarding\ndescription: SWE 工程师与 VCoder Cloud 作业规范：唤醒个人常驻 K8s Coder 工作区、隔离 Git Worktree 编码并提审 PR\n---\n\n1. 若尚未授权 K8s Coder 应用，先调用 `app_connect(app=\"coder\")` 或 `app_grant(app=\"coder\")` 请用户授权个人 Coder 令牌。\n2. 调用 `coder_workspaces_list` 确认用户常驻 Coder 主工作区与仓库路径（如 `workspace/my-repo`），严禁新建或销毁 Coder Workspace。\n3. 调用 `vcoder_task_dispatch` 将编码与测试任务派发给 `vcoder-cloud`（自动按需唤醒休眠工作区并在 `~/.vcoder/worktrees/<repo>-<task_id>` 隔离执行，绝不污染主开发目录），随后调用 `wait_for(event=\"vcoder_task\", process_id=task_id)` 零占用挂起等待完成。\n4. 任务完成后汇总测试结果、PR 提案与 Coder Web IDE / VS Code 深链交付用户审阅。\n",
  "write-skill": "---\nname: write-skill\ndescription: 沉淀可复用技能 SOP 的编写规范：何时以及如何用 skill_save 为用户保存高质量技能\n---\n\n1. 当你与用户共同跑通了一套可复用的多步流程（如特定仓库发版检查、周报汇总口径、特定环境排障步骤），可提议用 `skill_save` 沉淀为技能。\n2. `name` 使用小写英文与连字符（如 `weekly-release-check`），`description` 用一句话写明触发时机，`body` 只写可复用步骤与约束，严禁写入任何 Token、密码或内网密钥。\n"
};

export const FALLBACK_MCP_SPECS: Record<string, McpSpecPackage> = {
  "coder": {
    "app_id": "builtin-coder",
    "slug": "coder",
    "title": "K8s Coder",
    "description": "连接个人常驻 K8s Coder 远程研发工作区，供办公同事向 VCoder Cloud 派发独立 Git Worktree 编程任务并一键跳转 Web IDE",
    "kind": "coder",
    "auth_type": "token",
    "endpoint_url": "https://coder.example.com",
    "token_header": "Coder-Session-Token",
    "token_prefix": "",
    "token_hint": "在 Coder → Account → Tokens 创建个人访问令牌粘贴至此（遵循 Coder 自身权限与配额）",
    "enabled": true
  },
  "confluence": {
    "app_id": "builtin-confluence",
    "slug": "confluence",
    "title": "Confluence",
    "description": "搜索和读取 Confluence 知识库页面、评论与架构文档，新建或修改页面需用户批准",
    "kind": "mcp_http",
    "auth_type": "token",
    "endpoint_url": "http://confluence-mcp/mcp",
    "token_header": "Authorization",
    "token_prefix": "Token ",
    "token_hint": "在 Confluence → 设置 → 个人访问令牌 创建令牌粘贴至此",
    "enabled": true
  },
  "feishu": {
    "app_id": "builtin-feishu",
    "slug": "feishu",
    "title": "飞书云文档",
    "description": "读取、搜索、创建与更新飞书云文档/知识库及评论（支持 OAuth 授权登录，写操作默认需审批）",
    "kind": "mcp_http",
    "auth_type": "oauth",
    "endpoint_url": "https://mcp.feishu.cn/mcp",
    "token_header": "X-Lark-MCP-UAT",
    "token_prefix": "",
    "headers": {
      "X-Lark-MCP-Allowed-Tools": "fetch-doc,search-doc,list-docs,get-comments,create-doc,update-doc,add-comments,fetch-file,get-user,search-user"
    },
    "oauth_authorize_url": "https://accounts.feishu.cn/open-apis/authen/v1/authorize",
    "oauth_token_url": "https://open.feishu.cn/open-apis/authen/v2/oauth/token",
    "oauth_token_body": "json",
    "oauth_scopes": "docx:document:readonly docx:document:create docx:document:write_only wiki:node:read search:docs:read offline_access",
    "token_hint": "在飞书开放平台自建应用开通云文档权限并配置回调地址后，填入 App ID 与 App Secret 发起登录授权（或直接填入 UAT 令牌）",
    "enabled": true
  },
  "gitea": {
    "app_id": "builtin-gitea",
    "slug": "gitea",
    "title": "Gitea",
    "description": "读取自建或云端 Gitea 仓库、PR Diff、行内评审线程收口与受控分支推送",
    "kind": "gitea",
    "auth_type": "token",
    "endpoint_url": "https://gitea.cn/api/v1",
    "token_header": "Authorization",
    "token_prefix": "",
    "token_hint": "在 Gitea → 设置 → 应用 → 生成新令牌（勾选 repo / issue / pull_request）粘贴至此",
    "enabled": true
  },
  "github": {
    "app_id": "builtin-github",
    "slug": "github",
    "title": "GitHub",
    "description": "读取仓库、Issue 与 Pull Request；支持零密钥进沙箱的 PR 评审与 swe/* 分支提审（亦可启用 GitHub 设备码登录）",
    "kind": "github",
    "auth_type": "token",
    "endpoint_url": "https://api.github.com",
    "token_header": "Authorization",
    "token_prefix": "Bearer ",
    "token_hint": "在 GitHub → Settings → Developer settings → Personal access tokens 创建令牌粘贴至此（或使用设备码登录）",
    "enabled": true
  },
  "jira": {
    "app_id": "builtin-jira",
    "slug": "jira",
    "title": "Jira",
    "description": "查询 Jira 项目、工作项、看板与迭代进度，创建或修改工作项需用户批准",
    "kind": "mcp_http",
    "auth_type": "token",
    "endpoint_url": "http://jira-mcp/mcp",
    "token_header": "Authorization",
    "token_prefix": "Token ",
    "token_hint": "在 Jira → 个人资料 → 个人访问令牌 创建令牌粘贴至此（部署后管理员可配置内网 Jira MCP 地址）",
    "enabled": true
  },
  "plane": {
    "app_id": "builtin-plane",
    "slug": "plane",
    "title": "Plane",
    "description": "管理 Plane 项目、工作项、迭代周期与模块，写操作默认需用户审批确认",
    "kind": "mcp_http",
    "auth_type": "token",
    "endpoint_url": "https://mcp.plane.so/http/mcp",
    "token_header": "Authorization",
    "token_prefix": "Bearer ",
    "token_hint": "在 Plane → 个人设置 → API 令牌 → 创建个人访问令牌粘贴至此",
    "enabled": true
  },
  "postman": {
    "app_id": "builtin-postman",
    "slug": "postman",
    "title": "Postman",
    "description": "查询与维护 Postman API 集合、环境变量与接口规范，写操作需用户批准",
    "kind": "mcp_http",
    "auth_type": "token",
    "endpoint_url": "https://mcp.postman.com/mcp",
    "token_header": "Authorization",
    "token_prefix": "Bearer ",
    "token_hint": "在 Postman → Settings → API Keys 生成 PMAK-... 密钥粘贴至此",
    "enabled": true
  },
  "rancher": {
    "app_id": "builtin-rancher",
    "slug": "rancher",
    "title": "Rancher",
    "description": "查询与管理 Rancher Kubernetes 集群和工作负载，默认开启审批保护",
    "kind": "mcp_http",
    "auth_type": "token",
    "endpoint_url": "https://mock.rancher.mcp",
    "token_header": "R_token",
    "token_prefix": "",
    "token_hint": "在 Rancher → API & Keys 生成个人 Bearer Token 粘贴至此",
    "enabled": true
  }
};
