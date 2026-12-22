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
        <h1>这次推送，你会批准吗？</h1>
        <p className="lede">AI 工程师修复了登录会话的并发写入问题。你可以检查改动，再决定下一步。这里的操作只在浏览器里模拟。</p>
      </header>
      <section className="review" id="how" aria-label="推送审批模拟">
        <div className="review-steps">
          <h2>登录服务修复</h2>
          <p>模拟任务 · 不会推送代码</p>
          <ol>
            <li>已创建独立工作树</li>
            <li>已修改代码并通过测试</li>
            <li aria-current={pending ? "step" : undefined}>{pending ? "等你审批推送" : approved ? "已批准推送" : "已退回修改"}</li>
            <li className={approved ? "" : "future"}>{approved ? "已创建 PR #43" : "创建拉取请求"}</li>
          </ol>
        </div>
        <div className="review-detail" data-state={decision}>
          <div className="review-title"><strong>SWE 工程师</strong><span>auth-service</span></div>
          <p>会话写入已改为按用户加锁，三个并发测试都通过了。可以推送这个分支吗？</p>
          <details className="patch" open>
            <summary>查看改动片段 · store.go</summary>
            <pre><code><span>−  s.mu.Lock()</span>{"\n"}<span>−  defer s.mu.Unlock()</span>{"\n"}<ins>+  lock := s.locks.For(userID)</ins>{"\n"}<ins>+  lock.Lock()</ins>{"\n"}<ins>+  defer lock.Unlock()</ins></code></pre>
          </details>
          <code className="command">git push origin swe/fix-login-race</code>
          <p role="status">{pending ? "推送会写入远端仓库，岗位规则要求先获得批准。" : approved ? "已推送分支，PR #43 已交给代码评审员复审。" : "分支没有推送。工程师可以在原工作树继续修改。"}</p>
          <div className="decisions">
            {pending ? <>
              <button type="button" onClick={() => decide("rejected")}>驳回</button>
              <button type="button" className="button" onClick={() => decide("approved")}>批准推送</button>
            </> : <button className="button" type="button" onClick={() => decide("pending")}>再试一次</button>}
          </div>
        </div>
      </section>
      <WhoStops bots={rulesFrom(hub)} />
      <div className="actions">
        <a className="button" href="/hub/">查看岗位规则 <Arrow /></a>
        <a className="text-link" href="/start/">自己部署 VBot <Arrow /></a>
      </div>
    </div>
  );
}
