import { useState } from "react";
import { botName } from "../data/catalogCopy";
import { rulesFrom, useHub } from "../data/useHub";
import { useLanguage } from "../i18n";
import { Arrow } from "./Shell";
import { WhoStops } from "./WhoStops";

export function Demo() {
  const { en, t, href } = useLanguage();
  const hub = useHub();
  const [decision, decide] = useState<"approved" | "rejected" | "pending">("pending");
  const pending = decision === "pending";
  const approved = decision === "approved";
  const { step, result, status } = {
    pending: {
      step: t("等待批准", "Awaiting approval"),
      result: t("推送分支并创建 PR", "Push branch and open PR"),
      status: t("批准后，VCoder Cloud 会推送分支并创建 PR，不会自动合并。", "Once you approve, VCoder Cloud will push the branch and open a PR. It won’t merge the changes."),
    },
    approved: {
      step: t("已批准", "Approved"),
      result: t("已创建 PR #43", "PR #43 opened"),
      status: t("已推送分支并创建 PR #43，等待评审。", "Branch pushed. PR #43 is ready for review."),
    },
    rejected: {
      step: t("已退回修改", "Sent back for changes"),
      result: t("未创建 PR", "No PR opened"),
      status: t("没有推送分支。改动留在原来的工作树里，可以继续修改。", "The branch hasn’t been pushed. You can still edit the changes in the original worktree."),
    },
  }[decision];
  return (
    <div className="wrap demo">
      <header>
        <p className="kicker">{t("VBot 工作台演示", "VBot workbench demo")}</p>
        <h1>{t("登录时按用户加锁", "Per-user locks at sign-in")}</h1>
        <p className="lede">{t("原先所有用户写入会话时都得等同一把锁。VCoder 改了这段代码，正在等你批准创建拉取请求（PR）。", "Every session write used to wait for the same lock. VCoder has changed the code and needs your approval to open a pull request (PR).")}</p>
      </header>
      <section className="review" id="how" aria-label={t("模拟审批 PR 创建请求", "Simulated approval to open a PR")}>
        <div className="review-steps">
          <h2>{t("任务进度", "Progress")}</h2>
          <p>{t("浏览器演示，不会推送代码", "This demo runs in your browser. No code will be pushed.")}</p>
          <ol>
            <li>{t("已创建 Git 工作树", "Git worktree created")}</li>
            <li>{t("3 项测试全部通过", "All 3 tests passed")}</li>
            <li aria-current={pending ? "step" : undefined}>{step}</li>
            <li className={approved ? "" : "future"}>{result}</li>
          </ol>
        </div>
        <div className="review-detail" data-state={decision}>
          <div className="review-title"><strong>{botName("swe-engineer", "SWE 工程师", en)}</strong><span>auth-service</span></div>
          <p>{t("改成按用户 ID 加锁后，不同用户可以同时写入会话。同一用户的写入仍然互斥。", "Each user ID now has its own lock. Different users can write session data in parallel. Writes for the same user still run one at a time.")}</p>
          <details className="patch" open>
            <summary>store.go · {t("部分改动", "excerpt")}</summary>
            <pre><code><span>−  s.mu.Lock()</span>{"\n"}<span>−  defer s.mu.Unlock()</span>{"\n"}<ins>+  lock := s.locks.For(userID)</ins>{"\n"}<ins>+  lock.Lock()</ins>{"\n"}<ins>+  defer lock.Unlock()</ins></code></pre>
          </details>
          <code className="command">swe/fix-login-race → main</code>
          <p role="status">{status}</p>
          <div className="decisions">
            {pending ? <>
              <button type="button" onClick={() => decide("rejected")}>{t("驳回", "Reject")}</button>
              <button type="button" className="button" onClick={() => decide("approved")}>{t("批准并创建 PR", "Approve & open PR")}</button>
            </> : <button className="button" type="button" onClick={() => decide("pending")}>{t("再试一次", "Try again")}</button>}
          </div>
        </div>
      </section>
      <WhoStops bots={rulesFrom(hub)} />
      <div className="actions">
        <a className="button" href={href("/hub/")}>{t("查看岗位规则", "View approval rules")} <Arrow /></a>
        <a className="text-link" href={href("/start/")}>{t("部署 VBot", "Deploy VBot")} <Arrow /></a>
      </div>
    </div>
  );
}
