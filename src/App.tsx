import type { ReactElement } from "react";
import { About } from "./components/Intro";
import { Demo } from "./components/Demo";
import { Deploy } from "./components/Deploy";
import { Hero } from "./components/Hero";
import { Hub } from "./components/Hub";
import { Notes, Note } from "./components/Notes";
import { Product, Projects } from "./components/Projects";
import { Arrow, Footer, Header } from "./components/Shell";
import { getNotes } from "./data/notes";
import { useHub } from "./data/useHub";
import { language, LanguageContext, useLanguage } from "./i18n";
import { languages, pathLanguage, type Language } from "./locale";

function Home() {
  const { t, href } = useLanguage();
  return (
    <>
      <Hero />
      <Projects />
      <Notes />
      <section className="lab-link wrap">
        <h2>{t("关于实验室", "About the lab")}</h2>
        <div>
          <p>{t("我们创造工具，也在使用工具的过程中改变自己。我们想知道，AI 会给这个过程带来哪些新的变化。",
            "We make tools, and using them changes us. We’re curious to see what happens when AI enters the picture.")}</p>
          <a className="text-link" href={href("/about/")}>{t("关于 Curu Labs", "About Curu Labs")} <Arrow /></a>
        </div>
      </section>
    </>
  );
}

function Catalog() {
  const hub = useHub();
  return <Hub hub={hub} />;
}

interface Route {
  path: string;
  title: string;
  description: string;
  body: ReactElement;
  interactive?: boolean;
}

function pagesFor(lang: Language) {
  const { t, href } = language(lang);
  const routes: Route[] = [
    {
      path: "/",
      title: t("Curu Labs · 独立 AI 工程实验室", "Curu Labs · Independent AI engineering lab"),
      description: t("Curu Labs 开发 VBot 和 VCoder Cloud。这里有项目源码、工作台演示和开发过程中的工程手记。",
        "We study how people work with AI. Explore VBot and VCoder Cloud, try the demo, and read our engineering notes."),
      body: <Home />,
    },
    {
      path: "/about/", title: t("关于我们", "About us"),
      description: t("Curu Labs 是一间独立的工程实验室。我们关心人如何使用工具，以及工具如何改变人的工作方式。AI 是我们目前最感兴趣的方向。",
        "Curu Labs is an independent engineering lab. We study how people use tools and how those tools change the way we work. Our current focus is AI."),
      body: <About />,
    },
    {
      path: "/demo/", interactive: true, title: t("工作台演示", "Workbench demo"),
      description: t("读一段登录服务的补丁，试着批准或驳回创建 PR 的请求。所有操作都在浏览器里模拟。",
        "Review a patch to a login service and decide whether to open a pull request. The demo runs in your browser."),
      body: <Demo />,
    },
    {
      path: "/vbot/", title: t("VBot 桌面工作台", "VBot desktop workbench"),
      description: t("用 VBot 安排日常巡检、查看代码评审意见，在收件箱里处理待审批的操作。",
        "Use VBot to schedule routine checks, review code feedback, and handle approval requests in your inbox."),
      body: <Product product="vbot" />,
    },
    {
      path: "/vcoder-cloud/", title: t("VCoder Cloud 云端编程", "VCoder Cloud"),
      description: t("VCoder Cloud 在单独的 Git 工作树里改代码、跑测试。你看过补丁并批准后，它才会推送分支，发起评审。",
        "VCoder Cloud edits code and runs tests in a separate Git worktree. It waits for your approval before pushing a branch and opening a pull request."),
      body: <Product product="cloud" />,
    },
    {
      path: "/hub/", interactive: true, title: t("VBot Hub 资源库", "VBot Hub"),
      description: t("浏览并下载 VBot 岗位、技能和 MCP 连接配置，查看工具权限和审批规则。",
        "Browse VBot roles, skills, and MCP connections. Check tool permissions and approval rules before downloading a template."),
      body: <Catalog />,
    },
    {
      path: "/start/", interactive: true, title: t("部署指南", "Deployment guide"),
      description: t("用 Go 编译 VBot 后台服务，或用 Docker Compose 准备单机配置。另附桌面端和 Kubernetes 部署文档。",
        "Build the VBot backend with Go or prepare a Docker Compose setup. Includes links to desktop and Kubernetes documentation."),
      body: <Deploy />,
    },
    ...getNotes(lang).map(note => ({
      path: "/notes/" + note.slug + "/", title: note.title, description: note.summary, body: <Note note={note} />,
    })),
    {
      path: "/404.html", title: t("页面未找到", "Page not found"),
      description: t("返回 Curu Labs 首页。", "Return to the Curu Labs home page."),
      body: <section className="wrap editorial">
        <p className="kicker">404</p>
        <h1>{t("找不到这个页面。", "We couldn’t find that page.")}</h1>
        <a className="text-link" href={href("/")}>{t("返回首页", "Back home")} <Arrow /></a>
      </section>,
    },
  ];
  return routes.map(route => ({ ...route, lang, basePath: route.path, path: href(route.path) }));
}

export const pages = languages.flatMap(pagesFor);
type Page = typeof pages[number];

export function getPage(path: string) {
  const normalized = path.replace(/\/index\.html$/, "/").replace(/\/?$/, "/");
  return pages.find(p => p.path === normalized)
    ?? pages.find(p => p.lang === pathLanguage(path) && p.basePath === "/404.html")!;
}

export default function App({ page }: { page: Page }) {
  return (
    <LanguageContext.Provider value={page.lang}>
      <a className="skip" href="#main">{page.lang === "en" ? "Skip to content" : "跳到正文"}</a>
      <Header path={page.basePath} />
      <main id="main" data-interactive={page.interactive}>{page.body}</main>
      <Footer />
    </LanguageContext.Provider>
  );
}
