import { Arrow } from "./Shell";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="intro">
      <canvas className="word-field" aria-hidden="true" />
      <div className="hero-copy wrap">
        <h1 id="intro">测试通过了。<br />要提 PR 吗？</h1>
        <div className="hero-aside">
          <p className="lede"><span>Curu Labs 是一间独立的 AI 工程实验室。</span>VCoder Cloud 在你的工作区里改代码、跑测试。发起评审前，先把补丁送到 VBot 的收件箱。</p>
          <div className="actions">
            <a className="text-link" href="/demo/">打开演示 <Arrow /></a>
            <a className="text-link" href="#work">浏览项目 <Arrow direction="down" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
