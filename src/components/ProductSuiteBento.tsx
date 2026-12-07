import {
  ArrowUpRight,
  Blocks,
  Bot,
  Clock,
  CloudCog,
  Image as ImageIcon,
  Layers,
  TerminalSquare,
} from "lucide-react";

export function ProductSuiteBento() {
  return (
    <section id="products" className="border-b border-[var(--border-hairline)]">
      <div className="mx-auto max-w-6xl border-x border-[var(--border-hairline)] px-5 py-20 md:py-28">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-champagne)]">
              <span>01</span>
              <span className="text-[var(--text-muted)]">/</span>
              <span className="uppercase tracking-wider">Product Suite</span>
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              双核驱动的工程智能体矩阵
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            实时编码在手边，重复值守交后台。已开源仓库可直接访问，筹备迁入仓库已预留标准门户占位。
          </p>
        </div>

        {/* Top Row: Two Flagship Products (VBot + VCoder) */}
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* Flagship 1: VBot (Live) */}
          <div className="bento-card lg:col-span-6 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
                    <Bot className="h-4 w-4 text-[var(--accent-champagne)]" />
                  </div>
                  <span className="font-semibold text-lg tracking-tight">VBot</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  MIT 已开源 · curu-labs/vbot
                </span>
              </div>

              <h3 className="mt-5 text-xl font-semibold tracking-tight">
                7×24 常驻 AI 同事工作台
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                结合 Tauri 2 桌面工作台、无状态 Go 控制面与端云同构 Rust 执行引擎。为每位 AI
                同事配置专属角色、长期记忆、审批护栏与周期巡检，在本地项目或云端持久工作区闭环交付。
              </p>

              {/* Visual Screenshot / Media Slot Placeholder */}
              <div className="mt-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/70 p-4">
                <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <ImageIcon className="h-3.5 w-3.5 text-[var(--accent-champagne)]" />
                    产品实机界面槽位 · 1440×900
                  </span>
                  <span>Workbench + Pending Inbox</span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {[
                    { label: "代码开发", sub: "Worktree 隔离提 PR" },
                    { label: "PR 评审", sub: "P0/P1 行号定位复查" },
                    { label: "定时巡检", sub: "无异常静默结束" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5"
                    >
                      <div className="text-xs font-medium">{item.label}</div>
                      <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">{item.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4 text-xs">
              <span className="font-mono text-[var(--text-muted)]">Rust · Go · React · Tauri 2</span>
              <a
                href="https://github.com/curu-labs/vbot"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] hover:text-[var(--accent-champagne)] transition"
              >
                访问仓库
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Flagship 2: VCoder (Placeholder — Not yet migrated) */}
          <div className="bento-card lg:col-span-6 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
                    <TerminalSquare className="h-4 w-4 text-[var(--accent-champagne)]" />
                  </div>
                  <span className="font-semibold text-lg tracking-tight">VCoder</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                  <Clock className="h-3 w-3 text-[var(--accent-champagne)]" />
                  即将迁入 · curu-labs/vcoder (占位)
                </span>
              </div>

              <h3 className="mt-5 text-xl font-semibold tracking-tight">
                终端 CLI 与 IDE 全自主编程副驾
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                专为开发者打造的进程内实时工程 Agent，提供原生编译终端 CLI 与 VSCode
                沉浸式扩展。具备全库检索、Explore/Plan 子智能体并行规划、行级 Diff 审查与会话检查点一键回退。
              </p>

              {/* Visual Screenshot / Media Slot Placeholder */}
              <div className="mt-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/70 p-4">
                <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <ImageIcon className="h-3.5 w-3.5 text-[var(--accent-champagne)]" />
                    双端实机界面槽位 · 1440×900
                  </span>
                  <span>CLI + VSCode Extension</span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {[
                    { label: "Plan-First", sub: "先审阅方案再动工" },
                    { label: "行级 Diff 池", sub: "逐块接受或内联微调" },
                    { label: "安全 /rewind", sub: "历史分支无损回退" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5"
                    >
                      <div className="text-xs font-medium">{item.label}</div>
                      <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">{item.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4 text-xs">
              <span className="font-mono text-[var(--text-muted)]">TypeScript · Native CLI · VSCode · MCP</span>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                仓库与发行源迁移筹备中
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Row: 3 Ecosystem & Infrastructure Bento Cards */}
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {/* Ecosystem 1: VBot Hub (Live) */}
          <div className="bento-card rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
                  <Layers className="h-4 w-4 text-[var(--accent-champagne)]" />
                </div>
                <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                  ● 已上线
                </span>
              </div>
              <h3 className="mt-4 text-base font-semibold">VBot Hub · 岗位与技能集市</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                兼容 <code className="font-mono">vcoderbot.grok/1</code> 的声明式 AI 同事角色包与标准化 Markdown
                技能库，内置脱敏与防密钥泄漏 CI 守卫。
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3.5 text-xs">
              <a
                href="#hub"
                className="font-medium text-[var(--accent-champagne)] hover:underline"
              >
                页内在线预览 ↓
              </a>
              <a
                href="https://github.com/curu-labs/vbot-hub"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                vbot-hub
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Ecosystem 2: VBot Deploy (Live) */}
          <div className="bento-card rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
                  <CloudCog className="h-4 w-4 text-[var(--accent-champagne)]" />
                </div>
                <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                  ● 已上线
                </span>
              </div>
              <h3 className="mt-4 text-base font-semibold">VBot Deploy · 云沙盒与编排</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                每用户持久云工作区镜像（Runner + CDP 浏览器 + Xvnc 远程桌面）、Docker Compose 单机自托管与
                Kubernetes 网络隔离策略。
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3.5 text-xs">
              <a
                href="#quickstart"
                className="font-medium text-[var(--accent-champagne)] hover:underline"
              >
                查看部署命令 ↓
              </a>
              <a
                href="https://github.com/curu-labs/vbot-deploy"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                vbot-deploy
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Ecosystem 3: Plugins, Releases & Obsidian IDE (Placeholders) */}
          <div className="bento-card rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
                  <Blocks className="h-4 w-4 text-[var(--accent-champagne)]" />
                </div>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  ◌ 规划占位
                </span>
              </div>
              <h3 className="mt-4 text-base font-semibold">Plugins · Obsidian · Releases</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                官方扩展插件集、Obsidian 沉浸式知识库编程宿主插件，以及全平台签名二进制统一分发源。
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-[var(--border-hairline)] pt-3.5 font-mono text-[10px] text-[var(--text-muted)]">
              <span className="rounded border border-[var(--border-hairline)] px-2 py-0.5">
                vcoder-plugins (占位)
              </span>
              <span className="rounded border border-[var(--border-hairline)] px-2 py-0.5">
                obsidian-vcoder (占位)
              </span>
              <span className="rounded border border-[var(--border-hairline)] px-2 py-0.5">
                releases (占位)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
