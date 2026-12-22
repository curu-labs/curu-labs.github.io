import { Arrow } from "./Shell";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="intro">
      <canvas className="word-field" aria-hidden="true" />
      <div className="hero-copy wrap">
        <h1 id="intro">人和 AI，<br />也能有默契吗？</h1>
        <div className="hero-aside">
          <p className="lede">
            <span>我们研究人和 AI 如何一起工作，也把研究中的想法做成软件。</span>
            Curu Labs 是我们的独立实验室。
          </p>
          <div className="actions">
            <a className="text-link" href="/demo/">打开演示 <Arrow /></a>
            <a className="text-link" href="#work">浏览项目 <Arrow direction="down" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
