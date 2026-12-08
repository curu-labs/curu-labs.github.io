import type {
  BotSpecPackage,
  CatalogBotEntry,
  CatalogMcpEntry,
  CatalogSkillEntry,
  HubCatalog,
  McpSpecPackage,
} from "./hubSnapshot";

export const RAW_HUB_BASE = "https://raw.githubusercontent.com/curu-labs/vbot-hub/main";
export const HUB_BLOB_BASE = "https://github.com/curu-labs/vbot-hub/blob/main";

export type { BotSpecPackage, CatalogBotEntry, CatalogMcpEntry, CatalogSkillEntry, HubCatalog, McpSpecPackage };

/** Shorter skill descriptions for the list; the full text stays in the snapshot and the hub. */
export const SKILL_SHORT: Record<string, string> = {
  "assistant-getting-started": "首席助理首次接待引导：梳理常用仓库、通知偏好与长期记忆约定",
  "codereview-onboarding": "只读拉取 PR Diff，按 P0/P1 分层定位文件行号并跟进历史评审线程",
  "committer-onboarding": "核查变更范围、敏感路径、版本号与发版检查单",
  "export-bot-template": "导出分享岗位包前的脱敏自检：剔除隐私记忆，精选通用技能",
  "feishu-onboarding": "扫码或填写应用凭据、配对码绑定，合理使用外出免打扰",
  "plane-onboarding": "查询项目周期与工作项，写操作前说明变更范围并等待批准",
  "playtest-onboarding": "用浏览器快照驱动页面验证，遇登录或验证码立即请求人工接管",
  "swe-onboarding": "独立 Worktree 隔离改动，跑通验证后发单卡审批",
  "write-skill": "何时以及如何把跑通的多步流程沉淀为可复用技能",
};

/** The rules each colleague is judged by in the "who stops" demo: taken verbatim from its BotSpec. */
export interface BotRules {
  id: string;
  name: string;
  requireRules: string[];
  tools: string[] | null;
}

export type Verdict =
  | { kind: "hold"; rule: string }
  | { kind: "run" }
  | { kind: "deny" };

export function judge(bot: BotRules, command: string): Verdict {
  if (bot.tools && !bot.tools.includes("Bash")) return { kind: "deny" };
  const rule = bot.requireRules.find((r) => {
    try {
      return new RegExp(r).test(command);
    } catch {
      return false;
    }
  });
  return rule ? { kind: "hold", rule } : { kind: "run" };
}

export function botSummary(entry: CatalogBotEntry, spec: BotSpecPackage | undefined): string {
  const routine = spec?.routines?.find((r) => r.cron_expr === "0 9 * * 1-5");
  if (routine) return "工作日 09:00 巡检";
  if (spec?.require_rules?.length) return `${spec.require_rules.length} 条审批规则`;
  return `${entry.skill_count} 项技能`;
}

export function downloadText(filename: string, content: string, mime: string) {
  const url = URL.createObjectURL(new Blob([content], { type: mime }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
