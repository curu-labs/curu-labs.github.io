import { useLanguage } from "../i18n";
import { languages, localizedPath } from "../locale";

export const ORG = "https://github.com/curu-labs";

export function Arrow({ direction = "right" }: { direction?: "right" | "upRight" | "down" | "left" }) {
  return (
    <svg className={'arrow ' + direction} viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M3 12h17M13 5l7 7-7 7" />
    </svg>
  );
}

function Brand() {
  const { t, href } = useLanguage();
  return (
    <a href={href("/")} className="brand" aria-label={t("Curu Labs 首页", "Curu Labs home")}>
      <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true" fill="currentColor">
        <path d="M20 0C22.5 14.5 25.5 17.5 40 20C25.5 22.5 22.5 25.5 20 40C17.5 25.5 14.5 22.5 0 20C14.5 17.5 17.5 14.5 20 0Z" />
        <circle cx="20" cy="20" r="2.7" fill="var(--paper)" />
      </svg>
      Curu Labs
    </a>
  );
}

function Languages({ path }: { path: string }) {
  const { lang, t } = useLanguage();
  return (
    <nav className="languages" aria-label={t("语言选择", "Language")}>
      {languages.map(code => {
        const label = code === "en" ? "English" : "中文";
        return code === lang
          ? <span key={code} lang={code} aria-current="true">{label}</span>
          : <a key={code} lang={code} hrefLang={code} href={localizedPath(path, code)}>{label}</a>;
      })}
    </nav>
  );
}

export function Header({ path }: { path: string }) {
  const { t, href } = useLanguage();
  const nav = [
    ["/#work", t("项目", "Projects")],
    ["/#notes", t("工程手记", "Engineering notes")],
    ["/hub/", t("资源库", "Hub")],
    ["/about/", t("关于我们", "About")],
  ];
  return (
    <header className={path === "/" ? "mast wrap on-cover" : "mast wrap"}>
      <Brand />
      <button type="button" className="menu" aria-expanded="false" aria-controls="navigation">
        <span className="open-label">{t("菜单", "Menu")}</span>
        <span className="close-label">{t("关闭", "Close")}</span>
        <svg width="22" height="20" viewBox="0 0 22 20" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path className="open-label" d="M1 6h20M1 14h20" />
          <path className="close-label" d="M4 3l14 14M18 3 4 17" />
        </svg>
      </button>
      <nav id="navigation" className="navigation" aria-label={t("主导航", "Main navigation")}>
        {nav.map(([url, name]) => (
          <a href={href(url)} key={url} aria-current={url === path ? "page" : undefined}>{name}</a>
        ))}
        <a href={ORG} className="git-link">GitHub <Arrow direction="upRight" /></a>
      </nav>
      <Languages path={path} />
    </header>
  );
}

export function Footer() {
  const { t, href } = useLanguage();
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-main">
          <div>
            <Brand />
            <p>{t("独立 AI 工程实验室", "Independent AI engineering lab")}</p>
          </div>
          <nav aria-label={t("使用项目", "Get started")}>
            <h2>{t("开始使用", "Get started")}</h2>
            <a href={href("/demo/")}>{t("工作台演示", "Workbench demo")}</a>
            <a href={href("/hub/")}>{t("岗位、技能与连接", "Roles, skills & connections")}</a>
            <a href={href("/start/")}>{t("部署指南", "Deployment guide")}</a>
          </nav>
          <nav aria-label={t("实验室", "The lab")}>
            <h2>{t("实验室", "The lab")}</h2>
            <a href={href("/about/")}>{t("关于 Curu Labs", "About Curu Labs")}</a>
            <a href={href("/#notes")}>{t("工程手记", "Engineering notes")}</a>
            <a href={href("/feed.xml")}>{t("订阅 RSS", "RSS feed")} <Arrow direction="upRight" /></a>
          </nav>
          <nav aria-label={t("联系与参与", "Get involved")}>
            <h2>{t("联系与参与", "Get involved")}</h2>
            <a href={ORG}>GitHub <Arrow direction="upRight" /></a>
            <a href={ORG + "/vbot-app/issues"}>{t("报告 VBot 问题", "Report a VBot issue")} <Arrow direction="upRight" /></a>
            <a href={ORG + "/curu-labs.github.io/issues"}>{t("网站意见与勘误", "Website feedback")} <Arrow direction="upRight" /></a>
          </nav>
        </div>
        <div className="colophon">
          <span>© 2026 Curu Labs</span>
          <a href={ORG + "/curu-labs.github.io"}>{t("网站源码", "Website source")} · MIT</a>
          <a href={href("/about/#credits")}>{t("图片与视频来源", "Image and video credits")}</a>
        </div>
      </div>
    </footer>
  );
}
