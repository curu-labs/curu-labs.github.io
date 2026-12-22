import { useEffect, useMemo, useRef, useState } from "react";
import { type BotRules, judge, type Verdict } from "../data/hub";

const PRESETS = [
  "git push --dry-run origin swe/fix-login-race",
  "go test ./...",
  "git status --short",
  "git commit --dry-run",
  "git diff --stat",
  "git tag --list",
];

const LABEL: Record<Verdict["kind"], string> = { hold: "需要审批", run: "未匹配规则", deny: "没有 Bash 权限" };

export function WhoStops({ bots }: { bots: BotRules[] }) {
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
  const trimmed = command.trim();
  const summary = !trimmed ? "请输入命令" : `需要审批 ${hold} 个 · 未匹配规则 ${run} 个 · 无 Bash 权限 ${rows.length - hold - run} 个`;

  return (
    <section className="try" aria-labelledby="try-title">
      <h2 id="try-title">哪些岗位需要审批？</h2>
      <div className="try__in">
        <p className="try__lead">
          输入一条命令，对照 {bots.length} 个岗位的 Bash 权限和审批规则。这里只匹配文本，不会执行命令。
        </p>
        <p className="try__lead">即使带了 <code>--dry-run</code>，命令里的 <code>git push</code> 仍会触发相应的审批规则。实际能否执行，还要看运行环境的限制。</p>
        <label htmlFor="cmd">命令</label>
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
        <div className="presets" role="group" aria-label="常见命令">
          {PRESETS.map((p) => (
            <button key={p} type="button" aria-pressed={p === command} onClick={() => setCommand(p)}>{p}</button>
          ))}
        </div>
      </div>
      <div className="try__out">
        <div className="verdicts__head">
          <strong>{summary}</strong>
          <span>命令 <code>{trimmed || "（空）"}</code></span>
        </div>
        <ol aria-live="polite">
          {rows.map(({ bot, v, changed }) => (
            <li key={`${bot.id}-${v?.kind ?? "none"}`} className={changed ? "flash" : undefined}>
              <span className="who">{bot.name}</span>
              <span className={`tag ${v?.kind ?? "run"}`}>{v ? LABEL[v.kind] : "等待输入"}</span>
              {v?.kind === "hold" && <span className="why">匹配规则 <code>{v.rule}</code></span>}
              {v?.kind === "run" && <span className="why">没有匹配到该岗位的审批规则</span>}
              {v?.kind === "deny" && <span className="why">该岗位不能运行 Bash 命令</span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
