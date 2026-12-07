import { useState } from "react";
import { Check, Copy, ExternalLink, FolderGit2 } from "lucide-react";

const QUICKSTART_TABS = [
  {
    id: "source",
    label: "1. 从源码本地试跑 (SQLite + Web 工作台)",
    hint: "适合开发者快速体验完整任务、审批与本地执行器闭环（需 Go、Rust、Node.js 与 pnpm）：",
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
    id: "compose",
    label: "2. Docker Compose 独立自托管",
    hint: "面向团队私有化部署（PostgreSQL + Redis + provisionerd + 持久云工作区供给）：",
    code: `git clone https://github.com/curu-labs/vbot-deploy.git
cd vbot-deploy/compose

cp .env.example .env
# 使用 openssl rand -hex 32 生成并替换 .env 中的独立密钥与 OIDC 参数

mkdir -p /var/lib/vbot/machines
docker compose up -d`,
  },
  {
    id: "desktop",
    label: "3. 启动 Tauri 2 原生桌面工作台",
    hint: "直连本机任意 Git 项目目录，支持与云端控制面无缝协同：",
    code: `# 保持控制面运行后，在 vbot 仓库根目录启动桌面窗口并指定要操作的项目：
pnpm start:app -- \\
  --cloud-url http://127.0.0.1:8787 \\
  --workspace /absolute/path/to/your-repo`,
  },
];

const REPOS = [
  {
    name: "curu-labs/vbot",
    badge: "主力产品仓",
    desc: "Tauri 2 桌面与 Web 工作台、Go 无状态控制面、同构 Rust 执行引擎与 Agent RPC 契约。",
    url: "https://github.com/curu-labs/vbot",
  },
  {
    name: "curu-labs/vbot-hub",
    badge: "岗位与技能库",
    desc: "官方与社区维护的 vcoderbot.grok/1 声明式角色包、标准化作业技能 SOP 与自动脱敏校验。",
    url: "https://github.com/curu-labs/vbot-hub",
  },
  {
    name: "curu-labs/vbot-deploy",
    badge: "镜像与部署栈",
    desc: "持久云工作区镜像构建、Docker Compose 自托管编排与带沙箱网络隔离的 Kubernetes 清单。",
    url: "https://github.com/curu-labs/vbot-deploy",
  },
];

export function QuickstartSection() {
  const [tabId, setTabId] = useState("source");
  const [copied, setCopied] = useState(false);

  const active = QUICKSTART_TABS.find((t) => t.id === tabId) ?? QUICKSTART_TABS[0];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(active.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="quickstart" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent-gold)]">
            Self-Hosting & Open Source
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            快速启动与仓库导航
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            核心代码与生态组件全部基于 MIT License 开源，你可以完全掌控自己的模型网关、代码上下文与运行基础设施。
          </p>
        </div>

        {/* Command Tabs */}
        <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5">
            <div className="flex flex-wrap gap-1.5">
              {QUICKSTART_TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTabId(t.id)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    t.id === active.id
                      ? "bg-[var(--accent-gold)] text-slate-950 font-semibold"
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
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium transition hover:border-[var(--accent-gold)]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  已复制命令
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  复制命令
                </>
              )}
            </button>
          </div>

          <div className="p-5">
            <p className="text-xs text-[var(--text-secondary)]">{active.hint}</p>
            <pre className="mt-3 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[#0b0f17] p-4 text-xs leading-relaxed text-slate-200">
              <code>{active.code}</code>
            </pre>
          </div>
        </div>

        {/* Repository Matrix Cards */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {REPOS.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between transition hover:-translate-y-0.5 hover:border-[var(--accent-gold)] hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 font-mono text-sm font-semibold group-hover:text-[var(--accent-gold)] transition">
                    <FolderGit2 className="h-4 w-4 text-[var(--accent-gold)]" />
                    {repo.name}
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                </div>
                <span className="mt-2.5 inline-block rounded bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]">
                  {repo.badge}
                </span>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {repo.desc}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
