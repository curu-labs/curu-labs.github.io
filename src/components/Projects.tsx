import { useLanguage } from "../i18n";
import { Arrow, ORG } from "./Shell";

export function Projects() {
  const { t, href } = useLanguage();
  const projects = [
    {
      name: "VBot", kind: t("桌面工作台", "Desktop workbench"), url: "/vbot/",
      description: t(
        "有些工作每天都要做，有些事情临时才想起来。你可以把它们交给 VBot，然后继续忙自己的事。",
        "Whether it’s a daily task or something you just remembered, you can hand it off to VBot and get back to what you were doing.",
      ),
      icon: <><rect x="5" y="11" width="34" height="24" rx="4"/><path d="M16 41h12m-6-6v6M9 30h26M22 11V6"/><path className="spot" d="M17 19v4m10-4v4"/><circle cx="22" cy="5" r="2"/></>,
    },
    {
      name: "VCoder Cloud", kind: t("云端编程", "Cloud development"), url: "/vcoder-cloud/",
      description: t(
        "你和 VCoder Cloud 可以同时在一个项目上工作。各自修改代码，互不打扰，最后再一起看改动。",
        "You and VCoder Cloud can work on the same project at the same time. Make changes separately, then review them together.",
      ),
      icon: <><path d="M12 33a8 8 0 1 1-1.8-15.8A12 12 0 0 1 33.6 16 9 9 0 0 1 33 33"/><path className="spot" d="m16 23-5 5 5 5m12-10 5 5-5 5m-4-12-4 15"/></>,
    },
    {
      name: "VBot Hub", kind: t("岗位与技能", "Roles and skills"), url: "/hub/",
      description: t(
        "查阅各岗位的工具权限和审批规则。岗位模板、技能和连接配置都可以下载。",
        "Check tool permissions and approval rules for each role. Download role templates, skills and connection settings.",
      ),
      icon: <><path d="m3 14 19-9 19 9-19 9zM3 30l19 9 19-9"/><path className="spot" d="m3 22 19 9 19-9"/></>,
    },
  ];

  return (
    <section className="wrap" id="work" aria-labelledby="project-title">
      <div className="section-head">
        <h2 id="project-title">{t("项目", "Projects")}</h2>
        <a href={ORG + "?tab=repositories"}>{t("所有仓库", "All repositories")} <Arrow direction="upRight" /></a>
      </div>
      <div className="projects">
        {projects.map((project) => (
          <a className="project" href={href(project.url)} key={project.name}>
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

export function Product({ product }: { product: "vbot" | "cloud" }) {
  const { t, href } = useLanguage();
  const products = {
    vbot: {
      label: t("桌面工作台", "Desktop workbench"), name: "VBot", repo: "vbot-app", href: "/demo/",
      intro: t(
        "每天的构建检查可以定时跑。临时有一段代码要审，直接把 PR 链接发给 VBot 里的代码评审员就行。",
        "Schedule a daily build check. When you need a quick code review, send the pull request link to VBot’s code reviewer.",
      ),
      steps: [
        [t("定时巡检", "Schedule checks"), t(
          "巡检值班员默认在工作日早上九点查看构建和测试结果，发现新问题时才发消息。",
          "By default, VBot checks builds and test results at 9 am on weekdays. You only get a message when it finds a new problem.",
        )],
        [t("评审代码", "Review code"), t(
          "代码评审员读完 GitHub 或 Gitea 上的改动，会列出出问题的文件和行号。评审意见先发到你的收件箱，等你批准后再贴到 PR 里。",
          "The reviewer checks changes on GitHub or Gitea and points out issues by file and line number. Comments go to your inbox first. The reviewer waits for your approval before posting them on the PR.",
        )],
        [t("接手浏览器", "Take over the browser"), t(
          "查报表时碰到扫码登录，点一下「接管」，就能在云电脑上接着操作。之前打开的网页还在，不用从首页重新找。",
          "If a report asks you to scan a QR code to sign in, click “Take over”. The cloud desktop opens with the report still on screen, so you can pick up where VBot left off.",
        )],
      ],
      setup: t(
        "桌面端需要连接 VBot 的后台服务（controld）。可以在本机启动，也可以连接团队已有的服务。云电脑和代码仓库要另外配置。",
        "The desktop app connects to the VBot backend (controld). Run it locally or use your team’s existing service. Set up the cloud desktop and repository access separately.",
      ),
      links: [
        ["vbot-app", t("桌面工作台", "Desktop workbench")],
        ["vbot-controld", t("后台服务与身份管理", "Backend and identity management")],
        ["agent-core", t("Rust 执行器与协议", "Rust runner and protocol")],
        ["vbot-deploy", t("部署配置", "Deployment configuration")],
      ],
      note: "cloud-desktop",
    },
    cloud: {
      label: t("云端编程", "Cloud development"), name: "VCoder Cloud", repo: "vcoder-cloud", href: "/demo/#how",
      intro: t(
        "新功能写到一半，临时要修个 bug。VCoder Cloud 可以在同一个 Coder 工作区里另开一份 Git 工作树，你不用急着提交手头的代码。",
        "A bug comes up while you’re halfway through a feature. VCoder Cloud can open a separate Git worktree in the same Coder workspace, so you can leave your changes uncommitted.",
      ),
      steps: [
        [t("选定仓库", "Choose a repository"), t(
          "选好工作区和仓库，写清楚怎样复现问题。VCoder 会用工作区里现成的工具编译代码、运行测试。",
          "Pick a workspace and repository, then describe how to reproduce the bug. VCoder builds the code and runs tests with the tools already in your workspace.",
        )],
        [t("看补丁", "Review the patch"), t(
          "创建 PR 的请求里附有补丁。想多看几行上下文，可以打开 Web IDE，直接读源码。",
          "VCoder includes the patch when it asks to open a pull request. For more context, open the web IDE and read the source.",
        )],
        [t("发起评审", "Request a review"), t(
          "你批准后，VCoder Cloud 才会推送分支、创建或更新 PR。如果工作区已经休眠，它会先尝试唤醒工作区。",
          "VCoder Cloud waits for your approval before pushing the branch and opening or updating the PR. If the workspace is asleep, it tries to wake it first.",
        )],
      ],
      setup: t(
        "先准备好 Coder 工作区，部署后台服务 vcoder-cloudd。然后在工作区安装 vcoder 命令行工具和 vcoder-agentd，配置仓库访问权限。",
        "Set up a Coder workspace and deploy the vcoder-cloudd backend. Then install the vcoder CLI and vcoder-agentd in the workspace and configure repository access.",
      ),
      links: [
        ["vcoder-cloud", t("VCoder Cloud 源码", "VCoder Cloud source")],
        ["vbot-deploy/tree/main/coder", t("Coder 配置", "Coder configuration")],
        ["vbot-hub", t("工程师岗位与技能", "Engineering roles and skills")],
      ],
      note: "resume-after-approval",
    },
  };

  const p = products[product];
  const repo = ORG + "/" + p.repo;
  return (
    <article className="wrap product-page">
      <header>
        <p className="kicker">{p.label}</p>
        <h1>{p.name}</h1>
        <p className="lede">{p.intro}</p>
        <div className="actions">
          <a href={href(p.href)} className="button">{t("查看审批演示", "Try the approval demo")} <Arrow /></a>
          <a href={repo} className="text-link">{t("查看源码", "View source")} <Arrow direction="upRight" /></a>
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
          <h2>{t("运行条件", "Requirements")}</h2>
          <p>{p.setup}</p>
          <a href={product === "vbot" ? href("/start/") : repo + "#readme"} className="text-link">
            {product === "vbot" ? t("阅读部署指南", "Read the deployment guide") : t("阅读技术说明", "Read the technical guide")} <Arrow />
          </a>
        </div>
        <nav aria-label={t("代码与文档", "Code and documentation")}>
          {p.links.map(([address, label]) => <a key={address} href={ORG + "/" + address}>{label} <Arrow direction="upRight"/></a>)}
          <a href={repo + "/issues"}>{t("提交问题", "Report an issue")} <Arrow direction="upRight" /></a>
          <a href={href("/notes/" + p.note + "/")}>{t("阅读相关手记", "Read the related note")} <Arrow /></a>
        </nav>
      </div>
    </article>
  );
}
