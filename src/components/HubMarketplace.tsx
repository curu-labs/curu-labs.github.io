import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  Check,
  Code2,
  Compass,
  Copy,
  Crown,
  Download,
  FileCode2,
  GitPullRequest,
  Kanban,
  MessageSquareShare,
  Radar,
  Search,
  Shield,
  ShieldCheck,
  Wrench,
  X,
} from "lucide-react";
import {
  type BotSpecPackage,
  type CatalogBotEntry,
  type CatalogSkillEntry,
  FALLBACK_BOT_SPECS,
  FALLBACK_CATALOG,
  FALLBACK_SKILL_MARKDOWN,
  type HubCatalog,
} from "../data/hubSnapshot";

const RAW_HUB_BASE = "https://raw.githubusercontent.com/curu-labs/vbot-hub/main";
const GITHUB_HUB_BLOB = "https://github.com/curu-labs/vbot-hub/blob/main";

type RoleGroup = "all" | "eng" | "ops" | "collab";

const ROLE_GROUPS: { id: RoleGroup; label: string; roles: string[] }[] = [
  { id: "all", label: "全部", roles: [] },
  { id: "eng", label: "研发与评审", roles: ["swe", "pr_review", "committer"] },
  { id: "ops", label: "巡检与测试", roles: ["oncall", "playtest"] },
  { id: "collab", label: "助理与协同", roles: ["chief", "plane", "feishu"] },
];

function getRoleIcon(role: string) {
  switch (role) {
    case "chief":
      return Crown;
    case "swe":
      return Code2;
    case "pr_review":
      return GitPullRequest;
    case "oncall":
      return Radar;
    case "plane":
      return Kanban;
    case "playtest":
      return Compass;
    case "committer":
      return ShieldCheck;
    case "feishu":
      return MessageSquareShare;
    default:
      return Bot;
  }
}

function triggerDownload(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function HubMarketplace() {
  const [catalog, setCatalog] = useState<HubCatalog>(FALLBACK_CATALOG);
  const [liveSynced, setLiveSynced] = useState(false);
  const [activeTab, setActiveTab] = useState<"bots" | "skills">("bots");
  const [roleGroup, setRoleGroup] = useState<RoleGroup>("all");
  const [query, setQuery] = useState("");

  const [selectedBot, setSelectedBot] = useState<CatalogBotEntry | null>(null);
  const [botDetail, setBotDetail] = useState<BotSpecPackage | null>(null);
  const [showRawJson, setShowRawJson] = useState(false);

  const [selectedSkill, setSelectedSkill] = useState<CatalogSkillEntry | null>(null);
  const [skillContent, setSkillContent] = useState<string>("");

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    let canceled = false;
    fetch(`${RAW_HUB_BASE}/catalog.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("fetch failed"))))
      .then((data: HubCatalog) => {
        if (!canceled && Array.isArray(data?.bots) && Array.isArray(data?.skills)) {
          setCatalog(data);
          setLiveSynced(true);
        }
      })
      .catch(() => {
        // Fallback snapshot remains active
      });
    return () => {
      canceled = true;
    };
  }, []);

  const openBotModal = async (entry: CatalogBotEntry) => {
    setSelectedBot(entry);
    setShowRawJson(false);
    const local = FALLBACK_BOT_SPECS[entry.id];
    setBotDetail(local ?? null);
    try {
      const res = await fetch(`${RAW_HUB_BASE}/${entry.path}`);
      if (res.ok) {
        setBotDetail((await res.json()) as BotSpecPackage);
      }
    } catch {
      // Keep fallback
    }
  };

  const openSkillModal = async (entry: CatalogSkillEntry) => {
    setSelectedSkill(entry);
    setSkillContent(FALLBACK_SKILL_MARKDOWN[entry.name] ?? "");
    try {
      const res = await fetch(`${RAW_HUB_BASE}/${entry.path}`);
      if (res.ok) {
        setSkillContent(await res.text());
      }
    } catch {
      // Keep fallback
    }
  };

  const copyText = async (key: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
  };

  const filteredBots = useMemo(() => {
    const q = query.trim().toLowerCase();
    const group = ROLE_GROUPS.find((g) => g.id === roleGroup);
    return catalog.bots.filter((b) => {
      if (group && group.roles.length > 0 && !group.roles.includes(b.role)) {
        return false;
      }
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        b.role.toLowerCase().includes(q)
      );
    });
  }, [catalog.bots, query, roleGroup]);

  const filteredSkills = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.skills.filter((s) => {
      if (!q) return true;
      return s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q);
    });
  }, [catalog.skills, query]);

  return (
    <section id="hub" className="border-b border-[var(--border-hairline)]">
      <div className="mx-auto max-w-6xl border-x border-[var(--border-hairline)] px-5 py-20 md:py-28">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 font-mono text-xs">
              <span className="text-[var(--accent-champagne)]">03</span>
              <span className="text-[var(--text-muted)]">/</span>
              <span className="uppercase tracking-wider text-[var(--accent-champagne)]">
                Teammate & Skill Hub
              </span>
              <span className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[10px] text-[var(--text-muted)]">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    liveSynced ? "bg-emerald-500" : "bg-[var(--accent-champagne)]"
                  }`}
                />
                {liveSynced ? "LIVE · vbot-hub" : "SNAPSHOT READY"}
              </span>
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              声明式岗位包与技能集市
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              开箱即用的专职 AI 同事模板与标准化技能 SOP。点击审阅指令与权限边界，一键下载即可导入工作台。
            </p>
          </div>

          <a
            href="https://github.com/curu-labs/vbot-hub"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
          >
            在 GitHub 提交新岗位包
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
          </a>
        </div>

        {/* Filter Toolbar */}
        <div className="mt-9 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1">
            <button
              type="button"
              onClick={() => setActiveTab("bots")}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition ${
                activeTab === "bots"
                  ? "bg-[var(--text-primary)] text-[var(--bg-canvas)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              AI 同事岗位包 ({catalog.bots.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("skills")}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition ${
                activeTab === "skills"
                  ? "bg-[var(--text-primary)] text-[var(--bg-canvas)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              可复用技能 SOP ({catalog.skills.length})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 flex-1 sm:justify-end">
            {activeTab === "bots" && (
              <div className="flex flex-wrap gap-1">
                {ROLE_GROUPS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setRoleGroup(g.id)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-xs transition ${
                      roleGroup === g.id
                        ? "border-[var(--accent-champagne)]/50 bg-[var(--accent-champagne-soft)] font-medium text-[var(--accent-champagne)]"
                        : "border-[var(--border-hairline)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            )}

            <div className="relative min-w-[210px] flex-1 sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={activeTab === "bots" ? "搜索岗位或职责..." : "搜索技能名称..."}
                className="w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-1.5 pr-4 pl-9 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        {activeTab === "bots" ? (
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredBots.map((bot) => {
              const RoleIcon = getRoleIcon(bot.role);
              return (
                <div
                  key={bot.id}
                  onClick={() => openBotModal(bot)}
                  className="bento-card group cursor-pointer rounded-2xl p-5 flex flex-col justify-between hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--accent-champagne)] transition group-hover:border-[var(--accent-champagne)]/40">
                        <RoleIcon className="h-4 w-4" />
                      </div>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {bot.id}
                      </span>
                    </div>
                    <h3 className="mt-4 font-semibold text-base tracking-tight group-hover:text-[var(--accent-champagne)] transition">
                      {bot.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-3">
                      {bot.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-[11px] text-[var(--text-muted)]">
                    <span className="font-mono">
                      {bot.skill_count > 0 ? `${bot.skill_count} skill` : "core"}
                      {bot.routine_count > 0 ? ` · ${bot.routine_count} cron` : ""}
                    </span>
                    <span className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-champagne)] transition">
                      详情与下载 →
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSkills.map((sk) => (
              <div
                key={sk.name}
                onClick={() => openSkillModal(sk)}
                className="bento-card group cursor-pointer rounded-2xl p-5 flex flex-col justify-between hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--accent-champagne)]">
                      <BookOpen className="h-3.5 w-3.5" />
                    </div>
                    <code className="text-xs font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-champagne)] transition truncate">
                      {sk.name}
                    </code>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {sk.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-[11px] text-[var(--text-muted)]">
                  <span className="font-mono">sha256:{sk.sha256.slice(0, 7)}</span>
                  <span className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-champagne)] transition">
                    审阅 SOP →
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* BotSpec Inspector Modal */}
      {selectedBot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedBot(null)}
        >
          <div
            className="bento-card max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-semibold tracking-tight">{selectedBot.name}</h3>
                  <code className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[11px] text-[var(--accent-champagne)]">
                    {selectedBot.id}.json
                  </code>
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {selectedBot.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBot(null)}
                className="cursor-pointer rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {botDetail ? (
              <div className="mt-5 space-y-5">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    System Instructions
                  </div>
                  <pre className="mt-2 whitespace-pre-wrap rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 text-xs leading-relaxed text-[var(--text-primary)]">
                    {botDetail.instructions}
                  </pre>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[var(--border-hairline)] p-4">
                    <div className="flex items-center gap-1.5 text-xs font-medium">
                      <Wrench className="h-3.5 w-3.5 text-[var(--accent-champagne)]" />
                      <span>工具白名单</span>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {botDetail.tools_allowlist && botDetail.tools_allowlist.length > 0 ? (
                        botDetail.tools_allowlist.map((t) => (
                          <code
                            key={t}
                            className="rounded border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                          >
                            {t}
                          </code>
                        ))
                      ) : (
                        <span className="text-xs text-[var(--text-secondary)]">
                          全量标准工具集（受审批正则约束）
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[var(--border-hairline)] p-4">
                    <div className="flex items-center gap-1.5 text-xs font-medium">
                      <Shield className="h-3.5 w-3.5 text-amber-500" />
                      <span>强制挂起审批规则</span>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {(botDetail.require_rules ?? []).map((r) => (
                        <code
                          key={r}
                          className="rounded border border-amber-500/25 bg-amber-500/10 px-2 py-0.5 text-[11px] text-amber-600 dark:text-amber-400"
                        >
                          /{r}/
                        </code>
                      ))}
                    </div>
                  </div>
                </div>

                {showRawJson && (
                  <pre className="max-h-60 overflow-auto rounded-xl border border-[var(--border-hairline)] bg-[#08080b] p-4 text-[11px] text-zinc-300">
                    {JSON.stringify(botDetail, null, 2)}
                  </pre>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowRawJson((v) => !v)}
                      className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <FileCode2 className="h-3.5 w-3.5" />
                      {showRawJson ? "隐藏 JSON" : "查看原始 JSON"}
                    </button>
                    <a
                      href={`${GITHUB_HUB_BLOB}/${selectedBot.path}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2 py-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    >
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        copyText(`bot-${selectedBot.id}`, JSON.stringify(botDetail, null, 2) + "\n")
                      }
                      className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-1.5 text-xs font-medium transition hover:border-[var(--border-strong)]"
                    >
                      {copiedKey === `bot-${selectedBot.id}` ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          已复制
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          复制 JSON
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        triggerDownload(
                          `${selectedBot.id}.json`,
                          JSON.stringify(botDetail, null, 2) + "\n",
                          "application/json",
                        )
                      }
                      className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 py-1.5 text-xs font-medium text-[var(--bg-canvas)] transition hover:opacity-90"
                    >
                      <Download className="h-3.5 w-3.5" />
                      下载岗位包 (.json)
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-10 text-center text-xs text-[var(--text-muted)]">正在加载...</div>
            )}
          </div>
        </div>
      )}

      {/* Skill Modal */}
      {selectedSkill && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedSkill(null)}
        >
          <div
            className="bento-card max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
              <div>
                <code className="text-base font-semibold text-[var(--accent-champagne)]">
                  {selectedSkill.name}.md
                </code>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {selectedSkill.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="cursor-pointer rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 text-xs leading-relaxed text-[var(--text-primary)]">
              {skillContent}
            </pre>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-4">
              <a
                href={`${GITHUB_HUB_BLOB}/${selectedSkill.path}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                在 GitHub 查看源文件
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => copyText(`skill-${selectedSkill.name}`, skillContent)}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-1.5 text-xs font-medium transition hover:border-[var(--border-strong)]"
                >
                  {copiedKey === `skill-${selectedSkill.name}` ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      已复制
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      复制 Markdown
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    triggerDownload(`${selectedSkill.name}.md`, skillContent, "text/markdown")
                  }
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 py-1.5 text-xs font-medium text-[var(--bg-canvas)] transition hover:opacity-90"
                >
                  <Download className="h-3.5 w-3.5" />
                  下载 (.md)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
