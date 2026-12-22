import { useEffect, useRef, useState } from "react";

type Mode = "local" | "compose";

const COPY_LABEL = "复制准备命令";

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
      setCopyLabel("已复制准备命令");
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
        <h1 id="start-title">自己运行 VBot</h1>
        <p>
          在本机编译控制面，或用 Docker Compose 准备单机环境。命令会新建目录、下载源码。配置好密钥和登录方式后，再按指南启动服务。
        </p>
        <h2>已有 Kubernetes 集群？</h2>
        <p>
          在 Kubernetes 上运行 <code>controld</code>，请查看
          <a href="https://github.com/curu-labs/vbot-deploy/tree/main/charts/vbot"> Helm Chart 配置</a>
          和<a href="https://github.com/curu-labs/vbot-deploy/actions/workflows/chart-release.yml">发布记录</a>。仓库中的配置可能先于安装包更新，请核对 Chart 和镜像的版本。
        </p>
        <p>控制面采用 <a href="https://github.com/curu-labs/vbot-controld/blob/main/LICENSE">PolyForm 非商业许可</a>。各组件的适用范围请查阅对应仓库。</p>
      </div>
      <div className="start__dlg">
        <div className="dlg" data-ui role="group" aria-labelledby="dlg-title">
          <h2 id="dlg-title">准备工作台</h2>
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
            <button type="button" aria-pressed={mode === "local"} onClick={() => setMode("local")}>本机源码</button>
            <button type="button" aria-pressed={mode === "compose"} onClick={() => setMode("compose")}>Docker Compose</button>
          </div>
          <pre ref={preRef} tabIndex={0} aria-label="准备命令">{text}</pre>
          <button type="button" className="dlg__go" onClick={copy} aria-live="polite">{copyLabel}</button>
          {mode === "local" ? (
            <p className="dlg__note">
              需要 Git 和 Go 1.26.2 或以上版本。按<a href="https://github.com/curu-labs/vbot-controld#本地构建与启动">控制面指南</a>设置独立密钥和管理员密码，启动后再<a href="https://github.com/curu-labs/vbot-app#本地开发与构建">连接桌面工作台</a>。
            </p>
          ) : (
            <p className="dlg__note">
              按<a href="https://github.com/curu-labs/vbot-deploy#readme">单机部署指南</a>编辑 vbot-deploy/compose/.env，替换示例密钥并配置登录。将 HOST_VBOT_HUB_DIR 和 HOST_MACHINES_DIR 分别设为新目录下 vbot-hub 和 machines 的绝对路径。
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
