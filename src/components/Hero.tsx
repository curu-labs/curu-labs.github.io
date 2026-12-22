import { type CSSProperties, useRef, useState } from "react";

type CardState = "pending" | "approved" | "rejected";

const ROSTER = [
  { name: "首席助理", status: "在线", dot: "on" },
  { name: "SWE 工程师", status: "等你批准", dot: "wait", current: true },
  { name: "代码评审员", status: "已复审 #42", dot: "" },
  { name: "巡检值班员", status: "09:00 巡检正常", dot: "" },
  { name: "Plane 项目助理", status: "空闲", dot: "" },
];

const FILES = [
  ["internal/session/store.go", "+31 −6"],
  ["internal/session/store_test.go", "+9 −0"],
  ["internal/session/lock.go", "+2 −1"],
];

const RESULT: Record<CardState, string> = {
  pending: "",
  approved: "已推送 swe/fix-login-race，PR #43 已创建，代码评审员接手复审。",
  rejected: "已驳回。SWE 工程师回到工作树继续修改，改好后再来找你。",
};

const BADGE: Record<CardState, string> = { pending: "等你批准", approved: "已批准", rejected: "已驳回" };

function Wordmark() {
  return (
    <a className="wordmark" href="#">
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M32 6L37.4 26.6L58 32L37.4 37.4L32 58L26.6 37.4L6 32L26.6 26.6Z" fill="currentColor" />
      </svg>
      Curu Labs
    </a>
  );
}

export function Hero() {
  const [state, setState] = useState<CardState>("pending");
  const resetRef = useRef<HTMLButtonElement>(null);

  const decide = (next: CardState) => {
    setState(next);
    requestAnimationFrame(() => resetRef.current?.focus());
  };

  return (
    <header className="hero">
      <nav className="nav wrap" aria-label="主导航">
        <Wordmark />
        <ul>
          <li><a className="link" href="#work">项目</a></li>
          <li><a className="link" href="#hub">集市</a></li>
          <li><a className="link" href="#how">原理</a></li>
          <li><a className="link" href="https://github.com/curu-labs">GitHub</a></li>
        </ul>
      </nav>

      <div className="hero__text wrap grid">
        <h1>
          <span className="line"><span data-line style={{ "--i": 0 } as CSSProperties}>开源 AI</span></span>
          <span className="line"><span data-line style={{ "--i": 1 } as CSSProperties}>工程实验室</span></span>
        </h1>
        <p className="hero__lead" data-load style={{ "--d": "420ms" } as CSSProperties}>
          VBot 汇总项目进展，定时检查构建状态。<span>VCoder Cloud</span> 在独立工作区编写和测试代码。你可以审阅改动，再决定是否推送。
        </p>
        <p className="hero__act" data-load style={{ "--d": "500ms" } as CSSProperties}>
          <a className="button" href="#start">部署 VBot</a>
          <a className="link" href="#work">浏览项目 <span aria-hidden="true">↓</span></a>
        </p>
      </div>

      <div className="stage">
        <svg className="punches" aria-hidden="true" viewBox="0 0 216 360" fill="currentColor">
          {Array.from("CURU LABS", (letter, column) =>
            Array.from({ length: 8 }, (_, bit) =>
              letter.charCodeAt(0) & (1 << bit)
                ? <rect key={bit} x={column * 24} y={bit * 46} width="8" height="24" />
                : null
            )
          )}
        </svg>
        <div className="vb" data-ui role="group" aria-label="VBot 工作台演示：一条待审批的推送请求">
          <aside className="vb__rail">
            <h3>同事</h3>
            <ul>
              {ROSTER.map((r) => (
                <li key={r.name} aria-current={r.current ? "true" : undefined}>
                  <span className={`dot ${r.dot}`} />
                  <span>{r.name}<small>{r.current ? BADGE[state] : r.status}</small></span>
                </li>
              ))}
            </ul>
          </aside>
          <div className="vb__thread">
            <div className="vb__head"><strong>SWE 工程师</strong><span>auth-service · 演示</span></div>
            <p className="vb__msg">修好了登录会话的并发写入：给 session.Store 加了按用户的写锁，补了 3 个竞态单测，全部通过。</p>
            <div className="vb__card" data-state={state}>
              <div className="vb__top">
                <span className="vb__badge">{BADGE[state]}</span>
                <span>命中规则 <code>{"git\\s+push"}</code></span>
              </div>
              <pre><code>git push origin swe/fix-login-race</code></pre>
              <ul className="vb__files">
                {FILES.map(([f, d]) => (
                  <li key={f}><code>{f}</code> <b>{d}</b></li>
                ))}
              </ul>
              <div className="vb__actions">
                {state === "pending" ? (
                  <>
                    <button type="button" onClick={() => decide("rejected")}>驳回</button>
                    <button type="button" className="primary" onClick={() => decide("approved")}>批准推送</button>
                  </>
                ) : (
                  <button type="button" ref={resetRef} onClick={() => setState("pending")}>再看一次</button>
                )}
              </div>
              <p className="vb__result" aria-live="polite">{RESULT[state]}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
