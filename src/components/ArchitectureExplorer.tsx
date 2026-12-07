import { useState } from "react";
import { Cloud, Cpu, Laptop, Lock, Server } from "lucide-react";

interface ArchLayer {
  id: string;
  title: string;
  subtitle: string;
  tech: string;
  icon: typeof Laptop;
  points: string[];
  guardrail: string;
}

const LAYERS: ArchLayer[] = [
  {
    id: "workbench",
    title: "桌面与多端工作台",
    subtitle: "Tauri 2 原生宿主 · Web 工作台 · 飞书协同",
    tech: "Rust (Tauri 2) + React 19 + TypeScript",
    icon: Laptop,
    points: [
      "花名册统一管理多位专职 AI 同事，保留 1-on-1 清晰主会话与后台跨同事委派（handoff / send_message）",
      "全局待办收件箱（Pending Hub）集中处理高危命令审批、澄清提问与 noVNC 云桌面人工接管",
      "独立「交付物与账单」抽屉：展示安全预览产物、每日 Token 消耗明细与日预算自动熔断阈值",
    ],
    guardrail: "本地登录凭据以 0600 权限落盘，输入框内置 sk- / ghp_ / JWT 粘贴防呆拦截。",
  },
  {
    id: "control",
    title: "无状态 Go 控制面",
    subtitle: "bot-controld · 会话、记忆、调度与安全金库",
    tech: "Go + PostgreSQL / SQLite + Redis Streams",
    icon: Server,
    points: [
      "TurnCheckpoint 落盘即释放协程：等待人工审批、跨同事委派或桌面接管时零 Goroutine 阻塞，支持多实例水平扩展",
      "双层记忆注入（用户维护的全局事实 user_facts + 同事自维护的岗位经验 bot_memories）",
      "内置滑动窗口死循环检测（StuckDetector）、陈旧输出掩码与单调递增 seq 断线无缝续接",
    ],
    guardrail: "AES-256-GCM 凭据金库托管模型 Key 与 OAuth/PAT，所有外部出网均经 DNS 重绑定 SSRF 校验。",
  },
  {
    id: "runner",
    title: "端云同构 Rust 执行引擎",
    subtitle: "vcoder-runner · 本机目录与云工作区同一套语义",
    tech: "Rust Cargo Workspace · WSS JSON-RPC",
    icon: Cpu,
    points: [
      "本地模式直连开发者项目目录；云端模式运行在每用户专属持久工作区，空闲自动休眠并保留 /workspace 磁盘卷",
      "每次工具调用携带稳定 idempotency_key，网络闪断重连对账绝不重复执行写文件或 Shell 副作用",
      "内置 Read-Before-Edit 冲突检测、多 Hunk LCS Diff、有状态持久 PTY 终端与按 Turn 原子回退",
    ],
    guardrail: "出站 WSS 反向连接控制面（沙箱零入站端口暴露），Runner 环境内严禁注入任何明文密钥。",
  },
  {
    id: "ecosystem",
    title: "声明式生态与独立自托管",
    subtitle: "vbot-hub 岗位技能库 · vbot-deploy 容器编排",
    tech: "BotSpec (vcoderbot.grok/1) + Docker / Kubernetes",
    icon: Cloud,
    points: [
      "岗位配置、工具白名单、配套技能与建议例行任务可一键脱敏导出为纯 JSON 岗位包或 8 位分享码",
      "云桌面内置轻量 CDP 可访问性树浏览器守护（vm-browserd），遇到登录或验证码主动请求人工接管",
      "支持单机 SQLite 极速试跑、Docker Compose 团队自托管与带沙箱 NetworkPolicy 隔离的 K8s 部署",
    ],
    guardrail: "外部不可信输入（如 WebSearch）自动标记污点轮次（tainted），后续写操作强制升级人工确认。",
  },
];

export function ArchitectureExplorer() {
  const [selected, setSelected] = useState<string>("control");
  const active = LAYERS.find((l) => l.id === selected) ?? LAYERS[1];

  return (
    <section id="architecture" className="border-b border-[var(--border-subtle)] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent-gold)]">
            Architecture & Security Boundaries
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            控制与执行解耦，本地与云端同构
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            点击下方架构分层，查看各仓库组件在真实工程环境中的职责切分与安全红线。
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Layer selector cards */}
          <div className="lg:col-span-5 space-y-2.5">
            {LAYERS.map((layer) => {
              const Icon = layer.icon;
              const isSelected = layer.id === active.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelected(layer.id)}
                  className={`w-full cursor-pointer rounded-xl border p-4 text-left transition ${
                    isSelected
                      ? "border-[var(--accent-gold)] bg-[var(--bg-surface)] shadow-md"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 hover:border-[var(--text-muted)]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        isSelected
                          ? "bg-[var(--accent-gold)] text-slate-950"
                          : "bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm">{layer.title}</div>
                      <div className="truncate text-xs text-[var(--text-muted)] mt-0.5">
                        {layer.subtitle}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                <div>
                  <h3 className="text-lg font-semibold">{active.title}</h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">{active.subtitle}</p>
                </div>
                <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--accent-gold)]">
                  {active.tech}
                </span>
              </div>

              <ul className="mt-5 space-y-3.5">
                {active.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-3.5 text-xs leading-relaxed">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <div>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">安全护栏：</span>
                <span className="text-[var(--text-secondary)]">{active.guardrail}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
