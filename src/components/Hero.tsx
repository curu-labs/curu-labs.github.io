import { Arrow } from "./Shell";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="intro">
      <canvas className="word-field" aria-hidden="true" />
      <div className="hero-copy wrap">
        <h1 id="intro">让 AI 动手，<br />把决定留给人。</h1>
        <div className="hero-aside">
          <p className="lede"><span>Curu Labs 是一间独立的 AI 工程实验室。</span>我们为开发者做协作工具，让 AI 写代码、跑测试，让你随时审阅和接手。</p>
          <div className="actions">
            <a className="text-link" href="/demo/">体验工作台 <Arrow /></a>
            <a className="text-link" href="#work">浏览项目 <Arrow direction="down" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
