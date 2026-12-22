import { type CSSProperties, useEffect, useMemo, useRef, useState } from "react";
import { type BotRules, judge, type Verdict } from "../data/hub";

const PRESETS = [
  "git push --dry-run origin swe/fix-login-race",
  "go test ./...",
  "git status --short",
  "git commit --dry-run",
  "git diff --stat",
  "git tag --list",
];

const LABEL: Record<Verdict["kind"], string> = { hold: "需要审批", run: "未命中规则", deny: "没有 Bash 权限" };

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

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
  const summary = !trimmed ? "输入一条命令" : `${hold} 位需要审批，${run} 位未命中规则，${rows.length - hold - run} 位无权限`;

  return (
    <section className="try" aria-labelledby="try-title">
      <h2 id="try-title" className="sr-only">输入一条命令，看谁会停下</h2>
      <div className="try__in">
        <div className="try__inner">
          <p className="try__lead" data-reveal>
            选一条命令，看看 VBot Hub 里 {bots.length} 个岗位的审批规则和工具权限有何不同。浏览器只做规则匹配，不会执行命令。
          </p>
          <label htmlFor="cmd" data-reveal style={d(80)}>模拟审批</label>
          <input
            id="cmd"
            className="try__field"
            type="text"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            data-reveal
            style={d(120)}
          />
          <div className="presets" role="group" aria-label="常见命令" data-reveal style={d(180)}>
            {PRESETS.map((p) => (
              <button key={p} type="button" aria-pressed={p === command} onClick={() => setCommand(p)}>{p}</button>
            ))}
          </div>
        </div>
        <p className="try__half" aria-hidden="true">输入一条命令</p>
      </div>
      <div className="try__out">
        <div className="verdicts" data-ui data-reveal style={d(120)}>
          <div className="verdicts__head">
            <strong>{summary}</strong>
            <span>命令 <code>{trimmed || "（空）"}</code></span>
          </div>
          <ol aria-live="polite">
            {rows.map(({ bot, v, changed }) => (
              <li key={`${bot.id}-${v?.kind ?? "none"}`} className={changed ? "flash" : undefined}>
                <span className="who">{bot.name}</span>
                <span className={`tag ${v?.kind ?? "run"}`}>{v ? LABEL[v.kind] : "等你输入"}</span>
                {v?.kind === "hold" && <span className="why">命中 <code>{v.rule}</code></span>}
                {v?.kind === "run" && <span className="why">这条命令与岗位的审批规则均不匹配</span>}
                {v?.kind === "deny" && <span className="why">岗位的工具白名单中没有 Bash</span>}
              </li>
            ))}
          </ol>
        </div>
        <p className="try__half" aria-hidden="true">看谁会停下</p>
      </div>
    </section>
  );
}
