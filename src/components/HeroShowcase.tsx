import { useState } from "react";
import { ArrowRight, CheckCircle2, GitPullRequest, ShieldAlert, Sparkles, Terminal, Clock } from "lucide-react";

interface Scenario {
  id: string;
  tabLabel: string;
  botName: string;
  botAvatar: string;
  roleBadge: string;
  taskPrompt: string;
  steps: { tool: string; summary: string; status: "done" | "pending" }[];
  approvalTitle: string;
  approvalDetail: string;
  diffPreview: string[];
}

const SCENARIOS: Scenario[] = [
  {
    id: "swe",
    tabLabel: "代码开发 · Worktree 隔离",
    botName: "SWE 工程师",
    botAvatar: "🛠️",
    roleBadge: "swe-engineer",
    taskPrompt: "排查 cloud/internal/session 中断线重连后 seq 重复推送的问题，补齐竞态单测并提交 PR 审批。",
    steps: [
      { tool: "EnterWorktree", summary: "创建独立隔离工作树 .vcoder/worktrees/swe-8f2a", status: "done" },
      { tool: "Edit · Write", summary: "修正 snapshot_seq + 1 游标边界并新增重连去重单测", status: "done" },
      { tool: "Bash", summary: "go test -count=1 -race ./internal/session (PASS · 1.42s)", status: "done" },
      { tool: "swe_propose_pr", summary: "挂起单卡 Diff 审批（沙箱内零 Git 凭据）", status: "pending" },
    ],
    approvalTitle: "待你审批 · 创建分支 swe/fix-reconnect-seq 并发起 PR",
    approvalDetail: "控制面已校验敏感路径未变更，批准后由 Vault 盲注凭据推送至远端仓库。",
    diffPreview: [
      "--- a/cloud/internal/session/stream.go",
      "+++ b/cloud/internal/session/stream.go",
      "@@ -84,7 +84,7 @@ func (s *Stream) SubscribeAfter(snapshotSeq int64) {",
      "-    cursor := snapshotSeq",
      "+    cursor := snapshotSeq + 1 // 严格从快照下一序号续接",
    ],
  },
  {
    id: "review",
    tabLabel: "PR 评审 · 行级定位",
    botName: "代码评审员",
    botAvatar: "🔍",
    roleBadge: "pr-reviewer",
    taskPrompt: "只读审查 PR #42，重点检查多实例并发锁与上一轮未关闭的评审意见是否已修复。",
    steps: [
      { tool: "pr_fetch", summary: "拉取 PR #42 Patch Diff 与 2 条历史未解决行内评审线程", status: "done" },
      { tool: "Grep · Read", summary: "交叉核查 store.go 事务隔离与锁释放分支", status: "done" },
      { tool: "pr_resolve_thread", summary: "确认上一轮空指针问题已修复，标记线程可关闭", status: "done" },
      { tool: "pr_comment", summary: "生成结构化 P0/P1 评审报告，等待批准回写 GitHub", status: "pending" },
    ],
    approvalTitle: "待你审批 · 回写 1 条 P1 评审建议并关闭已修复线程",
    approvalDetail: "仅执行只读代码分析，远端评论回写支持在线微调措辞后放行。",
    diffPreview: [
      "[P1 · 并发安全] cloud/internal/delegate/store.go:118",
      "  跨 Pod 委派环检测查询需在同一事务快照内读取边集，",
      "  建议在 BeginTx 后执行传递闭包检查以避免并发竞态漏判。",
    ],
  },
  {
    id: "oncall",
    tabLabel: "例行巡检 · 无事静默",
    botName: "巡检值班员",
    botAvatar: "📡",
    roleBadge: "oncall-sentinel",
    taskPrompt: "[Cron 0 9 * * 1-5] 检查主干夜间 CI 状态与错误日志；无异常变化时静默结束，不打扰用户。",
    steps: [
      { tool: "pr_list · Bash", summary: "核查最近 24h 主干流水线与容器健康指标", status: "done" },
      { tool: "Grep", summary: "扫描错误日志增量：发现 provisionerd CPU 配额换算溢出告警", status: "done" },
      { tool: "deliver_file", summary: "生成《晨间巡检异常摘要与修复建议.md》登记至交付物面板", status: "done" },
      { tool: "notify_feishu", summary: "外出模式下向绑定飞书私聊推送根因卡片", status: "pending" },
    ],
    approvalTitle: "巡检策略 · 有异常推送根因摘要，无变化自动调用 no_update 静默结束",
    approvalDetail: "支持在工作台抽屉一键「立即试跑 (Dry Run)」，单日 Token 预算超限自动熔断。",
    diffPreview: [
      "● 09:00 定时唤醒 (EnsureUserMachine → 1.1s 恢复 /workspace)",
      "● 检出异常: CPU limit '2000m' 解析需按毫核换算 NanoCPUs",
      "● 产物已归档: /workspace/reports/oncall-2026-12-07.md",
    ],
  },
];

export function HeroShowcase() {
  const [activeId, setActiveId] = useState<string>("swe");
  const current = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0];

  return (
    <section className="relative overflow-hidden border-b border-[var(--border-subtle)] curu-grid-bg">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-80 opacity-60 dark:opacity-90"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% -10%, rgba(224, 174, 92, 0.18), transparent 75%)",
        }}
      />

      <div className="mx-auto max-w-6xl px-5 pt-14 pb-16 md:pt-20 md:pb-24 relative">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1 text-xs font-medium text-[var(--text-secondary)] shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
            <span>Curu（库如）· 源于心智与意志、足以影响现实世界的工程技艺</span>
          </div>

          <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.15]">
            可自行部署的{" "}
            <span className="text-[var(--accent-gold)]">AI 同事工作台</span>
            <br className="hidden sm:inline" />
            与可控工程基础设施
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            为 AI 配置岗位职责、双层记忆、工具白名单与定时任务。在 Tauri 桌面或 Web 工作台中交办代码开发、PR
            评审与例行巡检——任务可直连本机目录，也可交给 7×24 持久云工作区执行。
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#hub"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-gold)] px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110"
            >
              浏览岗位与技能集市
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#quickstart"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
            >
              <Terminal className="h-4 w-4 text-[var(--accent-gold)]" />
              3 分钟本地启动
            </a>
            <a
              href="https://github.com/curu-labs/vbot"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
            >
              查看 curu-labs/vbot 源码 →
            </a>
          </div>
        </div>

        {/* Interactive Workbench Live Preview */}
        <div className="mt-12 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xl overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/75" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/75" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/75" />
              <span className="ml-2 text-xs font-mono text-[var(--text-muted)]">
                VBot Workbench · 真实协作链路预览
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SCENARIOS.map((sc) => {
                const active = sc.id === current.id;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setActiveId(sc.id)}
                    className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? "bg-[var(--accent-gold)] text-slate-950 shadow-xs"
                        : "text-[var(--text-secondary)] hover:bg-black/5 dark:hover:bg-white/5"
                    }`}
                  >
                    {sc.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 p-5 lg:grid-cols-12 lg:p-6">
            {/* Left column: Prompt & Execution trace */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xl">
                  {current.botAvatar}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-sm">{current.botName}</span>
                    <span className="rounded bg-[var(--accent-gold-soft)] px-2 py-0.5 font-mono text-[11px] text-[var(--accent-gold)]">
                      {current.roleBadge}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                    “{current.taskPrompt}”
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                {current.steps.map((st, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 rounded-lg border border-[var(--border-subtle)] px-3.5 py-2.5 text-xs sm:text-sm"
                  >
                    {st.status === "done" ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                    ) : (
                      <Clock className="h-4 w-4 shrink-0 text-amber-500" />
                    )}
                    <code className="shrink-0 rounded bg-[var(--bg-elevated)] px-2 py-0.5 text-xs font-medium text-[var(--accent-gold)]">
                      {st.tool}
                    </code>
                    <span className="truncate text-[var(--text-secondary)]">{st.summary}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column: Human-in-the-loop Approval & Diff Card */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-amber-500/30 bg-amber-500/[0.04] p-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400">
                  <ShieldAlert className="h-4 w-4 shrink-0" />
                  <span>人在回路守卫 (Pending Hub)</span>
                </div>
                <h3 className="mt-2 text-sm font-semibold leading-snug">{current.approvalTitle}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {current.approvalDetail}
                </p>

                <pre className="mt-3.5 overflow-x-auto rounded-lg border border-[var(--border-subtle)] bg-[#0b0f17] p-3 text-[11px] leading-relaxed text-slate-300">
                  {current.diffPreview.map((line, i) => (
                    <div
                      key={i}
                      className={
                        line.startsWith("+") && !line.startsWith("+++")
                          ? "text-emerald-400"
                          : line.startsWith("-") && !line.startsWith("---")
                            ? "text-rose-400"
                            : "text-slate-300"
                      }
                    >
                      {line}
                    </div>
                  ))}
                </pre>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs">
                <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                  <GitPullRequest className="h-3.5 w-3.5" />
                  桌面端与飞书卡片双向幂等同步
                </span>
                <span className="rounded-md bg-emerald-500/15 px-2.5 py-1 font-medium text-emerald-600 dark:text-emerald-400">
                  支持微调参数放行
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
