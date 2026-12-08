import { type CSSProperties, useEffect, useRef, useState } from "react";

type Mode = "local" | "compose";

const NOTE: Record<Mode, string> = {
  local: "纯 Go 办公控制面 vbot-controld 搭配 Tauri 2 桌面客户端 vbot-app，单机 SQLite 即可跑通完整闭环。",
  compose: "带 PostgreSQL、Redis、provisionerd 与 vcoder-cloudd，支持持久轻办公云电脑与 K8s Coder 联动。",
};

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "") || "vbot";

function commandFor(mode: Mode, name: string) {
  const slug = slugify(name);
  return mode === "local"
    ? `# 1. 启动纯 Go 办公控制面（同步 vbot-hub 声明式 MCP 目录）
git clone https://github.com/curu-labs/vbot-hub.git
git clone https://github.com/curu-labs/vbot-controld.git
cd vbot-controld && mkdir -p data
go build -o bin/bot-controld ./cmd/bot-controld
./bin/bot-controld \\
  -addr 127.0.0.1:8787 \\
  -db ./data/${slug}.sqlite \\
  -hub-mcp-dir ../vbot-hub/mcp \\
  -sandbox-driver local \\
  -dev-sso

# 2. 启动原生桌面工作台（内嵌本机 Rust vcoder-runner）
git clone https://github.com/curu-labs/vbot-app.git
cd vbot-app && pnpm install --frozen-lockfile
pnpm start:app`
    : `git clone https://github.com/curu-labs/vbot-deploy.git
cd vbot-deploy/compose

cp .env.example .env
# 用 openssl rand -hex 32 生成密钥，填好 OIDC 与 K8s Coder 地址

mkdir -p /var/lib/vbot/machines
COMPOSE_PROJECT_NAME=${slug} docker compose up -d`;
}

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Deploy() {
  const [name, setName] = useState("curu-dev");
  const [mode, setMode] = useState<Mode>("local");
  const [copyLabel, setCopyLabel] = useState("复制部署命令");
  const preRef = useRef<HTMLPreElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const text = commandFor(mode, name);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyLabel("已复制，去终端粘贴");
    } catch {
      const pre = preRef.current;
      if (pre) {
        const range = document.createRange();
        range.selectNodeContents(pre);
        const sel = getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
      setCopyLabel("已选中，按 ⌘C 复制");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopyLabel("复制部署命令"), 2200);
  };

  return (
    <section className="start wrap grid" id="start" aria-labelledby="start-title">
      <div className="start__copy">
        <h2 id="start-title" data-reveal>今天就招<br />一位同事</h2>
        <p data-reveal style={d(90)}>
          复制命令，在本机跑起 VBot。首席助理会先问你负责哪些仓库、习惯在哪里收通知，再帮你排第一项任务。
        </p>
      </div>
      <div className="start__dlg" data-reveal style={d(160)}>
        <div className="dlg" data-ui role="group" aria-labelledby="dlg-title">
          <h3 id="dlg-title">新建工作台</h3>
          <label>
            工作台名称
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
            />
          </label>
          <div className="seg" role="group" aria-label="运行方式">
            <button type="button" aria-pressed={mode === "local"} onClick={() => setMode("local")}>本机源码</button>
            <button type="button" aria-pressed={mode === "compose"} onClick={() => setMode("compose")}>Docker Compose</button>
          </div>
          <pre ref={preRef} tabIndex={0} aria-label="部署命令">
            {text.split("\n").map((line, i, all) => (
              <span key={i}>
                {line.startsWith("#") ? <span className="c">{line}</span> : line}
                {i < all.length - 1 ? "\n" : null}
              </span>
            ))}
          </pre>
          <button type="button" className="dlg__go" onClick={copy}>{copyLabel}</button>
          <p className="dlg__note">{NOTE[mode]}</p>
        </div>
      </div>
    </section>
  );
}
