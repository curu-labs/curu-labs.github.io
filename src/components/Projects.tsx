import { type CSSProperties, type ReactNode, useLayoutEffect, useRef, useState } from "react";
import type { HubCatalog } from "../data/hub";

interface Project {
  id: string;
  name: string;
  kind: string;
  value: string | ((catalog: HubCatalog) => string);
  href: string;
  fragment: ReactNode;
}

const Bar = ({ left, right }: { left: string; right: string }) => (
  <div className="frag__bar"><span>{left}</span><span>{right}</span></div>
);

const OPEN: Project[] = [
  {
    id: "vbot-app",
    name: "VBot App",
    kind: "原生桌面工作台与内嵌本机执行器",
    value: "Tauri 2、React",
    href: "https://github.com/curu-labs/vbot-app",
    fragment: (
      <>
        <Bar left="VBot 花名册" right="桌面工作台" />
        <ul>
          <li><span>首席助理</span><span>已交付周报.md</span></li>
          <li><span>SWE 工程师</span><span>Coder 等你批准</span></li>
          <li><span>代码评审员</span><span>已复审 #42</span></li>
          <li><span>巡检值班员</span><span>周一至周五 09:00</span></li>
          <li><span>体验走查测试员</span><span>云桌面空闲</span></li>
          <li><span>飞书外勤管家</span><span>外出模式</span></li>
        </ul>
      </>
    ),
  },
  {
    id: "vbot-controld",
    name: "vbot-controld",
    kind: "管理 AI 同事、任务和审批的控制面",
    value: "Go、非商业许可",
    href: "https://github.com/curu-labs/vbot-controld",
    fragment: (
      <>
        <Bar left="controld" right="Go" />
        <pre>
          <span className="k">Agent</span>    处理收件箱和定时任务{"\n"}
          <span className="k">Policy</span>   需要审批时暂停，等待确认{"\n"}
          <span className="k">Vault</span>    加密保存第三方凭据{"\n"}
          <span className="k">Hub</span>      同步岗位、技能和 MCP 目录
        </pre>
      </>
    ),
  },
  {
    id: "vcoder-cloud",
    name: "VCoder Cloud",
    kind: "K8s Coder 常驻工作区上的编程 Agent",
    value: "Coder、Worktree",
    href: "https://github.com/curu-labs/vcoder-cloud",
    fragment: (
      <>
        <Bar left="coder:alice:dev-main" right="隔离 Worktree" />
        <pre>
          <span className="c"># 按需唤醒常驻 Coder 工作区，不碰主目录</span>{"\n"}
          <span className="k">Worktree</span> ~/.vcoder/worktrees/auth-vct_92{"\n"}
          <span className="k">Agent</span>    vcoder-agentd · vcoder CLI{"\n"}
          <span className="k">Verify</span>   go test -race ./...  ok{"\n"}
          <span className="k">Web IDE</span>  /@alice/dev-main/apps/code-server
        </pre>
      </>
    ),
  },
  {
    id: "agent-core",
    name: "agent-core",
    kind: "桌面和云电脑共用的 VBot 执行器",
    value: "Rust、agent-rpc",
    href: "https://github.com/curu-labs/agent-core",
    fragment: (
      <>
        <Bar left="agent-core" right="Rust" />
        <pre>
          <span className="k">vbot-runner</span>    接收控制面任务{"\n"}
          <span className="k">vbot-fs</span>        限制文件访问范围{"\n"}
          <span className="k">vbot-sandbox</span>   管理命令和后台进程{"\n"}
          <span className="k">vbot-protocol</span>  定义工具与通信协议
        </pre>
      </>
    ),
  },
  {
    id: "hub",
    name: "VBot Hub",
    kind: "岗位模板、技能与 MCP 集市",
    value: ({ bots, skills, mcp }) => `${bots.length} 岗位，${skills.length} 技能，${mcp?.length ?? 0} 连接`,
    href: "https://github.com/curu-labs/vbot-hub",
    fragment: (
      <>
        <Bar left="bots/ · skills/ · mcp/" right="vbot-hub" />
        <pre>
          {"{\n  "}<span className="k">"name"</span>: <span className="s">"SWE 工程师"</span>,
          {"\n  "}<span className="k">"role"</span>: <span className="s">"swe"</span>,
          {"\n  "}<span className="k">"getting_started"</span>: <span className="s">"swe-onboarding"</span>,
          {"\n  "}<span className="k">"require_rules"</span>: [
          {"\n    "}<span className="s">{'"git\\\\s+push"'}</span>,
          {"\n    "}<span className="s">{'"git\\\\s+reset\\\\s+--hard"'}</span>
          {"\n  ]\n}"}
        </pre>
      </>
    ),
  },
  {
    id: "deploy",
    name: "vbot-deploy",
    kind: "单机部署与 Kubernetes 集群编排",
    value: "Compose、Kubernetes",
    href: "https://github.com/curu-labs/vbot-deploy",
    fragment: (
      <>
        <Bar left="vbot-deploy" right="部署目录" />
        <pre>
          <span className="k">compose/</span>    单机配置与环境变量模板{"\n"}
          <span className="k">k8s/</span>        集群清单与网络策略{"\n"}
          <span className="k">coder/</span>      Coder 工作区启动脚本{"\n"}
          <span className="k">charts/</span>     控制面 Helm Chart
        </pre>
      </>
    ),
  },
];

const MIGRATING: Project[] = [
  {
    id: "cli",
    name: "VCoder CLI",
    kind: "终端里的结对编程 Agent",
    value: "终端",
    href: "https://github.com/curu-labs",
    fragment: (
      <>
        <Bar left="vcoder" right="~/repos/auth-service" />
        <pre>
          <span className="k">›</span> /plan 拆分 session.Store 的写锁{"\n"}
          <span className="c">● Explore 检索了 14 个相关文件</span>{"\n"}
          <span className="c">● Plan 3 步重构，已对照 VCODER.md 约束</span>{"\n"}
          {"  1. 抽出 lock.go，按用户分片\n  2. Store.Save 改用分片锁\n  3. 补 3 个竞态单测\n"}
          <span className="k">›</span> 先做第 1 步
        </pre>
      </>
    ),
  },
  {
    id: "vscode",
    name: "VCoder for VSCode",
    kind: "与 CLI 共用一套运行时",
    value: "编辑器",
    href: "https://github.com/curu-labs",
    fragment: (
      <>
        <Bar left="store.go" right="逐块接受" />
        <pre>
          <span className="c">@@ -41,6 +41,9 @@ func (s *Store) Save</span>{"\n"}
          <span className="del">-  s.mu.Lock()</span>
          <span className="add">+  l := s.locks.For(userID)</span>
          <span className="add">+  l.Lock()</span>
          <span className="add">+  defer l.Unlock()</span>
          {"   return s.db.Put(key, sess)"}
        </pre>
      </>
    ),
  },
  {
    id: "releases",
    name: "releases",
    kind: "签名二进制与安装脚本",
    value: "分发",
    href: "https://github.com/curu-labs",
    fragment: (
      <>
        <Bar left="VCoder CLI" right="筹备中" />
        <pre>
          计划提供各平台的签名安装包和安装脚本。{"\n\n"}
          <span className="k">发布进度</span>  见 Curu Labs 组织主页
        </pre>
      </>
    ),
  },
  {
    id: "obsidian",
    name: "obsidian-vcoder",
    kind: "在笔记库里协同写代码",
    value: "Obsidian",
    href: "https://github.com/curu-labs",
    fragment: (
      <>
        <Bar left="会话存储重构.md" right="Obsidian" />
        <pre>
          {"## 决定\n写锁按用户分片，避免全局锁。\n\n"}
          <span className="k">VCoder：</span>
          {"已在 auth-service 生成\nlock.go 草稿，要在笔记里内联\n展示 Diff 吗？"}
        </pre>
      </>
    ),
  },
];

const ALL = [...OPEN, ...MIGRATING];
const INLINE_ON_PHONE = new Set(OPEN.map((p) => p.id));

export function Projects({ catalog }: { catalog: HubCatalog }) {
  const [current, setCurrent] = useState("vbot-app");
  const [y, setY] = useState(0);
  const colRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useLayoutEffect(() => {
    const col = colRef.current;
    const frame = frameRef.current;
    const row = rowRefs.current[current];
    if (!col || !frame || !row) return;
    const top = row.getBoundingClientRect().top - col.getBoundingClientRect().top;
    const target = top + row.offsetHeight / 2 - frame.offsetHeight / 2;
    setY(Math.max(0, Math.min(col.offsetHeight - frame.offsetHeight, target)));
  }, [current]);

  const ledger = (label: string, items: Project[]) => (
    <nav className="ledger" aria-label={label}>
      <p className="ledger__group" data-reveal>{label}</p>
      {items.map((p, i) => (
        <a
          key={p.id}
          ref={(el) => { rowRefs.current[p.id] = el; }}
          className={`row${p.id === current ? " is-current" : ""}`}
          href={p.href}
          data-reveal
          style={{ "--d": `${60 + i * 70}ms` } as CSSProperties}
          onPointerEnter={() => setCurrent(p.id)}
          onFocus={() => setCurrent(p.id)}
        >
          {INLINE_ON_PHONE.has(p.id) && (
            <span className="row__inline" aria-hidden="true">
              <span className="frag is-open" data-ui style={{ display: "block" }}>{p.fragment}</span>
            </span>
          )}
          <span className="row__name">{p.name}</span>
          <span className="row__kind">{p.kind}</span>
          <span className="row__val">{typeof p.value === "function" ? p.value(catalog) : p.value}</span>
        </a>
      ))}
    </nav>
  );

  return (
    <section className="work wrap grid" id="work" aria-labelledby="work-title">
      <div className="work__col" ref={colRef}>
        <h2 id="work-title" data-reveal>实验室的项目</h2>
        {ledger("公开仓库", OPEN)}
        {ledger("计划迁入 · 查看组织主页", MIGRATING)}
      </div>
      <div className="work__frame" aria-hidden="true">
        <div className="preview" ref={frameRef} style={{ "--y": `${y}px` } as CSSProperties}>
          {ALL.map((p) => (
            <div key={p.id} className={`frag${p.id === current ? " is-open" : ""}`} data-ui>
              {p.fragment}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
