import { Arrow, ORG } from "./Shell";

const projects = [
  {
    name: "VBot", kind: "桌面工作台", url: "/vbot/",
    description: "把巡检、评审和日常跟进交给不同岗位的 AI。需要你确认的操作，集中到一个收件箱。",
    icon: <><rect x="5" y="11" width="34" height="24" rx="4"/><path d="M16 41h12m-6-6v6M9 30h26M22 11V6"/><path className="spot" d="M17 19v4m10-4v4"/><circle cx="22" cy="5" r="2"/></>,
  },
  {
    name: "VCoder Cloud", kind: "云端编程", url: "/vcoder-cloud/",
    description: "在自己的 Coder 工作区里修改代码、运行测试。打开差异视图，决定是否推送分支并提审。",
    icon: <><path d="M12 33a8 8 0 1 1-1.8-15.8A12 12 0 0 1 33.6 16 9 9 0 0 1 33 33"/><path className="spot" d="m16 23-5 5 5 5m12-10 5 5-5 5m-4-12-4 15"/></>,
  },
  {
    name: "VBot Hub", kind: "岗位与技能", url: "/hub/",
    description: "挑选一份岗位模板，看看它能使用哪些工具。下载技能和连接配置，改成适合你团队的版本。",
    icon: <><path d="m3 14 19-9 19 9-19 9zM3 30l19 9 19-9"/><path className="spot" d="m3 22 19 9 19-9"/></>,
  },
];

export function Projects() {
  return (
    <section className="wrap" id="work" aria-labelledby="project-title">
      <div className="section-head">
        <h2 id="project-title">我们的项目</h2>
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
    label: "桌面工作台", name: "VBot", repo: "vbot-app", action: "体验工作台", href: "/demo/",
    intro: "给每项工作安排合适的 AI 同事。VBot 把会话、待审批的操作和交付物留在同一个工作台里。",
    steps: [
      ["挑选岗位", "让巡检值班员在工作日上午检查构建，把代码变更交给评审员。你可以在 VBot Hub 中查看每个岗位的指令、工具和审批规则。"],
      ["跟进工作", "在桌面工作台查看同事发来的结果。遇到需要亲自操作的网页时，你可以打开配置好的云电脑，接手浏览器。"],
      ["审批或退回", "在收件箱里查看待执行的操作。批准后，任务沿原会话继续。发现范围不对，可以驳回并补充要求。"],
    ],
    setup: "自行运行需要桌面客户端和控制面服务。先在本机启动控制面，再让桌面端连接它。云电脑和外部服务需要单独配置。",
    links: [["vbot-app", "桌面工作台"], ["vbot-controld", "控制面与身份管理"], ["agent-core", "Rust 执行器与协议"], ["vbot-deploy", "部署配置"]],
    note: "cloud-desktop",
  },
  cloud: {
    label: "云端编程", name: "VCoder Cloud", repo: "vcoder-cloud", action: "查看提审演示", href: "/demo/#how",
    intro: "把代码任务送到已经配置好的 Coder 工作区。从修改、测试到拉取请求，你能检查每一步，也能打开 Web IDE 接手。",
    steps: [
      ["唤醒自己的环境", "指定 Coder 工作区和目标仓库。任务使用工作区里的工具链，在单独的 Git 工作树里处理文件，保留主目录正在做的改动。"],
      ["检查改动", "比如修复登录会话的并发问题。VCoder 修改文件并运行测试，提审时返回文件差异。你可以直接阅读补丁，或进入工作区检查。"],
      ["决定何时推送", "通过审批后，控制面推送任务分支并创建拉取请求。如果工作区已经休眠，系统会尝试唤醒它并恢复会话。"],
    ],
    setup: "适合已有 Coder 工作区的团队。需要部署编程控制面，在工作区配置 vcoder CLI 和 vcoder-agentd，再授权访问目标仓库。",
    links: [["vcoder-cloud", "编程服务与工作区代理"], ["vbot-deploy/tree/main/coder", "Coder 配置"], ["vbot-hub", "工程师岗位与技能"]],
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
          <h2>自己运行</h2>
          <p>{p.setup}</p>
          <a href={product === "vbot" ? "/start/" : repo + "#readme"} className="text-link">{product === "vbot" ? "阅读部署指南" : "阅读技术说明"} <Arrow /></a>
        </div>
        <nav aria-label="代码与文档">
          {p.links.map(([address, label]) => <a key={address} href={ORG + "/" + address}>{label} <Arrow direction="upRight"/></a>)}
          <a href={repo + "/issues"}>报告问题 <Arrow direction="upRight" /></a>
          <a href={"/notes/" + p.note + "/"}>阅读相关手记 <Arrow /></a>
        </nav>
      </div>
    </article>
  );
}
