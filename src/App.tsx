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
          <p>工作日早上九点，VBot 会检查最近的构建。我们给巡检值班员定了个规矩，没出新问题就别发消息。</p>
          <a className="text-link" href="/about/">关于 Curu Labs <Arrow /></a>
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
  body: <section className="wrap editorial"><p className="kicker">404</p><h1>找不到这个页面。</h1><a className="text-link" href="/">返回首页 <Arrow /></a></section>,
};

export const pages: Page[] = [
  { path: "/", title: "Curu Labs · 独立 AI 工程实验室", description: "Curu Labs 开发 VBot 和 VCoder Cloud。这里有项目源码、工作台演示和开发过程中的工程手记。", body: <Home /> },
  { path: "/about/", title: "关于我们", description: "Curu Labs 是一间独立的工程实验室。我们关心人如何使用工具，以及工具如何改变人的工作方式。AI 是我们目前最感兴趣的方向。", body: <About /> },
  { path: "/demo/", interactive: true, title: "工作台演示", description: "读一段登录服务的补丁，试着批准或驳回创建 PR 的请求。所有操作都在浏览器里模拟。", body: <Demo /> },
  { path: "/vbot/", title: "VBot 桌面工作台", description: "用 VBot 安排日常巡检、查看代码评审意见，在收件箱里处理待审批的操作。", body: <Product product="vbot" /> },
  { path: "/vcoder-cloud/", title: "VCoder Cloud 云端编程", description: "VCoder Cloud 在单独的 Git 工作树里改代码、跑测试。你看过补丁并批准后，它才会推送分支，发起评审。", body: <Product product="cloud" /> },
  { path: "/hub/", interactive: true, title: "VBot Hub 资源库", description: "浏览并下载 VBot 岗位、技能和 MCP 连接配置，查看工具权限和审批规则。", body: <Catalog /> },
  { path: "/start/", interactive: true, title: "部署指南", description: "从源码编译 VBot 后台服务，或用 Docker Compose 准备单机配置。另附桌面端和 Kubernetes 部署文档。", body: <Deploy /> },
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
