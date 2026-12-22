import { useLanguage } from "../i18n";
import { Arrow } from "./Shell";

export function Hero() {
  const { en, t, href } = useLanguage();
  return (
    <section className="hero" aria-labelledby="intro">
      <canvas className="word-field" aria-hidden="true" />
      <div className="hero-copy wrap">
        <h1 id="intro">{en ? <>Can people and AI<br />work in sync?</> : <>人和 AI，<br />也能有默契吗？</>}</h1>
        <div className="hero-aside">
          <p className="lede">
            {en ? "Curu Labs is an independent engineering lab. We study how people work with AI and build software to test our ideas." : (
              <><span>我们研究人和 AI 如何一起工作，也把研究中的想法做成软件。</span>Curu Labs 是我们的独立实验室。</>
            )}
          </p>
          <div className="actions">
            <a className="text-link" href={href("/demo/")}>{t("打开演示", "Try the demo")} <Arrow /></a>
            <a className="text-link" href="#work">{t("浏览项目", "View projects")} <Arrow direction="down" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
