import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  Search,
  Shield,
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
  { id: "all", label: "全部角色", roles: [] },
  { id: "eng", label: "研发与评审", roles: ["swe", "pr_review", "committer"] },
  { id: "ops", label: "巡检与测试", roles: ["oncall", "playtest"] },
  { id: "collab", label: "助理与外勤", roles: ["chief", "plane", "feishu"] },
];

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

  // Live refresh from curu-labs/vbot-hub so community PR merges appear automatically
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
        // Offline or blocked: bundled snapshot stays active seamlessly
      });
    return () => {
      canceled = true;
    };
  }, []);

  const openBotModal = async (entry: CatalogBotEntry) => {
    setSelectedBot(entry);
    setShowRawJson(false);
    const local = FALLBACK_BOT_SPECS[entry.id];
    if (local) {
      setBotDetail(local);
    } else {
      setBotDetail(null);
    }
    try {
      const res = await fetch(`${RAW_HUB_BASE}/${entry.path}`);
      if (res.ok) {
        const remote = (await res.json()) as BotSpecPackage;
        setBotDetail(remote);
      }
    } catch {
      // Keep fallback snapshot
    }
  };

  const openSkillModal = async (entry: CatalogSkillEntry) => {
    setSelectedSkill(entry);
    const local = FALLBACK_SKILL_MARKDOWN[entry.name] ?? "";
    setSkillContent(local);
    try {
      const res = await fetch(`${RAW_HUB_BASE}/${entry.path}`);
      if (res.ok) {
        setSkillContent(await res.text());
      }
    } catch {
      // Keep fallback snapshot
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
    <section id="hub" className="border-b border-[var(--border-subtle)] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--accent-gold)]">
                VBot Hub Catalog
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] text-[var(--text-muted)]">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    liveSynced ? "bg-emerald-500" : "bg-[var(--accent-gold)]"
                  }`}
                />
                {liveSynced ? "已实时同步 curu-labs/vbot-hub" : "内置快照就绪"}
              </span>
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              岗位模板与可复用技能集市
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              点击任意卡片审阅系统指令、工具白名单与审批规则，一键下载兼容{" "}
              <code className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 text-xs">
                vcoderbot.grok/1
              </code>{" "}
              的岗位包并在 VBot 工作台直接导入。
            </p>
          </div>

          <a
            href="https://github.com/curu-labs/vbot-hub"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
          >
            通过 PR 贡献新岗位 / 技能
            <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" />
          </a>
        </div>

        {/* Controls Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
            <button
              type="button"
              onClick={() => setActiveTab("bots")}
              className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                activeTab === "bots"
                  ? "bg-[var(--accent-gold)] text-slate-950"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              AI 同事岗位包 ({catalog.bots.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("skills")}
              className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                activeTab === "skills"
                  ? "bg-[var(--accent-gold)] text-slate-950"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              通用技能 SOP ({catalog.skills.length})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 flex-1 sm:justify-end">
            {activeTab === "bots" && (
              <div className="flex flex-wrap gap-1">
                {ROLE_GROUPS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setRoleGroup(g.id)}
                    className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs transition ${
                      roleGroup === g.id
                        ? "border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] font-medium text-[var(--accent-gold)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            )}

            <div className="relative min-w-[210px] flex-1 sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={activeTab === "bots" ? "搜索岗位名称、ID 或职责..." : "搜索技能名称或用途..."}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-1.5 pr-3 pl-8 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Bots Grid */}
        {activeTab === "bots" ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredBots.map((bot) => (
              <div
                key={bot.id}
                onClick={() => openBotModal(bot)}
                className="group cursor-pointer rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex flex-col justify-between transition hover:-translate-y-0.5 hover:border-[var(--accent-gold)] hover:shadow-lg"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-2xl">
                      {bot.avatar || "🤖"}
                    </div>
                    <span className="rounded bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                      {bot.id}
                    </span>
                  </div>
                  <h3 className="mt-3.5 font-semibold text-base group-hover:text-[var(--accent-gold)] transition">
                    {bot.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-3">
                    {bot.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-[11px] text-[var(--text-muted)]">
                  <span>
                    {bot.skill_count > 0 ? `${bot.skill_count} 篇技能` : "通用工具"}
                    {bot.routine_count > 0 ? ` · ${bot.routine_count} 项巡检` : ""}
                  </span>
                  <span className="font-medium text-[var(--accent-gold)]">审阅与下载 →</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Skills Grid */
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSkills.map((sk) => (
              <div
                key={sk.name}
                onClick={() => openSkillModal(sk)}
                className="group cursor-pointer rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex flex-col justify-between transition hover:-translate-y-0.5 hover:border-[var(--accent-gold)] hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-[var(--accent-gold)] shrink-0" />
                    <code className="text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition">
                      {sk.name}
                    </code>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {sk.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-[11px] text-[var(--text-muted)]">
                  <span className="font-mono">SHA: {sk.sha256.slice(0, 8)}</span>
                  <span className="font-medium text-[var(--accent-gold)]">查看 SOP →</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* BotSpec Inspector Modal */}
      {selectedBot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={() => setSelectedBot(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-2xl">
                  {selectedBot.avatar || "🤖"}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold">{selectedBot.name}</h3>
                    <code className="rounded bg-[var(--accent-gold-soft)] px-2 py-0.5 text-xs text-[var(--accent-gold)]">
                      {selectedBot.id}.json
                    </code>
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {selectedBot.description}
                  </p>
                </div>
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
                  <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    岗位系统指令 (Instructions)
                  </div>
                  <pre className="mt-2 whitespace-pre-wrap rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 text-xs leading-relaxed text-[var(--text-primary)]">
                    {botDetail.instructions}
                  </pre>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[var(--border-subtle)] p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold">
                      <Wrench className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                      <span>工具权限范围</span>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {botDetail.tools_allowlist && botDetail.tools_allowlist.length > 0 ? (
                        botDetail.tools_allowlist.map((t) => (
                          <code
                            key={t}
                            className="rounded bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                          >
                            {t}
                          </code>
                        ))
                      ) : (
                        <span className="text-xs text-[var(--text-secondary)]">
                          全量标准工具集（受下方必审规则约束）
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[var(--border-subtle)] p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold">
                      <Shield className="h-3.5 w-3.5 text-amber-500" />
                      <span>强制挂起审批正则 (require_rules)</span>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {(botDetail.require_rules ?? []).map((r) => (
                        <code
                          key={r}
                          className="rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[11px] text-amber-600 dark:text-amber-400"
                        >
                          /{r}/
                        </code>
                      ))}
                    </div>
                  </div>
                </div>

                {showRawJson && (
                  <pre className="max-h-60 overflow-auto rounded-xl border border-[var(--border-subtle)] bg-[#0b0f17] p-3.5 text-[11px] text-slate-300">
                    {JSON.stringify(botDetail, null, 2)}
                  </pre>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowRawJson((v) => !v)}
                      className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <FileCode2 className="h-3.5 w-3.5" />
                      {showRawJson ? "隐藏原始 JSON" : "查看 BotSpec JSON"}
                    </button>
                    <a
                      href={`${GITHUB_HUB_BLOB}/${selectedBot.path}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    >
                      GitHub 源文件
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        copyText(`bot-${selectedBot.id}`, JSON.stringify(botDetail, null, 2) + "\n")
                      }
                      className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium transition hover:border-[var(--accent-gold)]"
                    >
                      {copiedKey === `bot-${selectedBot.id}` ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          已复制 JSON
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
                      className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-gold)] px-4 py-2 text-xs font-semibold text-slate-950 transition hover:brightness-110"
                    >
                      <Download className="h-3.5 w-3.5" />
                      下载岗位包 (.json)
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-10 text-center text-xs text-[var(--text-muted)]">正在加载岗位详情...</div>
            )}
          </div>
        </div>
      )}

      {/* Skill Markdown Inspector Modal */}
      {selectedSkill && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={() => setSelectedSkill(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <code className="text-base font-semibold text-[var(--accent-gold)]">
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

            <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 text-xs leading-relaxed text-[var(--text-primary)]">
              {skillContent}
            </pre>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
              <a
                href={`${GITHUB_HUB_BLOB}/${selectedSkill.path}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                在 GitHub 查看此技能
                <ExternalLink className="h-3 w-3" />
              </a>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => copyText(`skill-${selectedSkill.name}`, skillContent)}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium transition hover:border-[var(--accent-gold)]"
                >
                  {copiedKey === `skill-${selectedSkill.name}` ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      已复制 Markdown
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
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-gold)] px-4 py-2 text-xs font-semibold text-slate-950 transition hover:brightness-110"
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
