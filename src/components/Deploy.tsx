import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n";

type Mode = "local" | "compose";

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
  const { en, t } = useLanguage();
  const copyPrompt = t("复制命令", "Copy commands");
  const [name, setName] = useState("curu-dev");
  const [mode, setMode] = useState<Mode>("local");
  const [copyLabel, setCopyLabel] = useState(copyPrompt);
  const preRef = useRef<HTMLPreElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const text = commandFor(mode, name);

  useEffect(() => {
    setCopyLabel(copyPrompt);
    return () => window.clearTimeout(timer.current);
  }, [text, copyPrompt]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyLabel(t("命令已复制", "Commands copied"));
    } catch {
      const pre = preRef.current;
      const sel = window.getSelection();
      if (pre && sel) {
        const range = document.createRange();
        range.selectNodeContents(pre);
        sel.removeAllRanges();
        sel.addRange(range);
        setCopyLabel(t("已选中，请手动复制", "Selected. Copy the commands manually."));
      } else {
        setCopyLabel(t("请选中上方命令并复制", "Select and copy the commands above."));
      }
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopyLabel(copyPrompt), 2200);
  };

  return (
    <section className="start wrap grid" id="start" aria-labelledby="start-title">
      <div className="start__copy prose">
        <p className="kicker">{t("部署指南", "Deployment guide")}</p>
        <h1 id="start-title">{t("部署 VBot", "Deploy VBot")}</h1>
        <p>
          {en
            ? <>Build the VBot backend (<code>controld</code>) from source or use Docker Compose to deploy it on a single machine.</>
            : <>可以从源码编译 VBot 的后台服务（<code>controld</code>），也可以用 Docker Compose 在一台机器上部署。</>}
        </p>
        <p>{t(
          "在 Bash 或 Zsh 里运行准备命令。它会新建目录并下载源码，随后编译后台服务或复制配置文件。配好密钥和登录方式后，还需要手动启动服务。",
          "Run the setup commands in Bash or Zsh. They create a directory, download the source, then build the backend or copy the configuration file. Configure secrets and sign-in, then start the service manually.",
        )}</p>
        <h2>{t("在 Kubernetes 上部署", "Deploy on Kubernetes")}</h2>
        <p>
          <a href="https://github.com/curu-labs/vbot-deploy/tree/main/charts/vbot">{t("Helm Chart 文档", "Helm chart documentation")}</a>
          {t("跟随源码更新，可能比安装包新。安装前请查看", " follows the source code and may be ahead of the latest release. Before installing, check the ")}
          <a href="https://github.com/curu-labs/vbot-deploy/actions/workflows/chart-release.yml">{t("构建记录", "build history")}</a>
          {t("，核对", " and verify the ")}
          <a href="https://github.com/curu-labs/vbot-deploy/releases">{t("已发布的安装包", "released chart")}</a>
          {t("和镜像版本。", " and container image versions.")}
        </p>
        <p>
          <code>controld</code>{t(" 采用 ", " uses the ")}
          <a href="https://github.com/curu-labs/vbot-controld/blob/main/LICENSE">{t("PolyForm 非商业许可", "PolyForm Noncommercial License")}</a>
          {t("。其他组件的许可见各自仓库。", ". See each component’s repository for its license.")}
        </p>
      </div>
      <div className="start__dlg">
        <div className="dlg" data-ui role="group" aria-labelledby="dlg-title">
          <h2 id="dlg-title">{t("准备命令", "Setup commands")}</h2>
          <label>
            {t("新目录名称", "New directory name")}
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
          <div className="seg" role="group" aria-label={t("运行方式", "Setup method")}>
            <button type="button" aria-pressed={mode === "local"} onClick={() => setMode("local")}>{t("本机编译", "Build locally")}</button>
            <button type="button" aria-pressed={mode === "compose"} onClick={() => setMode("compose")}>Docker Compose</button>
          </div>
          <pre ref={preRef} tabIndex={0} aria-label={t("准备命令", "Setup commands")}>{text}</pre>
          <button type="button" className="dlg__go" onClick={copy} aria-live="polite">{copyLabel}</button>
          {mode === "local" ? (
            <p className="dlg__note">
              {t("编译需要 Git 和 Go（1.26.2 或更高版本）。编译后，按", "Install Git and Go 1.26.2 or later. After building, follow the ")}
              <a href="https://github.com/curu-labs/vbot-controld#本地构建与启动">{t("启动说明", "startup instructions")}</a>
              {t("设置密钥和管理员密码。要构建", " to set your secrets and admin password. To build the ")}
              <a href="https://github.com/curu-labs/vbot-app#本地开发与构建">{t("桌面客户端", "desktop client")}</a>
              {t("，还需安装 Node.js、pnpm、Rust 和 Tauri 依赖。", ", you’ll also need Node.js, pnpm, Rust and the Tauri dependencies.")}
            </p>
          ) : (
            <p className="dlg__note">
              {t("先安装 Git 和 Docker Compose。按", "Install Git and Docker Compose. Follow the ")}
              <a href="https://github.com/curu-labs/vbot-deploy#readme">{t("单机部署指南", "single-machine deployment guide")}</a>
              {t("编辑 ", " to edit ")}<code>vbot-deploy/compose/.env</code>
              {en
                ? <>. Replace the example secrets and configure sign-in. Set <code>HOST_VBOT_HUB_DIR</code> to the absolute path of <code>vbot-hub</code> and <code>HOST_MACHINES_DIR</code> to the absolute path of <code>machines</code>. Both folders are in your new directory.</>
                : <>，替换示例密钥并配置登录。把新目录下 <code>vbot-hub</code> 和 <code>machines</code> 的绝对路径分别填入 <code>HOST_VBOT_HUB_DIR</code> 和 <code>HOST_MACHINES_DIR</code>。</>}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
