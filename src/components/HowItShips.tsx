import { type ReactNode, useEffect, useRef, useState } from "react";

const STEPS = [
  {
    title: "在独立工作树里修复问题",
    body: "VCoder Cloud 唤醒你配置好的 Coder 工作区。这个例子里，工程师为登录服务创建工作树，修改会话锁，再运行并发测试。",
  },
  {
    title: "推送前，先审阅改动",
    body: "推送命令命中了岗位的审批规则。VBot 保存当前进度，把改动送到你的审批收件箱。你可以检查差异，也可以打开 Web IDE 接手。",
  },
  {
    title: "批准推送，创建拉取请求",
    body: "你批准后，工程师从检查点继续，推送修复分支并创建 PR。代码评审员随后检查这次修改。",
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
        <h2 id="how-title" data-reveal>从修复到提审</h2>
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
