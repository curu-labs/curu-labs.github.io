export const ORG = "https://github.com/curu-labs";

export function Arrow({ direction = "right" }: { direction?: "right" | "upRight" | "down" | "left" }) {
  return (
    <svg className={'arrow ' + direction} viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M3 12h17M13 5l7 7-7 7" />
    </svg>
  );
}

function Brand() {
  return (
    <a href="/" className="brand" aria-label="Curu Labs 首页">
      <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true" fill="currentColor">
        <path d="M20 0C22.5 14.5 25.5 17.5 40 20C25.5 22.5 22.5 25.5 20 40C17.5 25.5 14.5 22.5 0 20C14.5 17.5 17.5 14.5 20 0Z" />
        <circle cx="20" cy="20" r="2.7" fill="var(--paper)" />
      </svg>
      Curu Labs
    </a>
  );
}

const nav = [
  ["/#work", "项目"],
  ["/#notes", "工程手记"],
  ["/hub/", "资源库"],
  ["/about/", "关于我们"],
];

export function Header({ path }: {path: string}) {
  return (
    <header className={path === "/" ? "mast wrap on-cover" : "mast wrap"}>
      <Brand />
      <button type="button" className="menu" aria-expanded="false" aria-controls="navigation">
        <span className="open-label">菜单</span>
        <span className="close-label">关闭</span>
        <svg width="22" height="20" viewBox="0 0 22 20" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path className="open-label" d="M1 6h20M1 14h20" />
          <path className="close-label" d="M4 3l14 14M18 3 4 17" />
        </svg>
      </button>
      <nav id="navigation" className="navigation" aria-label="主导航">
        {nav.map(([href, name]) => (
          <a href={href} key={href} aria-current={href === path ? "page" : undefined}>{name}</a>
        ))}
        <a href={ORG} className="git-link">GitHub <Arrow direction="upRight" /></a>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-main">
          <div>
            <Brand />
            <p>研究人和 AI 怎样一起做软件。</p>
          </div>
          <nav aria-label="使用项目">
            <h2>开始使用</h2>
            <a href="/demo/">工作台演示</a>
            <a href="/hub/">岗位、技能与连接</a>
            <a href="/start/">部署指南</a>
          </nav>
          <nav aria-label="实验室">
            <h2>实验室</h2>
            <a href="/about/">关于 Curu Labs</a>
            <a href="/#notes">工程手记</a>
            <a href="/feed.xml">订阅 RSS <Arrow direction="upRight" /></a>
          </nav>
          <nav aria-label="联系与参与">
            <h2>联系与参与</h2>
            <a href={ORG}>GitHub <Arrow direction="upRight" /></a>
            <a href={ORG + "/vbot-app/issues"}>反馈 VBot 问题 <Arrow direction="upRight" /></a>
            <a href={ORG + "/curu-labs.github.io/issues"}>联系网站维护者 <Arrow direction="upRight" /></a>
          </nav>
        </div>
        <div className="colophon">
          <span>© 2026 Curu Labs</span>
          <a href={ORG + "/curu-labs.github.io"}>网站源码 · MIT</a>
          <a href="/about/#credits">图片与影像署名</a>
        </div>
      </div>
    </footer>
  );
}
