import { type CSSProperties, useEffect, useRef, useState } from "react";

type Mode = "local" | "compose";

const NOTE: Record<Mode, string> = {
  local: "单机 SQLite 加本地进程执行器，适合先跑通任务与审批的完整闭环。",
  compose: "带 PostgreSQL、Redis 和 provisionerd，每位用户一台会休眠的持久云工作区。",
};

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "") || "vbot";

function commandFor(mode: Mode, name: string) {
  const slug = slugify(name);
  return mode === "local"
    ? `git clone https://github.com/curu-labs/vbot.git
cd vbot
pnpm install --frozen-lockfile && pnpm build
cargo build --locked --manifest-path crates/Cargo.toml -p vcoder-runner
go -C cloud build -o bin/bot-controld ./cmd/bot-controld

mkdir -p data
./cloud/bin/bot-controld \\
  -addr 127.0.0.1:8787 \\
  -db ./data/${slug}.sqlite \\
  -sandbox-driver local \\
  -sandbox-runner-bin ./crates/target/debug/vcoder-runner \\
  -web-dist ./apps/desktop-web/dist \\
  -dev-sso`
    : `git clone https://github.com/curu-labs/vbot-deploy.git
cd vbot-deploy/compose

cp .env.example .env
# 用 openssl rand -hex 32 生成密钥，填好 OIDC 参数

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
