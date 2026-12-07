import { useState } from "react";
import { ArrowUpRight, Check, Clock, Copy } from "lucide-react";

const QUICKSTART_TABS = [
  {
    id: "vbot-source",
    label: "VBot · 本地源码启动",
    hint: "单机 SQLite + 本地进程执行器 + Web 工作台，3 分钟跑通完整任务与审批闭环：",
    code: `git clone https://github.com/curu-labs/vbot.git
cd vbot

pnpm install --frozen-lockfile && pnpm build
cargo build --locked --manifest-path crates/Cargo.toml -p vcoder-runner
go -C cloud build -o bin/bot-controld ./cmd/bot-controld

mkdir -p data
./cloud/bin/bot-controld \\
  -addr 127.0.0.1:8787 \\
  -db ./data/vbot.sqlite \\
  -sandbox-driver local \\
  -sandbox-runner-bin ./crates/target/debug/vcoder-runner \\
  -web-dist ./apps/desktop-web/dist \\
  -dev-sso`,
  },
  {
    id: "vbot-compose",
    label: "VBot · Docker Compose 自托管",
    hint: "包含 PostgreSQL、Redis、provisionerd 与每用户持久云工作区供给：",
    code: `git clone https://github.com/curu-labs/vbot-deploy.git
cd vbot-deploy/compose

cp .env.example .env
# 使用 openssl rand -hex 32 替换 .env 中的密钥并配置 OIDC 参数

mkdir -p /var/lib/vbot/machines
docker compose up -d`,
  },
  {
    id: "vcoder-placeholder",
    label: "VCoder · CLI & VSCode (迁移占位)",
    hint: "VCoder 发行源与扩展包正在迁入 curu-labs，以下为目标统一安装方式预览：",
    code: `# [即将开放 · Placeholder] 一键安装签名校验的原生 VCoder CLI：
curl --proto '=https' --tlsv1.2 -fsSL \\
  https://github.com/curu-labs/releases/releases/download/cli-installer/install.sh | bash

# 在任意工程根目录启动自主编程副驾：
vcoder`,
  },
];

interface RepoEntry {
  slug: string;
  role: string;
  status: "live" | "placeholder";
  url?: string;
}

const REPO_LEDGER: RepoEntry[] = [
  {
    slug: "curu-labs/vbot",
    role: "7×24 常驻 AI 同事工作台（Tauri 2 + Go 控制面 + Rust Runner）",
    status: "live",
    url: "https://github.com/curu-labs/vbot",
  },
  {
    slug: "curu-labs/vbot-hub",
    role: "官方与社区 BotSpec 声明式岗位模板与通用 Skills 集市",
    status: "live",
    url: "https://github.com/curu-labs/vbot-hub",
  },
  {
    slug: "curu-labs/vbot-deploy",
    role: "持久云工作区镜像构建、Docker Compose 与 Kubernetes 部署栈",
    status: "live",
    url: "https://github.com/curu-labs/vbot-deploy",
  },
  {
    slug: "curu-labs/vcoder",
    role: "本地终端 CLI 与 VSCode 全自主编程 Agent（含共享 UI 底座）",
    status: "placeholder",
  },
  {
    slug: "curu-labs/releases",
    role: "跨平台签名二进制、CLI 安装脚本与桌面发行包统一分发中心",
    status: "placeholder",
  },
  {
    slug: "curu-labs/obsidian-vcoder",
    role: "Obsidian 知识库与工程代码协同编程扩展插件",
    status: "placeholder",
  },
];

export function QuickstartSection() {
  const [tabId, setTabId] = useState("vbot-source");
  const [copied, setCopied] = useState(false);

  const active = QUICKSTART_TABS.find((t) => t.id === tabId) ?? QUICKSTART_TABS[0];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(active.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="quickstart">
      <div className="mx-auto max-w-6xl border-x border-[var(--border-hairline)] px-5 py-20 md:py-28">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-champagne)]">
              <span>04</span>
              <span className="text-[var(--text-muted)]">/</span>
              <span className="uppercase tracking-wider">Quickstart & Repositories</span>
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              快速部署与组织仓库全景
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            你可以完全掌控自己的模型服务、代码上下文与运行基础设施。
          </p>
        </div>

        {/* Terminal Code Stage */}
        <div className="bento-card mt-10 rounded-2xl overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 px-4 py-3">
            <div className="flex flex-wrap gap-1.5">
              {QUICKSTART_TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTabId(t.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-medium transition ${
                    t.id === active.id
                      ? "bg-[var(--text-primary)] text-[var(--bg-canvas)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1 text-xs font-medium transition hover:border-[var(--border-strong)]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  已复制
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  复制命令
                </>
              )}
            </button>
          </div>

          <div className="p-5 sm:p-6">
            <p className="text-xs text-[var(--text-secondary)]">{active.hint}</p>
            <pre className="mt-3.5 overflow-x-auto rounded-xl border border-white/[0.07] bg-[#08080b] p-4 text-xs leading-relaxed text-zinc-200">
              <code>{active.code}</code>
            </pre>
          </div>
        </div>

        {/* Clean Architectural Repository Directory */}
        <div className="mt-10 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] divide-y divide-[var(--border-hairline)] overflow-hidden">
          {REPO_LEDGER.map((r) =>
            r.status === "live" && r.url ? (
              <a
                key={r.slug}
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col gap-2 px-5 py-4 transition hover:bg-[var(--bg-elevated)]/60 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
                  <span className="font-mono text-xs font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-champagne)] transition min-w-[210px]">
                    {r.slug}
                  </span>
                  <span className="text-xs text-[var(--text-secondary)]">{r.role}</span>
                </div>
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    已上线
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)] group-hover:text-[var(--text-primary)]" />
                </div>
              </a>
            ) : (
              <div
                key={r.slug}
                className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between opacity-75"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
                  <span className="font-mono text-xs font-medium text-[var(--text-secondary)] min-w-[210px]">
                    {r.slug}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">{r.role}</span>
                </div>
                <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                  <Clock className="h-3 w-3" />
                  即将迁入 (占位)
                </span>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
