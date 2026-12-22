import type { ReactElement } from "react";
import { About } from "./components/Intro";
import { Demo } from "./components/Demo";
import { Deploy } from "./components/Deploy";
import { Hero } from "./components/Hero";
import { Hub } from "./components/Hub";
import { Notes, Note } from "./components/Notes";
import { Product, Projects } from "./components/Projects";
import { Arrow, Footer, Header } from "./components/Shell";
import { notes } from "./data/notes";
import { useHub } from "./data/useHub";

function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Notes />
      <section className="lab-link wrap">
        <h2>关于实验室</h2>
        <div>
          <p>一项任务交给 AI 之后，你还需要知道它做过什么、什么时候该停下来，以及自己能在哪里接手。我们围绕这三个问题做工具。</p>
          <a className="text-link" href="/about/">认识 Curu Labs <Arrow /></a>
        </div>
      </section>
    </>
  );
}

function Catalog() {
  const hub = useHub();
  return <Hub hub={hub} />;
}

interface Page {
  path: string;
  title: string;
  description: string;
  body: ReactElement;
  interactive?: boolean;
}

const missing: Page = {
  path: "/404.html", title: "页面未找到", description: "返回 Curu Labs 首页。",
  body: <section className="wrap editorial"><p className="kicker">404</p><h1>这里没有这个页面。</h1><a className="text-link" href="/">返回首页 <Arrow /></a></section>,
};

export const pages: Page[] = [
  { path: "/", title: "Curu Labs · 独立 AI 工程实验室", description: "我们为开发者做协作工具。体验 VBot 工作台、了解 VCoder Cloud，阅读工程手记，下载岗位模板和技能。", body: <Home /> },
  { path: "/about/", title: "关于我们", description: "了解 Curu Labs 怎样设计开发者工具，以及如何参与项目。", body: <About /> },
  { path: "/demo/", interactive: true, title: "工作台演示", description: "检查一次模拟推送，批准或驳回它，再试试不同岗位的命令审批规则。", body: <Demo /> },
  { path: "/vbot/", title: "VBot 桌面工作台", description: "管理 AI 同事的任务、审批和交付物，了解如何自己运行 VBot。", body: <Product product="vbot" /> },
  { path: "/vcoder-cloud/", title: "VCoder Cloud 云端编程", description: "在独立工作树中完成修改与测试，审查改动，再决定是否推送提审。", body: <Product product="cloud" /> },
  { path: "/hub/", interactive: true, title: "VBot Hub 资源库", description: "浏览并下载 VBot 岗位、技能和 MCP 连接配置，查看工具权限和审批规则。", body: <Catalog /> },
  { path: "/start/", interactive: true, title: "部署指南", description: "准备 VBot 本机或单机部署环境，查看控制面、桌面工作台和 Helm Chart 配置。", body: <Deploy /> },
  ...notes.map(note => ({ path: "/notes/" + note.slug + "/", title: note.title, description: note.summary, body: <Note note={note} /> })),
  missing,
];

export function getPage(path: string) {
  const normalized = path.replace(/\/index\.html$/, "/").replace(/\/?$/, "/");
  return pages.find(p => p.path === normalized) ?? missing;
}

export default function App({ page }: { page: Page }) {
  return (
    <>
      <a className="skip" href="#main">跳到正文</a>
      <Header path={page.path} />
      <main id="main" data-interactive={page.interactive}>{page.body}</main>
      <Footer />
    </>
  );
}
