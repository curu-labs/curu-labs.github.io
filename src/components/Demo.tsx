import { useState } from "react";
import { rulesFrom, useHub } from "../data/useHub";
import { Arrow } from "./Shell";
import { WhoStops } from "./WhoStops";

export function Demo() {
  const hub = useHub();
  const [decision, decide] = useState<"approved" | "rejected" | "pending">("pending");
  const pending = decision === "pending";
  const approved = decision === "approved";
  return (
    <div className="wrap demo">
      <header>
        <p className="kicker">VBot 工作台演示</p>
        <h1>登录时按用户加锁</h1>
        <p className="lede">原先所有用户写入会话时都得等同一把锁。VCoder 改了这段代码，正在等你批准创建拉取请求（PR）。</p>
      </header>
      <section className="review" id="how" aria-label="模拟审批 PR 创建请求">
        <div className="review-steps">
          <h2>任务进度</h2>
          <p>浏览器演示，不会推送代码</p>
          <ol>
            <li>已创建 Git 工作树</li>
            <li>3 项测试全部通过</li>
            <li aria-current={pending ? "step" : undefined}>{pending ? "等待批准" : approved ? "已批准" : "已退回修改"}</li>
            <li className={approved ? "" : "future"}>{approved ? "已创建 PR #43" : pending ? "推送分支并创建 PR" : "未创建 PR"}</li>
          </ol>
        </div>
        <div className="review-detail" data-state={decision}>
          <div className="review-title"><strong>SWE 工程师</strong><span>auth-service</span></div>
          <p>改成按用户 ID 加锁后，不同用户可以同时写入会话。同一用户的写入仍然互斥。</p>
          <details className="patch" open>
            <summary>store.go · 部分改动</summary>
            <pre><code><span>−  s.mu.Lock()</span>{"\n"}<span>−  defer s.mu.Unlock()</span>{"\n"}<ins>+  lock := s.locks.For(userID)</ins>{"\n"}<ins>+  lock.Lock()</ins>{"\n"}<ins>+  defer lock.Unlock()</ins></code></pre>
          </details>
          <code className="command">swe/fix-login-race → main</code>
          <p role="status">{pending ? "批准后，VCoder Cloud 会推送分支并创建 PR，不会自动合并。" : approved ? "已推送分支并创建 PR #43，等待评审。" : "没有推送分支。改动留在原来的工作树里，可以继续修改。"}</p>
          <div className="decisions">
            {pending ? <>
              <button type="button" onClick={() => decide("rejected")}>驳回</button>
              <button type="button" className="button" onClick={() => decide("approved")}>批准并创建 PR</button>
            </> : <button className="button" type="button" onClick={() => decide("pending")}>再试一次</button>}
          </div>
        </div>
      </section>
      <WhoStops bots={rulesFrom(hub)} />
      <div className="actions">
        <a className="button" href="/hub/">查看岗位规则 <Arrow /></a>
        <a className="text-link" href="/start/">部署 VBot <Arrow /></a>
      </div>
    </div>
  );
}
