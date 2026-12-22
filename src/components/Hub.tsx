import { type KeyboardEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { catalogCopy } from "../data/catalogCopy";
import { botSummary, downloadText, HUB_BLOB_BASE } from "../data/hub";
import type { CatalogBotEntry, CatalogMcpEntry, CatalogSkillEntry, McpSpecPackage } from "../data/hubSnapshot";
import { fetchMcpSpec, fetchSkillMarkdown, type HubState } from "../data/useHub";
import { Arrow, ORG } from "./Shell";

const FILTERS = ["全部", "岗位", "技能", "MCP"] as const;
type Filter = (typeof FILTERS)[number];
const PAGE_SIZE = 8;

interface CatalogItem {
  kind: Exclude<Filter, "全部">;
  id: string;
  name: string;
  description: string;
  summary: string;
  meta: string;
  detail: ReactNode;
}

function FilePanel({ path, text, children }: { path: string; text?: string | null; children?: ReactNode }) {
  const [raw, setRaw] = useState(false);
  const file = path.split("/").pop()!;
  const markdown = file.endsWith(".md");
  return (
    <div className="catalog-file">
      <div className="catalog-actions">
        {text && (
          <button
            type="button"
            className="catalog-download"
            onClick={() => downloadText(file, text, markdown ? "text/markdown" : "application/json")}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M8 1v9m-4-4 4 4 4-4M2 10v4h12v-4" />
            </svg>
            下载 {file}
          </button>
        )}
        {text && !markdown && (
          <button type="button" aria-expanded={raw} onClick={() => setRaw(!raw)}>
            {raw ? "收起 JSON" : "查看 JSON"}
          </button>
        )}
        <a href={`${HUB_BLOB_BASE}/${path}`}>在 GitHub 查看原文 <Arrow direction="upRight" /></a>
      </div>
      {text == null && <p role="status">正在加载 {file}…</p>}
      {text === "" && <p role="status">文件加载失败。你可以在 GitHub 查看原文。</p>}
      {text && (markdown || raw) && <pre tabIndex={0} aria-label={file}>{text}</pre>}
      {children}
    </div>
  );
}

function BotDetail({ entry, hub }: { entry: CatalogBotEntry; hub: HubState }) {
  const spec = hub.specs[entry.id];
  if (!spec) return <FilePanel path={entry.path} text="" />;
  return (
    <FilePanel path={entry.path} text={JSON.stringify(spec, null, 2)}>
      <dl>
        <dt>审批规则</dt>
        <dd>{spec.require_rules?.length ? spec.require_rules.map((r) => <code key={r}>{r}</code>) : "该岗位未另设审批规则"}</dd>
        <dt>工具权限</dt>
        <dd>
          {spec.tools_allowlist?.map((t) => <code key={t}>{t}</code>) ?? "该岗位未单独限制工具范围"}
          {spec.tools_allowlist?.length === 0 && "无"}
        </dd>
        {spec.routines?.length > 0 && (
          <>
            <dt>例行任务</dt>
            <dd>{spec.routines.map((r) => `${r.name}（${r.cron_expr ?? `每 ${r.interval_minutes} 分钟`}）`).join("，")}</dd>
          </>
        )}
        {spec.getting_started && <><dt>入门技能</dt><dd>{spec.getting_started}</dd></>}
        {spec.skills?.length > 0 && (
          <>
            <dt>自带技能</dt>
            <dd>{spec.skills.map((s) => <code key={s.name}>{s.name}</code>)}</dd>
          </>
        )}
        <dt>岗位指令</dt>
        <dd className="catalog-instructions" tabIndex={0}>{spec.instructions}</dd>
      </dl>
    </FilePanel>
  );
}

function SkillDetail({ entry }: { entry: CatalogSkillEntry }) {
  const [md, setMd] = useState<string | null>(null);
  useEffect(() => {
    let cancelled = false;
    fetchSkillMarkdown(entry.name, entry.path).then((text) => {
      if (!cancelled) setMd(text);
    });
    return () => { cancelled = true; };
  }, [entry.name, entry.path]);
  return <FilePanel path={entry.path} text={md} />;
}

const MCP_KIND_LABEL: Record<string, string> = {
  mcp_http: "Streamable HTTP MCP",
  github: "GitHub",
  gitea: "Gitea",
  coder: "K8s Coder",
};

function McpDetail({ entry }: { entry: CatalogMcpEntry }) {
  const [spec, setSpec] = useState<McpSpecPackage | null>();
  useEffect(() => {
    let cancelled = false;
    fetchMcpSpec(entry.slug, entry.path).then((item) => {
      if (!cancelled) setSpec(item);
    });
    return () => { cancelled = true; };
  }, [entry.slug, entry.path]);
  return (
    <FilePanel path={entry.path} text={spec === null ? "" : JSON.stringify(spec, null, 2)}>
      <dl>
        <dt>连接类型</dt>
        <dd>{MCP_KIND_LABEL[entry.kind] ?? entry.kind}</dd>
        <dt>默认地址</dt>
        <dd><code>{spec?.endpoint_url ?? entry.endpoint_url}</code></dd>
        <dt>认证方式</dt>
        <dd>{entry.auth_type === "oauth" ? "OAuth 2.0" : "个人访问令牌"}</dd>
        <dt>如何连接</dt>
        <dd>请在自己的 VBot 工作台完成授权。这里无需填写令牌或密钥。</dd>
      </dl>
    </FilePanel>
  );
}

function catalogItems(hub: HubState): CatalogItem[] {
  const { bots, skills, mcp } = hub.catalog;
  const usedBy = new Map<string, string>();
  for (const bot of bots) {
    const spec = hub.specs[bot.id];
    if (spec?.getting_started) usedBy.set(spec.getting_started, bot.name);
    spec?.skills?.forEach((s) => usedBy.set(s.name, bot.name));
  }
  return [
    ...bots.map((bot): CatalogItem => ({
      kind: "岗位",
      id: `bot-${bot.id}`,
      name: bot.name,
      ...catalogCopy(bot),
      meta: botSummary(bot, hub.specs[bot.id]),
      detail: <BotDetail entry={bot} hub={hub} />,
    })),
    ...skills.map((skill): CatalogItem => ({
      kind: "技能",
      id: `skill-${skill.name}`,
      name: skill.name,
      ...catalogCopy(skill),
      meta: usedBy.get(skill.name) ?? "通用",
      detail: <SkillDetail key={skill.sha256} entry={skill} />,
    })),
    ...(mcp ?? []).map((entry): CatalogItem => ({
      kind: "MCP",
      id: `mcp-${entry.slug}`,
      name: entry.title,
      ...catalogCopy(entry),
      meta: entry.auth_type === "oauth" ? "OAuth 2.0" : "访问令牌",
      detail: <McpDetail key={entry.sha256} entry={entry} />,
    })),
  ];
}

export function Hub({ hub }: { hub: HubState }) {
  const [filter, setFilter] = useState<Filter>("全部");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const search = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLUListElement>(null);

  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = catalogItems(hub).filter(({ kind, name, summary, description, meta, id }) => {
    const haystack = [kind, name, summary, description, meta, id].join(" ").toLowerCase();
    return terms.every((t) => haystack.includes(t));
  });
  const group = (f: Filter) => f === "全部" ? matches : matches.filter((item) => item.kind === f);
  const items = group(filter);
  const pageCount = Math.ceil(items.length / PAGE_SIZE);
  const current = Math.max(0, Math.min(page, pageCount - 1));
  const start = current * PAGE_SIZE;
  const visible = items.slice(start, start + PAGE_SIZE);

  function update(next: Filter, value: string) {
    setFilter(next);
    setQuery(value);
    setOpen(null);
    setPage(0);
  }

  function turnPage(next: number) {
    setOpen(null);
    setPage(next);
    requestAnimationFrame(() => {
      results.current?.querySelector("button")?.focus({ preventScroll: true });
      results.current?.scrollIntoView({ block: "start" });
    });
  }

  function navigateRows(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const rows = results.current?.querySelectorAll<HTMLButtonElement>(".catalog-row");
    if (!rows?.length) return;
    switch (e.key) {
      case "Home": rows[0].focus(); break;
      case "End": rows[rows.length - 1].focus(); break;
      case "ArrowDown": rows[(index + 1) % rows.length].focus(); break;
      case "ArrowUp": rows[(index + rows.length - 1) % rows.length].focus(); break;
      default: return;
    }
    e.preventDefault();
  }

  return (
    <section className="catalog wrap" id="hub" aria-labelledby="hub-title">
      <div className="catalog-heading">
        <div>
          <h1 id="hub-title">VBot Hub</h1>
          <p>展开岗位，查看工具权限和审批规则。岗位模板、技能和 MCP 连接配置都能单独下载。</p>
        </div>
        <a href={ORG + "/vbot-hub"}>查看 GitHub 仓库 <Arrow direction="upRight" /></a>
      </div>

      <div className="catalog-toolbar">
        <div className="catalog-filters" role="group" aria-label="按类型筛选">
          {FILTERS.map((f) => (
            <button type="button" key={f} aria-pressed={filter === f} onClick={() => update(f, query)}>
              {f}<span>{group(f).length}</span>
            </button>
          ))}
        </div>
        <div className="catalog-search">
          <svg viewBox="0 0 20 20" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <circle cx="8.25" cy="8.25" r="5.75" /><path d="m12.5 12.5 5 5" />
          </svg>
          <input
            ref={search}
            type="search"
            aria-label="搜索名称或说明"
            placeholder="搜索名称或说明"
            value={query}
            onChange={(e) => update(filter, e.target.value)}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;
              if (e.key === "Escape") update(filter, "");
              if (e.key === "Enter") results.current?.querySelector("button")?.focus();
            }}
          />
          {query && (
            <button type="button" aria-label="清除搜索" onClick={() => { update(filter, ""); search.current?.focus(); }}>
              ×
            </button>
          )}
        </div>
      </div>

      <ul className="catalog-results" ref={results} aria-label="目录条目">
        {visible.map((item, index) => {
          const expanded = open === item.id;
          return (
            <li key={item.id} onKeyDown={(e) => {
              if (expanded && e.key === "Escape") {
                setOpen(null);
                e.currentTarget.querySelector("button")?.focus();
              }
            }}>
              <button
                type="button"
                className="catalog-row"
                aria-expanded={expanded}
                aria-controls={item.id}
                onKeyDown={(e) => navigateRows(e, index)}
                onClick={(e) => {
                  const row = e.currentTarget;
                  setOpen(expanded ? null : item.id);
                  if (!expanded && open) requestAnimationFrame(() => row.scrollIntoView({ block: "nearest" }));
                }}
              >
                <span className="catalog-kind">{item.kind}</span>
                <strong>{item.name}</strong>
                <span className="catalog-description">{item.summary}</span>
                <span className="catalog-meta">{item.meta}</span>
                <svg viewBox="0 0 18 18" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M2 9h14" />
                  {!expanded && <path d="M9 2v14" />}
                </svg>
              </button>
              <div id={item.id} hidden={!expanded}>{expanded && item.detail}</div>
            </li>
          );
        })}
      </ul>
      {items.length === 0 && (
        <div className="catalog-empty">
          <p>没有找到匹配的条目。试试其他关键词或分类。</p>
          <button type="button" onClick={() => { update("全部", ""); search.current?.focus(); }}>重置筛选</button>
        </div>
      )}
      <div className="catalog-footer">
        <p role="status">
          {items.length > 0 && `${start + 1}–${start + visible.length} / `}
          共 {items.length} 项 · {hub.live ? "目录来自 GitHub" : "网站内置目录"}
        </p>
        {pageCount > 1 && (
          <div role="group" aria-label="目录翻页">
            <button type="button" disabled={current === 0} onClick={() => turnPage(current - 1)}>← 上一页</button>
            <button type="button" disabled={current === pageCount - 1} onClick={() => turnPage(current + 1)}>下一页 →</button>
          </div>
        )}
      </div>
    </section>
  );
}
