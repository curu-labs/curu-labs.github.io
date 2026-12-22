import { useEffect, useRef, useState } from "react";

type Mode = "local" | "compose";

const COPY_LABEL = "复制命令";

function commandFor(mode: Mode, name: string) {
  const dir = name.trim().replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/^-+|-+$/g, "") || "vbot";
  const steps = mode === "local"
    ? [
        "git clone https://github.com/curu-labs/vbot-controld.git",
        "git clone https://github.com/curu-labs/vbot-app.git",
        "cd vbot-controld",
        "mkdir -p data",
        "go build -o bin/controld ./cmd/controld",
      ]
    : [
        "git clone https://github.com/curu-labs/vbot-deploy.git",
        "mkdir machines",
        "cd vbot-deploy/compose",
        "umask 077",
        "cp .env.example .env",
      ];

  return [
    "(",
    "  set -eu",
    `  mkdir ./${dir}`,
    `  cd ./${dir}`,
    "  git clone https://github.com/curu-labs/vbot-hub.git",
    ...steps.map((step) => `  ${step}`),
    ")",
  ].join("\n");
}


export function Deploy() {
  const [name, setName] = useState("curu-dev");
  const [mode, setMode] = useState<Mode>("local");
  const [copyLabel, setCopyLabel] = useState(COPY_LABEL);
  const preRef = useRef<HTMLPreElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const text = commandFor(mode, name);

  useEffect(() => {
    setCopyLabel(COPY_LABEL);
    return () => window.clearTimeout(timer.current);
  }, [text]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyLabel("命令已复制");
    } catch {
      const pre = preRef.current;
      const sel = window.getSelection();
      if (pre && sel) {
        const range = document.createRange();
        range.selectNodeContents(pre);
        sel.removeAllRanges();
        sel.addRange(range);
        setCopyLabel("已选中，请手动复制");
      } else {
        setCopyLabel("请选中上方命令并复制");
      }
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopyLabel(COPY_LABEL), 2200);
  };

  return (
    <section className="start wrap grid" id="start" aria-labelledby="start-title">
      <div className="start__copy prose">
        <p className="kicker">部署指南</p>
        <h1 id="start-title">部署 VBot</h1>
        <p>
          可以从源码编译 VBot 的后台服务（<code>controld</code>），也可以用 Docker Compose 在一台机器上部署。
        </p>
        <p>在 Bash 或 Zsh 里运行准备命令。它会新建目录并下载源码，随后编译后台服务或复制配置文件。配好密钥和登录方式后，还需要手动启动服务。</p>
        <h2>在 Kubernetes 上部署</h2>
        <p>
          <a href="https://github.com/curu-labs/vbot-deploy/tree/main/charts/vbot">Helm Chart 文档</a>跟随源码更新，可能比安装包新。安装前请查看<a href="https://github.com/curu-labs/vbot-deploy/actions/workflows/chart-release.yml">构建记录</a>，核对<a href="https://github.com/curu-labs/vbot-deploy/releases">已发布的安装包</a>和镜像版本。
        </p>
        <p><code>controld</code> 采用 <a href="https://github.com/curu-labs/vbot-controld/blob/main/LICENSE">PolyForm 非商业许可</a>。其他组件的许可见各自仓库。</p>
      </div>
      <div className="start__dlg">
        <div className="dlg" data-ui role="group" aria-labelledby="dlg-title">
          <h2 id="dlg-title">准备命令</h2>
          <label>
            新目录名称
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="vbot"
              maxLength={48}
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
            />
          </label>
          <div className="seg" role="group" aria-label="运行方式">
            <button type="button" aria-pressed={mode === "local"} onClick={() => setMode("local")}>本机编译</button>
            <button type="button" aria-pressed={mode === "compose"} onClick={() => setMode("compose")}>Docker Compose</button>
          </div>
          <pre ref={preRef} tabIndex={0} aria-label="准备命令">{text}</pre>
          <button type="button" className="dlg__go" onClick={copy} aria-live="polite">{copyLabel}</button>
          {mode === "local" ? (
            <p className="dlg__note">
              编译需要 Git 和 Go（1.26.2 或更高版本）。编译后，按<a href="https://github.com/curu-labs/vbot-controld#本地构建与启动">启动说明</a>设置密钥和管理员密码。要构建<a href="https://github.com/curu-labs/vbot-app#本地开发与构建">桌面客户端</a>，还需安装 Node.js、pnpm、Rust 和 Tauri 依赖。
            </p>
          ) : (
            <p className="dlg__note">
              先安装 Git 和 Docker Compose。按<a href="https://github.com/curu-labs/vbot-deploy#readme">单机部署指南</a>编辑 <code>vbot-deploy/compose/.env</code>，替换示例密钥并配置登录。把新目录下 <code>vbot-hub</code> 和 <code>machines</code> 的绝对路径分别填入 <code>HOST_VBOT_HUB_DIR</code> 和 <code>HOST_MACHINES_DIR</code>。
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
