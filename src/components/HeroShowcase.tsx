import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Command,
  GitBranch,
  GitPullRequest,
  Play,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";

type StageMode = "vbot" | "vcoder" | "video";

export function HeroShowcase() {
  const [mode, setMode] = useState<StageMode>("vbot");
  const [playingDemo, setPlayingDemo] = useState(false);

  return (
    <section className="relative overflow-hidden border-b border-[var(--border-hairline)]">
      {/* Ambient architectural grid + radial champagne & silver spotlight */}
      <div className="pointer-events-none absolute inset-0 hero-atmosphere opacity-90" />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[980px] -translate-x-1/2 opacity-80"
        style={{
          background:
            "radial-gradient(ellipse 58% 50% at 50% 0%, rgba(230, 198, 135, 0.16) 0%, rgba(255, 255, 255, 0.04) 45%, transparent 78%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl border-x border-[var(--border-hairline)] px-5 pt-20 pb-20 md:pt-28 md:pb-28">
        {/* Centered Monumental Editorial Hero */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 px-3.5 py-1.5 text-xs text-[var(--text-secondary)] backdrop-blur-md shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-champagne)]" />
            <span className="font-mono tracking-tight text-[11px] uppercase text-[var(--accent-champagne)]">
              Curu Labs
            </span>
            <span className="text-[var(--border-strong)]">|</span>
            <span>源于心智与意志的工程技艺</span>
          </div>

          <p className="mt-7 font-serif-editorial italic text-2xl sm:text-3xl text-[var(--accent-champagne)] tracking-normal">
            “Craft born of mind and will, shaping reality.”
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.035em] sm:text-6xl sm:leading-[1.08] text-display-gradient">
            面向真实软件工程的
            <br />
            自主智能体产品矩阵
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            从终端与 IDE 内的实时自主编程副驾 <strong className="font-medium text-[var(--text-primary)]">VCoder</strong>
            ，到 7×24 常驻值守的 AI 同事工作台 <strong className="font-medium text-[var(--text-primary)]">VBot</strong>
            ——人在回路、零明文密钥入沙箱、全链路可审计。
          </p>

          {/* High-contrast Linear/Cursor-style CTAs */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-6 py-2.5 text-sm font-medium text-[var(--bg-canvas)] transition hover:opacity-90"
            >
              探索产品矩阵
            </a>
            <button
              type="button"
              onClick={() => {
                setMode("video");
                setPlayingDemo(false);
              }}
              className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/80 px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] backdrop-blur-md transition hover:border-[var(--accent-champagne)]"
            >
              <Play className="h-3.5 w-3.5 fill-current text-[var(--accent-champagne)]" />
              观看实机演示
            </button>
            <a
              href="#hub"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
            >
              岗位与技能集市
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Stage Mode Segmented Switcher */}
        <div className="mt-14 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 p-1 backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setMode("vbot")}
              className={`cursor-pointer inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition ${
                mode === "vbot"
                  ? "bg-[var(--text-primary)] text-[var(--bg-canvas)] shadow-xs"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Workflow className="h-3.5 w-3.5" />
              VBot · 常驻同事工作台
            </button>
            <button
              type="button"
              onClick={() => setMode("vcoder")}
              className={`cursor-pointer inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition ${
                mode === "vcoder"
                  ? "bg-[var(--text-primary)] text-[var(--bg-canvas)] shadow-xs"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Terminal className="h-3.5 w-3.5" />
              VCoder · CLI & IDE 编程副驾
            </button>
            <button
              type="button"
              onClick={() => setMode("video")}
              className={`cursor-pointer inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition ${
                mode === "video"
                  ? "bg-[var(--text-primary)] text-[var(--bg-canvas)] shadow-xs"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Play className="h-3 w-3" />
              全景演示视频 (占位)
            </button>
          </div>
        </div>

        {/* Cinematic Window Frame */}
        <div
          className="mt-6 rounded-2xl bg-[#0b0b0f] text-zinc-100 overflow-hidden transition-all"
          style={{ boxShadow: "var(--stage-shadow)" }}
        >
          {/* Window Chrome */}
          <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="ml-3 font-mono text-[11px] text-zinc-500">
                {mode === "vbot"
                  ? "VBot Desktop Workbench — Tauri 2 · Connected to Cloud Control Plane"
                  : mode === "vcoder"
                    ? "VCoder v0.6 — Autonomous CLI & VSCode In-Loop Agent"
                    : "Curu Labs Product Keynote — 1920×1080 Demo Reel Placeholder"}
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-zinc-500">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Zero-Secret Sandbox
              </span>
            </div>
          </div>

          {/* Stage Body 1: VBot 3-Pane Workbench */}
          {mode === "vbot" && (
            <div className="grid min-h-[430px] lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.06]">
              {/* Left Sidebar: Teammate Roster */}
              <div className="lg:col-span-3 bg-white/[0.01] p-4 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 px-2">
                    AI Teammates Roster
                  </div>
                  <div className="mt-3 space-y-1.5">
                    {[
                      { name: "首席助理", role: "chief", state: "在线待命", active: false },
                      { name: "SWE 工程师", role: "swe", state: "等待 Diff 审批", active: true },
                      { name: "代码评审员", role: "pr_review", state: "已完成 #42 复审", active: false },
                      { name: "巡检值班员", role: "oncall", state: "09:00 静默巡检正常", active: false },
                    ].map((b) => (
                      <div
                        key={b.role}
                        className={`rounded-xl px-3 py-2.5 transition ${
                          b.active
                            ? "border border-[#e6c687]/35 bg-[#e6c687]/[0.08]"
                            : "border border-transparent hover:bg-white/[0.03]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-zinc-100">{b.name}</span>
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              b.active ? "bg-amber-400" : "bg-emerald-400/70"
                            }`}
                          />
                        </div>
                        <div className="mt-1 text-[11px] text-zinc-500">{b.state}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-[11px] text-zinc-400">
                  <div className="flex items-center justify-between text-zinc-300 font-medium">
                    <span>持久云工作区</span>
                    <span className="font-mono text-[10px] text-emerald-400">RUNNING</span>
                  </div>
                  <div className="mt-1 font-mono text-[10px] text-zinc-500">
                    /workspace · 空闲 30m 自动休眠保盘
                  </div>
                </div>
              </div>

              {/* Center: Live Agent Loop Trace */}
              <div className="lg:col-span-5 p-5 space-y-4">
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                  <div className="flex items-center justify-between text-[11px] text-zinc-500">
                    <span className="font-mono">USER → swe-engineer</span>
                    <span>独立工作树执行</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-200">
                    排查断线重连后事件流序号重复投递的边界问题，补齐竞态单测并发起 PR。
                  </p>
                </div>

                <div className="space-y-2 font-mono text-xs">
                  <div className="flex items-center gap-2.5 rounded-lg border border-white/[0.05] bg-white/[0.015] px-3 py-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    <span className="text-[#e6c687]">EnterWorktree</span>
                    <span className="truncate text-zinc-400">.vcoder/worktrees/swe-94c1</span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-lg border border-white/[0.05] bg-white/[0.015] px-3 py-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    <span className="text-[#e6c687]">Edit</span>
                    <span className="truncate text-zinc-400">cloud/internal/session/stream.go</span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-lg border border-white/[0.05] bg-white/[0.015] px-3 py-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    <span className="text-[#e6c687]">Bash</span>
                    <span className="truncate text-zinc-400">go test -race ./internal/session (PASS)</span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-lg border border-amber-400/25 bg-amber-400/[0.06] px-3 py-2">
                    <Clock className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                    <span className="text-amber-300">swe_propose_pr</span>
                    <span className="truncate text-zinc-300">已挂起审批 · 释放控制面协程</span>
                  </div>
                </div>
              </div>

              {/* Right: Pending Approval Diff Card */}
              <div className="lg:col-span-4 bg-white/[0.015] p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300">
                      <GitPullRequest className="h-3.5 w-3.5" />
                      Pending Approval · 单卡提审
                    </span>
                    <span className="rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                      飞书已同步
                    </span>
                  </div>

                  <div className="mt-3 rounded-xl border border-white/[0.08] bg-[#060608] p-3.5 font-mono text-[11px] leading-relaxed">
                    <div className="text-zinc-500">branch: swe/fix-stream-cursor</div>
                    <div className="mt-2 text-zinc-400">@@ -84,7 +84,7 @@ SubscribeAfter</div>
                    <div className="text-rose-400/90">- cursor := snapshotSeq</div>
                    <div className="text-emerald-400">+ cursor := snapshotSeq + 1</div>
                    <div className="mt-1 text-emerald-400">+ // 严格从快照下一序号无缝续接</div>
                  </div>

                  <p className="mt-3 text-[11px] leading-relaxed text-zinc-400">
                    沙箱内不持有 Git 凭据；批准后由控制面 Vault 盲注 Token 原子推送分支并创建 PR。
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2 pt-3 border-t border-white/[0.06]">
                  <span className="flex-1 text-center rounded-lg bg-zinc-100 py-1.5 text-xs font-medium text-zinc-950">
                    批准并创建 PR
                  </span>
                  <span className="rounded-lg border border-white/[0.1] px-3 py-1.5 text-xs text-zinc-300">
                    微调分支名
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Stage Body 2: VCoder CLI & IDE Split View */}
          {mode === "vcoder" && (
            <div className="grid min-h-[430px] lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.06]">
              {/* Left: VCoder CLI Terminal */}
              <div className="lg:col-span-6 p-5 font-mono text-xs flex flex-col justify-between bg-[#08080b]">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-zinc-500">
                    <span>zsh — vcoder (CLI v0.6.8)</span>
                    <span className="rounded border border-white/10 px-2 py-0.5 text-[10px] text-[#e6c687]">
                      PLAN MODE
                    </span>
                  </div>
                  <div className="text-zinc-300">
                    <span className="text-emerald-400">➜</span>{" "}
                    <span className="text-zinc-100">vcoder</span>
                  </div>
                  <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 text-zinc-300 leading-relaxed">
                    <span className="text-[#e6c687]">/plan</span> 分析{" "}
                    <span className="rounded bg-white/10 px-1.5 py-0.5 text-zinc-100">
                      @src/auth/jwt.ts
                    </span>{" "}
                    鉴权链路，补充 Refresh Token 轮换机制并修复过期边界单测。
                  </div>
                  <div className="space-y-1.5 text-[11px] text-zinc-400 pl-1">
                    <div>● Subagent [Explore] 已检索 14 个关联引用文件 (380ms)</div>
                    <div>● Subagent [Plan] 已生成 3 步重构方案并通过架构约束校验 (VCODER.md)</div>
                    <div className="text-emerald-400">
                      ✓ 方案已确认，正在流式生成行级补丁...
                      <span className="ml-1 inline-block h-3.5 w-1.5 bg-[#e6c687] align-middle animate-cursor" />
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-3 text-[11px] text-zinc-500">
                  <span className="rounded border border-white/10 px-1.5 py-0.5">/plan</span>
                  <span className="rounded border border-white/10 px-1.5 py-0.5">/rewind 回退检查点</span>
                  <span className="rounded border border-white/10 px-1.5 py-0.5">/compact</span>
                  <span className="ml-auto text-zinc-400">CLI 与 VSCode 共享同一运行时</span>
                </div>
              </div>

              {/* Right: VSCode Inline Diff Review */}
              <div className="lg:col-span-6 p-5 bg-white/[0.015] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-2 font-mono text-zinc-300">
                      <GitBranch className="h-3.5 w-3.5 text-[#e6c687]" />
                      src/auth/jwt.ts · 待审变更池 (2 Hunks)
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">VSCode Extension</span>
                  </div>

                  <div className="mt-3.5 rounded-xl border border-white/[0.08] bg-[#060608] p-4 font-mono text-[11px] leading-relaxed space-y-1">
                    <div className="text-zinc-500">42 │ export async function rotateRefreshToken(token: string) &#123;</div>
                    <div className="bg-rose-500/10 text-rose-300 px-2 py-0.5 rounded">
                      - 43 │   return signToken(decode(token).sub);
                    </div>
                    <div className="bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded">
                      + 43 │   const claims = await verifyRefreshClaims(token);
                    </div>
                    <div className="bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded">
                      + 44 │   await revokeTokenFamilyIfReused(claims.jti);
                    </div>
                    <div className="bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded">
                      + 45 │   return issueTokenPair(claims.sub, claims.familyId);
                    </div>
                    <div className="text-zinc-500">46 │ &#125;</div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-zinc-400">
                    <ShieldCheck className="h-4 w-4 text-emerald-400" />
                    支持逐行接受、拒绝或历史分支一键回滚
                  </span>
                  <div className="flex items-center gap-1.5 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-1 text-zinc-200">
                      <Command className="h-3 w-3" />Y 接受
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Stage Body 3: Cinematic Video Reel Placeholder */}
          {mode === "video" && (
            <div className="relative min-h-[430px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#0d0d12] to-[#07070a]">
              <div
                className="pointer-events-none absolute inset-0 opacity-45"
                style={{
                  background:
                    "radial-gradient(circle at 50% 45%, rgba(230, 198, 135, 0.16), transparent 62%)",
                }}
              />
              <button
                type="button"
                onClick={() => setPlayingDemo((p) => !p)}
                className="cursor-pointer group relative flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] backdrop-blur-md transition hover:scale-105 hover:border-[#e6c687]"
              >
                <Play className="h-7 w-7 translate-x-0.5 fill-[#e6c687] text-[#e6c687]" />
              </button>

              <div className="relative mt-5 max-w-md">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-0.5 font-mono text-[11px] text-[#e6c687]">
                  <Sparkles className="h-3 w-3" />
                  DEMO VIDEO PLACEHOLDER · 16:9 (1920×1080)
                </div>
                <h3 className="mt-3 text-lg font-medium text-zinc-100">
                  {playingDemo
                    ? "演示视频槽位已预留 — 放入实机录屏 MP4 或嵌入地址即可直接播放"
                    : "Curu Labs 全流程实机演示（02:30 预留画幅）"}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  涵盖 VCoder 终端/IDE 实时重构、VBot 跨岗位异步委派、云桌面人机验证接管与单卡 PR 发布。
                </p>
              </div>

              {/* Chapter Timeline Placeholder */}
              <div className="relative mt-8 grid w-full max-w-3xl gap-2.5 sm:grid-cols-3 text-left font-mono text-[11px]">
                {[
                  { time: "00:00", title: "VCoder Plan-First 结对重构" },
                  { time: "00:54", title: "VBot 独立工作树与 PR 评审" },
                  { time: "01:48", title: "飞书审批同步与云桌面接管" },
                ].map((ch) => (
                  <div
                    key={ch.time}
                    className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5"
                  >
                    <div className="text-[#e6c687]">{ch.time}</div>
                    <div className="mt-0.5 font-sans text-xs text-zinc-300">{ch.title}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
