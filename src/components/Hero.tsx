import { Arrow } from "./Shell";

export function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="intro">
      <div className="hero-copy">
        <p className="kicker">独立 AI 工程实验室</p>
        <h1 id="intro">让 AI 动手，<br />把决定留给人<span>。</span></h1>
        <p className="lede">我们为开发者做协作工具。AI 在独立工作区写代码、跑测试，你可以随时接手，审阅改动后再决定是否推送。</p>
        <div className="actions">
          <a className="button" href="/demo/">体验工作台 <Arrow /></a>
          <a className="text-link" href="#work">浏览项目 <Arrow direction="down" /></a>
        </div>
      </div>
      <figure className="loom">
        <img src="/media/curu-loom.webp" srcSet="/media/curu-loom-800.webp 800w, /media/curu-loom.webp 1478w"
          sizes="(max-width: 760px) min(89vw, 465px), min(46vw, 612px)" alt="一台用打孔卡编织橙色星纹的织机电脑" width={1478} height={1064} fetchPriority="high" />
        <figcaption><a href="/about/#illustration"><span>Fig. 01</span> 织机与计算机 <Arrow direction="upRight" /></a></figcaption>
      </figure>
    </section>
  );
}
