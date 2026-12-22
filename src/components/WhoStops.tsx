import { useEffect, useMemo, useRef, useState } from "react";
import { botName } from "../data/catalogCopy";
import { type BotRules, judge, type Verdict } from "../data/hub";
import { useLanguage } from "../i18n";

const PRESETS = [
  "git push --dry-run origin swe/fix-login-race",
  "go test ./...",
  "git status --short",
  "git commit --dry-run",
  "git diff --stat",
  "git tag --list",
];

export function WhoStops({ bots }: { bots: BotRules[] }) {
  const { t, en } = useLanguage();
  const labels: Record<Verdict["kind"], string> = {
    hold: t("需要审批", "Needs approval"),
    run: t("未匹配规则", "No match"),
    deny: t("没有 Bash 权限", "No Bash access"),
  };
  const [command, setCommand] = useState(PRESETS[0]);
  const previous = useRef<Record<string, Verdict["kind"]>>({});

  const rows = useMemo(() => {
    const cmd = command.trim();
    return bots.map((b) => {
      const v: Verdict | null = cmd ? judge(b, cmd) : null;
      const before = previous.current[b.id];
      const changed = v && before !== undefined && before !== v.kind;
      return { bot: b, v, changed };
    });
  }, [bots, command]);

  // remember this round for the next comparison, after commit (render stays pure under StrictMode)
  useEffect(() => {
    rows.forEach(({ bot, v }) => { if (v) previous.current[bot.id] = v.kind; });
  }, [rows]);

  const hold = rows.filter((r) => r.v?.kind === "hold").length;
  const run = rows.filter((r) => r.v?.kind === "run").length;
  const deny = rows.length - hold - run;
  const trimmed = command.trim();
  const summary = !trimmed ? t("请输入命令", "Enter a command") : t(
    `需要审批 ${hold} 个 · 未匹配规则 ${run} 个 · 无 Bash 权限 ${deny} 个`,
    `${labels.hold} (${hold}) · ${labels.run} (${run}) · ${labels.deny} (${deny})`,
  );

  return (
    <section className="try" aria-labelledby="try-title">
      <h2 id="try-title">{t("哪些岗位需要审批？", "Which roles need approval?")}</h2>
      <div className="try__in">
        <p className="try__lead">
          {t(
            `输入一条命令，对照 ${bots.length} 个岗位的 Bash 权限和审批规则。这里只匹配文本，不会执行命令。`,
            `Enter a command to check Bash access and approval rules for ${bots.length} ${bots.length === 1 ? "role" : "roles"}. This demo only compares text. It never runs the command.`,
          )}
        </p>
        <p className="try__lead">
          {en
            ? <>A rule for <code>git push</code> still matches when you add <code>--dry-run</code>. Your environment may impose further restrictions.</>
            : <>即使带了 <code>--dry-run</code>，命令里的 <code>git push</code> 仍会触发相应的审批规则。实际能否执行，还要看运行环境的限制。</>}
        </p>
        <label htmlFor="cmd">{t("命令", "Command")}</label>
        <input
          id="cmd"
          className="try__field"
          type="text"
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          maxLength={512}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
        />
        <div className="presets" role="group" aria-label={t("常见命令", "Example commands")}>
          {PRESETS.map((p) => (
            <button key={p} type="button" aria-pressed={p === command} onClick={() => setCommand(p)}>{p}</button>
          ))}
        </div>
      </div>
      <div className="try__out">
        <div className="verdicts__head">
          <strong>{summary}</strong>
          <span>{t("命令", "Command")} <code>{trimmed || t("（空）", "(empty)")}</code></span>
        </div>
        <ol aria-live="polite">
          {rows.map(({ bot, v, changed }) => (
            <li key={`${bot.id}-${v?.kind ?? "none"}`} className={changed ? "flash" : undefined}>
              <span className="who">{botName(bot.id, bot.name, en)}</span>
              <span className={`tag ${v?.kind ?? "run"}`}>{v ? labels[v.kind] : t("等待输入", "Waiting for input")}</span>
              {v?.kind === "hold" && <span className="why">{t("匹配规则", "Matched rule")} <code>{v.rule}</code></span>}
              {v?.kind === "run" && <span className="why">{t("没有匹配到该岗位的审批规则", "None of this role’s approval rules matched.")}</span>}
              {v?.kind === "deny" && <span className="why">{t("该岗位不能运行 Bash 命令", "This role can’t run Bash commands.")}</span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
