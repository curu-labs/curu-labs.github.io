import { type CSSProperties, useEffect, useMemo, useRef, useState } from "react";
import { type BotRules, judge, type Verdict } from "../data/hub";

const PRESETS = [
  "git push origin swe/fix-login-race",
  "go test ./...",
  "rm -rf node_modules",
  'git commit -m "fix: race"',
  "git reset --hard HEAD~1",
  "git tag v0.2.0",
];

const LABEL: Record<Verdict["kind"], string> = { hold: "停下等你", run: "直接执行", deny: "没有 Bash 权限" };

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
  const summary = !trimmed ? "输入一条命令" : hold ? `${hold} 位会停下等你，${run} 位直接执行` : `没有人会停下，${run} 位直接执行`;

  return (
    <section className="try" aria-labelledby="try-title">
      <h2 id="try-title" className="sr-only">输入一条命令，看谁会停下</h2>
      <div className="try__in">
        <div className="try__inner">
          <p className="try__lead" data-reveal>
            每个岗位在 BotSpec 里写明自己的审批规则 <code>require_rules</code> 和工具白名单。右边的判定，用的就是 vbot-hub 里这 {bots.length} 个岗位的原文。
          </p>
          <label htmlFor="cmd" data-reveal style={d(80)}>让同事执行</label>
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
                {v?.kind === "run" && <span className="why">没有命中它的任何审批规则</span>}
                {v?.kind === "deny" && <span className="why">工具白名单里没有 Bash，这条命令根本不会交给它</span>}
              </li>
            ))}
          </ol>
        </div>
        <p className="try__half" aria-hidden="true">看谁会停下</p>
      </div>
    </section>
  );
}
