import { type ReactNode, useEffect, useRef, useState } from "react";

const STEPS = [
  {
    title: "唤醒你的常驻 Coder 工作区，在隔离工作树动手。",
    body: "VCoder Cloud 从不乱建新环境，而是唤醒你已配好全套工具链的 K8s Coder 工作区，并在锁定的 ~/.vcoder/worktrees 下执行，绝不碰你的主开发目录。",
  },
  {
    title: "然后停在推送前，等你看 Diff 或一键进 Web IDE。",
    body: "控制面把这一轮存成检查点，释放协程，零资源占用地等。你在桌面、网页、飞书审阅，或点开 Coder Web IDE 直接接手都可以。",
  },
  {
    title: "批准之后，才推分支、开 PR。",
    body: "Runner 拦下一切直接的 git push，只放行你批过的 swe/* 分支。带过外部输入的轮次会被标记，后续写操作一律升级为人工确认。",
  },
];

function Bar({ left, right }: { left: string; right: string }) {
  return <div className="frag__bar"><span>{left}</span><span>{right}</span></div>;
}

const K = ({ children }: { children: ReactNode }) => <span className="k">{children}</span>;
const C = ({ children }: { children: ReactNode }) => <span className="c">{children}</span>;

export function HowItShips() {
  const [active, setActive] = useState(1);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    stepRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="how wrap grid" id="how" aria-labelledby="how-title">
      <div className="how__col">
        <h2 id="how-title" data-reveal>一个改动怎么上线</h2>
        {STEPS.map((s, i) => (
          <div
            key={s.title}
            ref={(el) => { stepRefs.current[i] = el; }}
            className={`step${active === i + 1 ? " is-active" : ""}`}
            data-step={i + 1}
          >
            <p>{s.title}</p>
            <p>{s.body}</p>
          </div>
        ))}
      </div>

      <div className="how__stage" data-state={active} aria-live="polite">
        <div className="frag st st-1" data-ui>
          <Bar left="SWE 工程师" right="工作树" />
          <pre>
            <K>›</K> EnterWorktree swe/fix-login-race{"\n  "}
            <C>已创建 .vcoder/worktrees/fix-login-race</C>{"\n"}
            <K>›</K> Read internal/session/store.go{"\n"}
            <K>›</K> Edit internal/session/store.go   <K>+31 −6</K>{"\n"}
            <K>›</K> Write internal/session/lock.go    <K>+2 −1</K>{"\n"}
            <K>›</K> Bash go test -race ./internal/session/...{"\n  "}
            <K>ok</K>   internal/session   0.412s{"\n"}
            <K>›</K> swe_propose_pr
          </pre>
        </div>
        <div className="frag st st-2" data-ui>
          <Bar left="待审批" right="检查点 t-0187" />
          <pre>
            <span className="s">等你批准</span>{"   命中 git\\s+push\ngit push origin swe/fix-login-race\n\n"}
            <C>3 个文件  +42 −7</C>{"\n"}
            <C>@@ store.go</C>{"\n"}
            <span className="del">-  s.mu.Lock()</span>
            <span className="add">+  l := s.locks.For(userID)</span>
            <span className="add">+  l.Lock()</span>
            <span className="add">+  defer l.Unlock()</span>
          </pre>
        </div>
        <div className="frag st st-3" data-ui>
          <Bar left="已完成" right="auth-service" />
          <pre>
            <K>完成</K> 你在飞书上批准了推送{"\n"}
            <K>完成</K> 检查点 t-0187 已恢复{"\n"}
            <K>完成</K> 推送 swe/fix-login-race{"\n"}
            <K>完成</K> PR #43 已创建{"\n    修复登录会话的并发写入\n"}
            <C>  已请代码评审员复审</C>
          </pre>
        </div>
      </div>
    </section>
  );
}
