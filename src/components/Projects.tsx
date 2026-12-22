import { Arrow, ORG } from "./Shell";

const projects = [
  {
    name: "VBot", kind: "桌面工作台", url: "/vbot/",
    description: "在桌面上跟进日常巡检和代码评审。需要你确认的操作都在收件箱里。",
    icon: <><rect x="5" y="11" width="34" height="24" rx="4"/><path d="M16 41h12m-6-6v6M9 30h26M22 11V6"/><path className="spot" d="M17 19v4m10-4v4"/><circle cx="22" cy="5" r="2"/></>,
  },
  {
    name: "VCoder Cloud", kind: "云端编程", url: "/vcoder-cloud/",
    description: "在单独的 Git 工作树里修 bug、跑测试，不影响你手头的改动。",
    icon: <><path d="M12 33a8 8 0 1 1-1.8-15.8A12 12 0 0 1 33.6 16 9 9 0 0 1 33 33"/><path className="spot" d="m16 23-5 5 5 5m12-10 5 5-5 5m-4-12-4 15"/></>,
  },
  {
    name: "VBot Hub", kind: "岗位与技能", url: "/hub/",
    description: "查阅各岗位的工具权限和审批规则。岗位模板、技能和连接配置都可以下载。",
    icon: <><path d="m3 14 19-9 19 9-19 9zM3 30l19 9 19-9"/><path className="spot" d="m3 22 19 9 19-9"/></>,
  },
];

export function Projects() {
  return (
    <section className="wrap" id="work" aria-labelledby="project-title">
      <div className="section-head">
        <h2 id="project-title">项目</h2>
        <a href={ORG + "?tab=repositories"}>所有仓库 <Arrow direction="upRight" /></a>
      </div>
      <div className="projects">
        {projects.map((project) => (
          <a className="project" href={project.url} key={project.name}>
            <div className="project-top">
              <svg className="sketch" width="44" height="44" viewBox="0 0 44 44" strokeWidth="1.95" fill="none" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{project.icon}</svg>
              <span>{project.kind}</span>
            </div>
            <h3>{project.name} <Arrow direction="upRight" /></h3>
            <p>{project.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

const products = {
  vbot: {
    label: "桌面工作台", name: "VBot", repo: "vbot-app", action: "查看审批演示", href: "/demo/",
    intro: "每天的构建检查可以定时跑。临时有一段代码要审，直接把 PR 链接发给 VBot 里的代码评审员就行。",
    steps: [
      ["定时巡检", "巡检值班员默认在工作日早上九点查看构建和测试结果，发现新问题时才发消息。"],
      ["评审代码", "代码评审员读完 GitHub 或 Gitea 上的改动，会列出出问题的文件和行号。评审意见先发到你的收件箱，等你批准后再贴到 PR 里。"],
      ["接手浏览器", "查报表时碰到扫码登录，点一下「接管」，就能在云电脑上接着操作。之前打开的网页还在，不用从首页重新找。"],
    ],
    setup: "桌面端需要连接 VBot 的后台服务（controld）。可以在本机启动，也可以连接团队已有的服务。云电脑和代码仓库要另外配置。",
    links: [["vbot-app", "桌面工作台"], ["vbot-controld", "后台服务与身份管理"], ["agent-core", "Rust 执行器与协议"], ["vbot-deploy", "部署配置"]],
    note: "cloud-desktop",
  },
  cloud: {
    label: "云端编程", name: "VCoder Cloud", repo: "vcoder-cloud", action: "查看审批演示", href: "/demo/#how",
    intro: "新功能写到一半，临时要修个 bug。VCoder Cloud 可以在同一个 Coder 工作区里另开一份 Git 工作树，你不用急着提交手头的代码。",
    steps: [
      ["选定仓库", "选好工作区和仓库，写清楚怎样复现问题。VCoder 会用工作区里现成的工具编译代码、运行测试。"],
      ["看补丁", "创建 PR 的请求里附有补丁。想多看几行上下文，可以打开 Web IDE，直接读源码。"],
      ["发起评审", "你批准后，VCoder Cloud 才会推送分支、创建或更新 PR。如果工作区已经休眠，它会先尝试唤醒工作区。"],
    ],
    setup: "先准备好 Coder 工作区，部署后台服务 vcoder-cloudd。然后在工作区安装 vcoder 命令行工具和 vcoder-agentd，配置仓库访问权限。",
    links: [["vcoder-cloud", "VCoder Cloud 源码"], ["vbot-deploy/tree/main/coder", "Coder 配置"], ["vbot-hub", "工程师岗位与技能"]],
    note: "resume-after-approval",
  },
};

export function Product({ product }: { product: keyof typeof products }) {
  const p = products[product];
  const repo = ORG + "/" + p.repo;
  return (
    <article className="wrap product-page">
      <header>
        <p className="kicker">{p.label}</p>
        <h1>{p.name}</h1>
        <p className="lede">{p.intro}</p>
        <div className="actions">
          <a href={p.href} className="button">{p.action} <Arrow /></a>
          <a href={repo} className="text-link">查看源码 <Arrow direction="upRight" /></a>
        </div>
      </header>
      <div className="workflow">
        {p.steps.map(([title, text], i) => <section key={title}>
          <span className="number">0{i+1}</span>
          <h2>{title}</h2>
          <p>{text}</p>
        </section>)}
      </div>
      <div className="setup">
        <div className="prose">
          <h2>运行条件</h2>
          <p>{p.setup}</p>
          <a href={product === "vbot" ? "/start/" : repo + "#readme"} className="text-link">{product === "vbot" ? "阅读部署指南" : "阅读技术说明"} <Arrow /></a>
        </div>
        <nav aria-label="代码与文档">
          {p.links.map(([address, label]) => <a key={address} href={ORG + "/" + address}>{label} <Arrow direction="upRight"/></a>)}
          <a href={repo + "/issues"}>提交问题 <Arrow direction="upRight" /></a>
          <a href={"/notes/" + p.note + "/"}>阅读相关手记 <Arrow /></a>
        </nav>
      </div>
    </article>
  );
}
