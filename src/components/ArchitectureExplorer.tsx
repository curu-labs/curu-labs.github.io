import { useState } from "react";
import { Cpu, Laptop, Lock, Server, ShieldAlert } from "lucide-react";

interface ArchLayer {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  tech: string;
  icon: typeof Laptop;
  points: string[];
  guardrail: string;
}

const LAYERS: ArchLayer[] = [
  {
    id: "clients",
    index: "L1",
    title: "双形态交互入口与共享设计底座",
    subtitle: "VCoder (CLI / VSCode) · VBot (Tauri 2 桌面 / Web / 飞书)",
    tech: "TypeScript · React 19 · Tauri 2",
    icon: Laptop,
    points: [
      "共享同一套对话消息流、行级 Diff 审阅器与工具状态卡片设计底座，保持跨端一致的工程手感",
      "VCoder 专注本地进程内低延迟结对编码；VBot 聚焦多岗位花名册管理、Pending 收件箱与长期值守",
      "前端输入框内置 sk- / ghp_ / JWT 敏感凭据粘贴防呆拦截，引导进入加密凭据金库",
    ],
    guardrail: "桌面端连接凭据以 0600 权限隔离存储，跨宿主协议变更受黄金测试样本（golden_vectors）门禁保护。",
  },
  {
    id: "control",
    index: "L2",
    title: "无状态控制面与可恢复检查点引擎",
    subtitle: "bot-controld · 会话编排、双层记忆与凭据金库",
    tech: "Go · PostgreSQL / SQLite · Redis Streams",
    icon: Server,
    points: [
      "TurnCheckpoint 挂起即释放协程：等待人工审批、跨同事委派或云桌面接管时零 Goroutine 驻留阻塞",
      "双层记忆体系：用户维护的全局项目事实（user_facts）+ 同事自主沉淀的岗位经验（bot_memories）",
      "单调递增 seq 事件流配合 snapshot_seq + 1 游标续接，断线重连零丢包、零重复渲染",
    ],
    guardrail: "AES-256-GCM 凭据金库集中托管模型密钥与第三方 OAuth/PAT，所有外部请求强制通过 DNS 重绑定 SSRF 校验。",
  },
  {
    id: "runner",
    index: "L3",
    title: "端云同构执行引擎与持久云工作区",
    subtitle: "vcoder-runner · 本地项目目录与云端沙盒同一套语义",
    tech: "Rust Cargo Workspace · Outbound WSS",
    icon: Cpu,
    points: [
      "每次工具执行均绑定幂等键（idempotency_key），网络抖动重连对账绝不重复触发写文件或命令副作用",
      "内置 Read-Before-Edit 外部修改冲突拦截、多 Hunk LCS Diff、持久有状态 PTY 与按轮次原子回退",
      "云工作区空闲自动休眠并完整保留 /workspace 磁盘卷，任务或消息到达时按需秒级唤醒",
    ],
    guardrail: "执行器仅发起出站 WSS 连接（沙箱零入站端口暴露），沙箱环境与终端内严禁注入任何明文密钥。",
  },
  {
    id: "governance",
    index: "L4",
    title: "污点追踪与人在回路治理护栏",
    subtitle: "Taint Tracking · Worktree 隔离 · 预算熔断",
    tech: "Policy Engine · Git Worktree · NetworkPolicy",
    icon: ShieldAlert,
    points: [
      "一旦轮次引入不可信外部输入（如 WebSearch），自动标记污点态（tainted），后续外部或写操作强制升级人工确认",
      "仓库级编码在独立 Git Worktree 中隔离执行，Runner 硬拦截直接 git push，统一走单卡 Diff 审批发布",
      "按日统计每位 AI 同事输入/输出 Token 与轮次账单，支持配置单日预算上限自动熔断防失控",
    ],
    guardrail: "云桌面浏览器遇到登录框、双因素认证或 CAPTCHA 人机验证时严禁绕过，立即挂起请求用户远程接管。",
  },
];

export function ArchitectureExplorer() {
  const [selected, setSelected] = useState<string>("control");
  const active = LAYERS.find((l) => l.id === selected) ?? LAYERS[1];

  return (
    <section id="architecture" className="border-b border-[var(--border-hairline)]">
      <div className="mx-auto max-w-6xl border-x border-[var(--border-hairline)] px-5 py-20 md:py-28">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-champagne)]">
              <span>02</span>
              <span className="text-[var(--text-muted)]">/</span>
              <span className="uppercase tracking-wider">Architecture & Determinism</span>
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              为确定性与可审计性而设计的四层架构
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            拒绝不受控的“黑盒自治”。每一层都围绕权限隔离、幂等恢复与人工终审构建明确边界。
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Left Selector Stack */}
          <div className="lg:col-span-5 space-y-2.5">
            {LAYERS.map((layer) => {
              const Icon = layer.icon;
              const isSelected = layer.id === active.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelected(layer.id)}
                  className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? "border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-sm"
                      : "border-[var(--border-hairline)] bg-transparent hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                        isSelected
                          ? "border-[var(--accent-champagne)]/40 bg-[var(--accent-champagne-soft)] text-[var(--accent-champagne)]"
                          : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-sm text-[var(--text-primary)] truncate">
                          {layer.title}
                        </span>
                        <span className="font-mono text-[11px] text-[var(--text-muted)]">
                          {layer.index}
                        </span>
                      </div>
                      <div className="truncate text-xs text-[var(--text-muted)] mt-0.5">
                        {layer.subtitle}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Inspector Card */}
          <div className="bento-card lg:col-span-7 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-5">
                <div>
                  <div className="font-mono text-xs text-[var(--accent-champagne)]">
                    LAYER {active.index}
                  </div>
                  <h3 className="mt-1 text-xl font-semibold tracking-tight">{active.title}</h3>
                </div>
                <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                  {active.tech}
                </span>
              </div>

              <ul className="mt-6 space-y-4">
                {active.points.map((pt, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-champagne)]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-start gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 p-4 text-xs leading-relaxed">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-champagne)]" />
              <div>
                <span className="font-semibold text-[var(--text-primary)]">架构红线：</span>
                <span className="text-[var(--text-secondary)]">{active.guardrail}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
