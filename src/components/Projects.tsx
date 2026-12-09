import { type CSSProperties, type ReactNode, useLayoutEffect, useRef, useState } from "react";

interface Project {
  id: string;
  name: string;
  kind: string;
  value: string;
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
    kind: "7×24 轻办公 AI 同事纯 Go 控制面",
    value: "纯 Go、云电脑、飞书",
    href: "https://github.com/curu-labs/vbot-controld",
    fragment: (
      <>
        <Bar left="bot-controld" right="无状态多 Pod" />
        <pre>
          <span className="c"># 100% 纯 Go 控制面，零前端静态耦合</span>{"\n"}
          <span className="k">Loop</span>     轻办公同事 + 检查点零协程挂起{"\n"}
          <span className="k">Machine</span>  每用户 5Gi 持久云电脑，30m 休眠{"\n"}
          <span className="k">Vault</span>    AES-256-GCM，准备期零解密读取{"\n"}
          <span className="k">Catalog</span>  启动同步 vbot-hub/mcp/*.json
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
          <span className="k">Runner</span>   vcoder-runner (locked){"\n"}
          <span className="k">Verify</span>   go test -race ./...  ok{"\n"}
          <span className="k">Web IDE</span>  /@alice/dev-main/apps/code-server
        </pre>
      </>
    ),
  },
  {
    id: "agent-core",
    name: "agent-core",
    kind: "两套控制面共用的 Agent 内核与执行器",
    value: "Go、Rust、agent-rpc",
    href: "https://github.com/curu-labs/agent-core",
    fragment: (
      <>
        <Bar left="agent-core" right="v0.1.0" />
        <pre>
          <span className="c"># 一个 Tag，Go 模块、Rust crate、Runner 同版发布</span>{"\n"}
          <span className="k">loop</span>     Agent Loop，office / swe 两种场景{"\n"}
          <span className="k">policy</span>   高危命令审批与污点态拦截{"\n"}
          <span className="k">crates</span>   vcoder-runner 同构执行器{"\n"}
          <span className="k">specs</span>    agent-rpc 契约与黄金样本
        </pre>
      </>
    ),
  },
  {
    id: "hub",
    name: "VBot Hub",
    kind: "岗位模板、技能与 MCP 集市",
    value: "8 岗位，9 技能，9 连接",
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
          {"\n  ],\n  "}<span className="k">"mcp_catalog"</span>: [<span className="s">"coder"</span>, <span className="s">"github"</span>, <span className="s">"plane"</span>, …]
          {"\n}"}
        </pre>
      </>
    ),
  },
  {
    id: "deploy",
    name: "vbot-deploy",
    kind: "双层云工作区镜像与部署栈",
    value: "Compose、K8s、Coder",
    href: "https://github.com/curu-labs/vbot-deploy",
    fragment: (
      <>
        <Bar left="vbot-deploy/compose" right="zsh" />
        <pre>
          <span className="c">$</span> cp .env.example .env{"\n"}
          <span className="c"># 配置密钥、OIDC 与企业 K8s Coder 地址</span>{"\n"}
          <span className="c">$</span> mkdir -p /var/lib/vbot/machines{"\n"}
          <span className="c">$</span> docker compose up -d{"\n"}
          <span className="k">Started</span>  postgres · redis{"\n"}
          <span className="k">Started</span>  provisionerd{"\n"}
          <span className="k">Started</span>  vcoder-cloudd{"\n"}
          <span className="k">Started</span>  bot-controld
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
        <Bar left="安装 VCoder CLI" right="即将上线" />
        <pre>
          {"curl --proto '=https' --tlsv1.2 -fsSL \\\n  https://github.com/curu-labs/releases/releases/download/cli-installer/install.sh | bash\n\n"}
          <span className="c"># 在任意工程根目录</span>{"\nvcoder"}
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

export function Projects() {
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
    <div className="ledger" role="list">
      <p className="ledger__group" data-reveal>{label}</p>
      {items.map((p, i) => (
        <a
          key={p.id}
          ref={(el) => { rowRefs.current[p.id] = el; }}
          role="listitem"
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
          <span className="row__val">{p.value}</span>
        </a>
      ))}
    </div>
  );

  return (
    <section className="work wrap grid" id="work" aria-labelledby="work-title">
      <div className="work__col" ref={colRef}>
        <h2 id="work-title" data-reveal>实验室的项目</h2>
        {ledger("已开源", OPEN)}
        {ledger("正在迁入", MIGRATING)}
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
