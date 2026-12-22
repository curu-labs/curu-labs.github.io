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

export function botSummary(entry: CatalogBotEntry, spec: BotSpecPackage | undefined, en = false): string {
  const routine = spec?.routines?.find((r) => r.cron_expr === "0 9 * * 1-5");
  if (routine) return en ? "Weekdays at 09:00" : "工作日 09:00 巡检";
  const rules = spec?.require_rules?.length;
  if (rules) return en ? `${rules} approval ${rules === 1 ? "rule" : "rules"}` : `${rules} 条审批规则`;
  return en ? `${entry.skill_count} ${entry.skill_count === 1 ? "skill" : "skills"}` : `${entry.skill_count} 项技能`;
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
